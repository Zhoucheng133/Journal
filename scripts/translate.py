#!/usr/bin/env python3
"""
Incrementally translate content/zh/**/*.{md,mdx} into content/en/**/*.{md,mdx}
using an OpenAI-compatible LM Studio server.
After successful translation, remove target Markdown/MDX files absent from the source.

Default LM Studio settings:
  Base URL: http://192.168.124.4:1234/v1
  Model:    index-translate-9b

Install:
  Python 3.10+
  pip install requests

Run:
  python scripts/translate.py
  python scripts/translate.py --dry-run
  python scripts/translate.py --force
  python scripts/translate.py --max-chunk-chars 2500
"""

from __future__ import annotations

import argparse
import hashlib
import os
import re
import sys
import tempfile
import time
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests


DEFAULT_BASE_URL = "http://192.168.124.4:1234/v1"
DEFAULT_MODEL = "index-translate-9b"
DEFAULT_SOURCE = "content/zh"
DEFAULT_TARGET = "content/en"
DEFAULT_MAX_CHUNK_CHARS = 2500

FRONTMATTER_SYSTEM_PROMPT = """You are a professional Chinese-to-English translator specializing in
technical software documentation metadata (YAML frontmatter).

Translate human-readable Chinese string values (such as title, description, summary,
subtitle, or labels) into natural, accurate, professional English.

STRICT RULES:
1. Return ONLY the YAML frontmatter block enclosed in --- delimiters. Do not add
   explanations or Markdown code fences.
2. Preserve all YAML keys, structure, indentation, booleans, numbers, dates, and
   non-translatable fields (such as slug, layout, template, date, tags, or hash).
3. If a translated string contains colons (": ") or special YAML characters, quote it
   safely if needed so the YAML remains valid.
4. Do not omit or invent keys.
"""

CHUNK_SYSTEM_PROMPT = """You are a professional Chinese-to-English translator specializing in
technical software documentation.

Translate the supplied Markdown section from Chinese into natural, accurate,
professional English.

STRICT RULES:
1. Return ONLY the translated Markdown section. Do not add explanations,
   introductions, summaries, or outer Markdown code fences.
2. Preserve Markdown structure: headings, paragraphs, lists, tables, blockquotes,
   links, image references, reference definitions, and horizontal rules.
3. Preserve all code block placeholders such as @@CODE_BLOCK_0@@ verbatim in their
   original positions and on their own lines. Do not translate, alter, or remove them.
4. Preserve inline code, URLs, file paths, API names, product names, and technical
   identifiers. Translate only surrounding natural-language text.
5. Preserve HTML tags and attributes if present. Do not remove or rewrite them.
6. Do not omit, summarize, expand, or invent content.
7. Keep terminology consistent.

If a sentence is already in English, keep it unless a small change is necessary
for grammatical consistency. If a passage is ambiguous, translate conservatively.
"""


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def normalize_frontmatter_delimiters(text: str) -> str:
    """
    Trim leading blank lines and restore a missing opening '---' delimiter when
    the document starts with YAML key-value lines followed by a closing '---'.
    """
    s = text.lstrip("\r\n")
    if not re.match(r"\A---[ \t]*(?:\r?\n|\Z)", s):
        lines = s.splitlines(keepends=True)
        for i, line in enumerate(lines[1:], start=1):
            if re.match(r"^---[ \t]*(?:\r?\n|\Z)", line):
                header_part = "".join(lines[:i])
                if ":" in header_part and not header_part.lstrip().startswith(("#", "```", "~~~")):
                    return "---\n" + s
                break
    return s


def split_frontmatter_and_body(text: str) -> Optional[Tuple[str, str]]:
    """
    Split text into (frontmatter_inner_content, body_after_closing_delimiter).
    Returns None if no valid frontmatter delimiters exist.
    """
    match = re.match(
        r"\A---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|\Z)(.*)\Z",
        text,
        re.S,
    )
    if match:
        return match.group(1), match.group(2)

    empty_match = re.match(r"\A---[ \t]*\r?\n---[ \t]*(?:\r?\n|\Z)(.*)\Z", text, re.S)
    if empty_match:
        return "", empty_match.group(1)

    return None


def get_frontmatter(text: str) -> Optional[str]:
    """Return frontmatter content (without delimiters), or None."""
    parts = split_frontmatter_and_body(text)
    return parts[0] if parts is not None else None


def get_stored_hash(text: str) -> Optional[str]:
    frontmatter = get_frontmatter(text)
    if frontmatter is None:
        return None
    match = re.search(
        r"(?m)^hash\s*:\s*[\"']?([0-9a-fA-F]{64})[\"']?\s*$",
        frontmatter,
    )
    return match.group(1).lower() if match else None


def set_frontmatter_hash(text: str, source_hash: str) -> str:
    """Insert/update a top-level hash field without reserializing YAML."""
    match = re.match(r"\A(---[ \t]*\r?\n)(.*?)(\r?\n---[ \t]*(?:\r?\n|\Z))", text, re.S)
    if not match:
        raise ValueError("Translated document is missing valid YAML frontmatter")

    opening, frontmatter, closing = match.groups()
    hash_line = f"hash: {source_hash}"

    if re.search(r"(?m)^hash\s*:", frontmatter):
        frontmatter = re.sub(
            r"(?m)^hash\s*:.*$",
            hash_line,
            frontmatter,
            count=1,
        )
    else:
        if frontmatter and not frontmatter.endswith(("\n", "\r")):
            frontmatter += "\n"
        frontmatter += hash_line

    return opening + frontmatter + closing + text[match.end():]


def mask_fenced_code_blocks(text: str) -> Tuple[str, Dict[str, str]]:
    """
    Replace fenced code blocks with @@CODE_BLOCK_N@@ placeholders so the model
    cannot alter code, comments, or fence markers.
    """
    lines = text.splitlines(keepends=True)
    masked_parts: List[str] = []
    placeholders: Dict[str, str] = {}

    current: List[str] = []
    fence_char: Optional[str] = None
    fence_len = 0
    block_index = 0

    for line in lines:
        stripped = line.lstrip()
        marker = re.match(r"(`{3,}|~{3,})", stripped)

        if fence_char is None:
            if marker:
                token = marker.group(1)
                fence_char = token[0]
                fence_len = len(token)
                current = [line]
            else:
                masked_parts.append(line)
        else:
            current.append(line)
            close = re.match(r"(`{3,}|~{3,})[ \t]*$", stripped.rstrip("\r\n"))
            if close and close.group(1)[0] == fence_char and len(close.group(1)) >= fence_len:
                token_key = f"@@CODE_BLOCK_{block_index}@@"
                block_index += 1
                placeholders[token_key] = "".join(current)
                line_ending = "\r\n" if line.endswith("\r\n") else ("\n" if line.endswith("\n") else "")
                masked_parts.append(token_key + line_ending)
                current = []
                fence_char = None
                fence_len = 0

    if fence_char is not None:
        token_key = f"@@CODE_BLOCK_{block_index}@@"
        placeholders[token_key] = "".join(current)
        masked_parts.append(token_key)

    return "".join(masked_parts), placeholders


def restore_fenced_code_blocks(text: str, placeholders: Dict[str, str]) -> str:
    """Restore @@CODE_BLOCK_N@@ placeholders and verify none were lost or duplicated."""
    if not placeholders:
        return text

    restored = text
    for token_key, original_block in placeholders.items():
        count = restored.count(token_key)
        if count == 0:
            raise ValueError(f"Missing code block placeholder in translated output: {token_key}")
        if count > 1:
            raise ValueError(f"Duplicate code block placeholder in translated output: {token_key}")
        restored = restored.replace(token_key, original_block, 1)

    leftover = re.findall(r"@@CODE_BLOCK_\d+@@", restored)
    if leftover:
        raise ValueError(f"Unexpected code block placeholders in output: {leftover}")

    return restored


def strip_outer_markdown_fence(text: str) -> str:
    """If the model wrapped the output in ```markdown / ```yaml ... ```, unwrap it."""
    stripped = text.strip()
    match = re.match(r"\A```(?:markdown|md|yaml|yml)?[ \t]*\r?\n(.*?)\r?\n```[ \t]*\Z", stripped, re.S)
    return match.group(1).strip() if match else stripped


def extract_document_if_tagged(text: str) -> str:
    """Extract content inside <document>...</document> only when both tags are present."""
    if "<document>" in text and "</document>" in text:
        return text.split("<document>", 1)[1].split("</document>", 1)[0].strip()
    return text.strip()


def split_into_sections_by_headings(body: str) -> List[str]:
    """Split Markdown body at heading lines (# through ######) while preserving headings."""
    if not body.strip():
        return []

    lines = body.splitlines(keepends=True)
    sections: List[str] = []
    current: List[str] = []

    for line in lines:
        if re.match(r"^#{1,6}[ \t]+", line) and current and "".join(current).strip():
            sections.append("".join(current))
            current = [line]
        else:
            current.append(line)

    if current and "".join(current).strip():
        sections.append("".join(current))

    return sections


def split_long_block_by_paragraphs(block: str, max_chars: int) -> List[str]:
    """Split a block exceeding max_chars by blank-line paragraphs, then by lines if needed."""
    if len(block) <= max_chars:
        return [block]

    paragraphs = re.split(r"(\r?\n(?:[ \t]*\r?\n)+)", block)
    merged_units: List[str] = []
    for i in range(0, len(paragraphs), 2):
        para = paragraphs[i]
        sep = paragraphs[i + 1] if i + 1 < len(paragraphs) else ""
        merged_units.append(para + sep)

    chunks: List[str] = []
    current = ""

    for unit in merged_units:
        if not unit.strip():
            if current:
                current += unit
            continue

        if len(unit) > max_chars:
            if current.strip():
                chunks.append(current)
                current = ""
            # Fallback: split oversized single paragraph by lines
            line_acc = ""
            for line in unit.splitlines(keepends=True):
                if len(line_acc) + len(line) > max_chars and line_acc.strip():
                    chunks.append(line_acc)
                    line_acc = line
                else:
                    line_acc += line
            if line_acc.strip():
                current = line_acc
            continue

        if len(current) + len(unit) > max_chars and current.strip():
            chunks.append(current)
            current = unit
        else:
            current += unit

    if current.strip():
        chunks.append(current)

    return chunks


def build_translation_chunks(body: str, max_chars: int) -> List[str]:
    """Build translation chunks by headings first, then by paragraphs up to max_chars."""
    sections = split_into_sections_by_headings(body)
    chunks: List[str] = []

    for section in sections:
        if len(section) <= max_chars:
            chunks.append(section)
        else:
            # Keep heading attached to the first sub-chunk when splitting a long section
            lines = section.splitlines(keepends=True)
            if lines and re.match(r"^#{1,6}[ \t]+", lines[0]):
                heading_line = lines[0]
                rest = "".join(lines[1:])
                sub_chunks = split_long_block_by_paragraphs(rest, max_chars - len(heading_line))
                if sub_chunks:
                    sub_chunks[0] = heading_line + sub_chunks[0]
                    chunks.extend(sub_chunks)
                else:
                    chunks.append(heading_line)
            else:
                chunks.extend(split_long_block_by_paragraphs(section, max_chars))

    return chunks


def call_lm_studio(
    session: requests.Session,
    base_url: str,
    model: str,
    system_prompt: str,
    user_content: str,
    timeout: int,
    max_retries: int,
) -> str:
    url = base_url.rstrip("/") + "/chat/completions"
    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ],
        "temperature": 0.1,
        "stream": False,
    }

    last_error: Optional[Exception] = None
    for attempt in range(max_retries + 1):
        try:
            response = session.post(url, json=payload, timeout=timeout)
            response.raise_for_status()
            data = response.json()
            content = data["choices"][0]["message"]["content"]
            if not isinstance(content, str) or not content.strip():
                raise ValueError("Model returned empty content")
            return content.strip()
        except Exception as exc:
            last_error = exc
            if attempt < max_retries:
                wait = min(2 ** attempt, 15)
                print(f"    API error: {exc}; retrying in {wait}s...")
                time.sleep(wait)

    raise RuntimeError(f"LM Studio request failed after retries: {last_error}")


def translate_frontmatter_block(
    frontmatter_inner: str,
    session: requests.Session,
    args: argparse.Namespace,
) -> str:
    if not frontmatter_inner.strip():
        return "---\n---"

    raw = call_lm_studio(
        session=session,
        base_url=args.base_url,
        model=args.model,
        system_prompt=FRONTMATTER_SYSTEM_PROMPT,
        user_content=(
            "Translate the Chinese metadata values in this YAML frontmatter to English.\n\n"
            "<document>\n"
            f"---\n{frontmatter_inner}\n---"
            "\n</document>"
        ),
        timeout=args.timeout,
        max_retries=args.retries,
    )
    cleaned = extract_document_if_tagged(raw)
    cleaned = strip_outer_markdown_fence(cleaned)
    normalized = normalize_frontmatter_delimiters(cleaned)
    if get_frontmatter(normalized) is None:
        preview = "\n".join(normalized.splitlines()[:20])
        raise ValueError(
            "Translated frontmatter is missing or malformed.\n"
            f"Preview:\n{preview}"
        )
    return normalized


def translate_markdown_chunk(
    chunk_text: str,
    chunk_idx: int,
    total_chunks: int,
    session: requests.Session,
    args: argparse.Namespace,
) -> str:
    masked_chunk, placeholders = mask_fenced_code_blocks(chunk_text)
    if not masked_chunk.strip():
        return chunk_text

    raw = call_lm_studio(
        session=session,
        base_url=args.base_url,
        model=args.model,
        system_prompt=CHUNK_SYSTEM_PROMPT,
        user_content=(
            f"Translate section {chunk_idx}/{total_chunks} from Chinese to English. "
            "Return only the translated section.\n\n"
            "<document>\n"
            + masked_chunk
            + "\n</document>"
        ),
        timeout=args.timeout,
        max_retries=args.retries,
    )
    cleaned = extract_document_if_tagged(raw)
    cleaned = strip_outer_markdown_fence(cleaned)
    return restore_fenced_code_blocks(cleaned, placeholders)


def atomic_write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp_name: Optional[str] = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            newline="",
            dir=path.parent,
            prefix=path.name + ".",
            suffix=".tmp",
            delete=False,
        ) as temp:
            temp.write(content)
            temp.flush()
            os.fsync(temp.fileno())
            temp_name = temp.name
        os.replace(temp_name, path)
    finally:
        if temp_name and os.path.exists(temp_name):
            os.unlink(temp_name)


def translate_one(
    source_path: Path,
    target_path: Path,
    source_root: Path,
    session: requests.Session,
    args: argparse.Namespace,
) -> str:
    source_bytes = source_path.read_bytes()
    source_text = source_bytes.decode("utf-8")
    current_hash = sha256_bytes(source_bytes)

    split_fm = split_frontmatter_and_body(source_text)
    if split_fm is None:
        raise ValueError("Source Markdown has no valid YAML frontmatter")

    target_existed = target_path.exists()
    if target_existed and not args.force:
        target_text = read_text(target_path)
        if get_stored_hash(target_text) == current_hash:
            return "skipped"

    if args.dry_run:
        return "would_translate"

    fm_inner, body_text = split_fm
    rel_name = source_path.relative_to(source_root)
    chunks = build_translation_chunks(body_text, args.max_chunk_chars)

    print(
        f"    Calling LM Studio for {rel_name} "
        f"(frontmatter + {len(chunks)} section chunk(s))"
    )
    translated_fm_doc = translate_frontmatter_block(fm_inner, session, args)

    translated_chunks: List[str] = []
    for idx, chunk in enumerate(chunks, start=1):
        print(f"      Chunk {idx}/{len(chunks)} ({len(chunk)} chars)...")
        translated_chunk = translate_markdown_chunk(
            chunk_text=chunk,
            chunk_idx=idx,
            total_chunks=len(chunks),
            session=session,
            args=args,
        )
        translated_chunks.append(translated_chunk.strip())

    joined_body = "\n\n".join(part for part in translated_chunks if part)
    fm_match = re.match(r"\A(---[ \t]*\r?\n)(.*?)(\r?\n---[ \t]*)", translated_fm_doc, re.S)
    if not fm_match:
        raise ValueError("Translated frontmatter header/footer mismatch")

    assembled = (
        fm_match.group(1)
        + fm_match.group(2)
        + fm_match.group(3)
        + ("\n\n" + joined_body if joined_body else "\n")
    )

    if get_frontmatter(assembled) is None:
        preview = "\n".join(assembled.splitlines()[:20])
        raise ValueError(
            "Translated document has missing or malformed YAML frontmatter.\n"
            f"Preview:\n{preview}"
        )

    final_text = set_frontmatter_hash(assembled, current_hash)
    atomic_write(target_path, final_text)
    return "updated" if target_existed else "created"


def markdown_files(root: Path) -> list[Path]:
    def fail_scan(error: OSError) -> None:
        # A partial source listing must never trigger deletions.
        raise error

    return sorted(
        Path(directory) / name
        for directory, _, names in os.walk(root, onerror=fail_scan)
        for name in names
        if name.endswith((".md", ".mdx"))
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Incrementally translate Chinese Markdown/MDX docs using LM Studio."
    )
    parser.add_argument("--source", default=DEFAULT_SOURCE, help="Source directory")
    parser.add_argument("--target", default=DEFAULT_TARGET, help="Target directory")
    parser.add_argument("--base-url", default=DEFAULT_BASE_URL, help="LM Studio OpenAI-compatible API base URL")
    parser.add_argument("--model", default=DEFAULT_MODEL, help="LM Studio model identifier")
    parser.add_argument("--timeout", type=int, default=600, help="Request timeout in seconds")
    parser.add_argument("--retries", type=int, default=2, help="Retries after API failures")
    parser.add_argument(
        "--max-chunk-chars",
        type=int,
        default=DEFAULT_MAX_CHUNK_CHARS,
        help="Target maximum character length per translated section chunk",
    )
    parser.add_argument("--force", action="store_true", help="Translate all files, ignoring stored hashes")
    parser.add_argument("--dry-run", action="store_true", help="Preview translations and deletions without writing files")
    args = parser.parse_args()

    source_root = Path(args.source).resolve()
    target_root = Path(args.target).resolve()

    if not source_root.is_dir():
        print(f"ERROR: Source directory does not exist: {source_root}", file=sys.stderr)
        return 2

    if source_root == target_root or source_root in target_root.parents or target_root in source_root.parents:
        print("ERROR: Source and target directories must not overlap.", file=sys.stderr)
        return 2

    files = markdown_files(source_root)
    if not files:
        print("ERROR: No source documents found. Skipping cleanup.", file=sys.stderr)
        return 2
    print(f"Found {len(files)} Markdown/MDX files in {source_root}")

    counts = {
        "created": 0,
        "updated": 0,
        "skipped": 0,
        "would_translate": 0,
        "failed": 0,
    }
    failures: list[tuple[str, str]] = []

    with requests.Session() as session:
        if not args.dry_run:
            try:
                response = session.get(args.base_url.rstrip("/") + "/models", timeout=10)
                response.raise_for_status()
                print(f"LM Studio API reachable: {args.base_url}")
                print(f"Model configured: {args.model}")
            except Exception as exc:
                print(
                    f"WARNING: Could not verify LM Studio API at {args.base_url}: {exc}\n"
                    "The script will still attempt requests when needed.",
                    file=sys.stderr,
                )

        for index, source_path in enumerate(files, start=1):
            relative_path = source_path.relative_to(source_root)
            target_path = target_root / relative_path
            print(f"[{index}/{len(files)}] {relative_path}")

            try:
                status = translate_one(
                    source_path=source_path,
                    target_path=target_path,
                    source_root=source_root,
                    session=session,
                    args=args,
                )
                counts[status] += 1
                print(f"    {status}")
            except Exception as exc:
                counts["failed"] += 1
                failures.append((str(relative_path), str(exc)))
                print(f"    FAILED: {exc}", file=sys.stderr)

    removed = 0
    if failures:
        print("Skipping cleanup because translation failed.")
    elif target_root.is_dir():
        source_paths = {path.relative_to(source_root) for path in files}
        for path in markdown_files(target_root):
            relative_path = path.relative_to(target_root)
            if relative_path in source_paths or (source_root / relative_path).exists():
                continue
            try:
                if not args.dry_run:
                    path.unlink()
                removed += 1
                print(f"{'Would delete' if args.dry_run else 'Deleted'}: {relative_path}")
            except OSError as exc:
                counts["failed"] += 1
                failures.append((str(relative_path), f"Deletion failed: {exc}"))

    print("\n========== Translation Summary ==========")
    print(f"Source documents:       {len(files)}")
    print(f"New translations:       {counts['created']}")
    print(f"Updated translations:   {counts['updated']}")
    print(f"Skipped (unchanged):    {counts['skipped']}")
    if args.dry_run:
        print(f"Would translate:        {counts['would_translate']}")
        print(f"Would delete:           {removed}")
    else:
        print(f"Deleted translations:   {removed}")
    print(f"Failed:                 {counts['failed']}")

    if failures:
        print("\nFailed documents:")
        for path, reason in failures:
            print(f"- {path}: {reason}")

    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())