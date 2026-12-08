#!/usr/bin/env python3
"""
Incrementally translate content/zh/**/*.md into content/en/**/*.md
using an OpenAI-compatible LM Studio server.

Default LM Studio settings are based on the supplied screenshot:
  Base URL: http://192.168.124.4:1234/v1
  Model:    gemma-4-12b-it-qat

Install:
  Python 3.10+
  pip install requests

Run:
  python translate_docs.py
  python translate_docs.py --dry-run
  python translate_docs.py --force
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
from typing import List, Optional

import requests


DEFAULT_BASE_URL = "http://192.168.124.4:1234/v1"
DEFAULT_MODEL = "gemma-4-12b-it-qat"
DEFAULT_SOURCE = "content/zh"
DEFAULT_TARGET = "content/en"

SYSTEM_PROMPT = """You are a professional Chinese-to-English translator specializing in
technical software documentation.

Translate the supplied Markdown document from Chinese into natural, accurate,
professional English.

STRICT RULES:
1. Return the complete translated Markdown document only. Do not add explanations,
   introductions, summaries, or enclosing Markdown code fences.
2. Preserve the YAML frontmatter delimiters (---), all YAML keys, data types,
   nesting, and structure. Translate human-readable Chinese metadata values,
   such as title and description, into English.
3. Preserve Markdown structure: headings, paragraphs, lists, tables, blockquotes,
   links, image references, reference definitions, and horizontal rules.
4. Do not translate or alter fenced code blocks. Preserve their contents exactly,
   including commands, code, configuration, filenames, identifiers, and comments.
5. Preserve inline code, URLs, file paths, API names, product names, and technical
   identifiers. Translate only surrounding natural-language text.
6. Preserve HTML tags and attributes if present. Do not remove or rewrite them.
7. Do not omit, summarize, expand, or invent content.
8. Keep terminology consistent throughout the document.
9. Do not add a `hash` field. The calling script manages that field.
10. The output must remain valid Markdown with valid YAML frontmatter.

If a sentence is already in English, keep it unless a small change is necessary
for grammatical consistency. If a passage is ambiguous, translate conservatively.
"""


def sha256_text(text: str) -> str:
    # Hash the exact source file bytes, not normalized text.
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def get_frontmatter(text: str) -> Optional[str]:
    """Return frontmatter content (without delimiters), or None."""
    match = re.match(r"\A---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|\Z)", text, re.S)
    return match.group(1) if match else None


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


def extract_fenced_code_blocks(text: str) -> List[str]:
    """Extract fenced code blocks, including delimiters, for preservation checks."""
    lines = text.splitlines(keepends=True)
    blocks: list[str] = []
    current: list[str] = []
    fence_char = None
    fence_len = 0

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
            current.append(line)
            close = re.match(r"(`{3,}|~{3,})[ \t]*$", stripped.rstrip("\r\n"))
            if close and close.group(1)[0] == fence_char and len(close.group(1)) >= fence_len:
                blocks.append("".join(current))
                current = []
                fence_char = None
                fence_len = 0

    if fence_char is not None:
        # An unclosed fence in the source is unusual; preserve it as a block
        # so the comparison still catches accidental changes.
        blocks.append("".join(current))

    return blocks


def call_lm_studio(
    session: requests.Session,
    base_url: str,
    model: str,
    source_text: str,
    timeout: int,
    max_retries: int,
) -> str:
    url = base_url.rstrip("/") + "/chat/completions"
    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "Translate the following complete Markdown document from "
                    "Chinese to English. Return only the translated document.\n\n"
                    "<document>\n"
                    + source_text
                    + "\n</document>"
                ),
            },
        ],
        "temperature": 0.1,
        "stream": False,
    }

    last_error = None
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


def atomic_write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp_name = None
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
    source_text = read_text(source_path)
    current_hash = hashlib.sha256(source_path.read_bytes()).hexdigest()

    if get_frontmatter(source_text) is None:
        raise ValueError("Source Markdown has no valid YAML frontmatter")

    target_existed = target_path.exists()
    if target_existed and not args.force:
        target_text = read_text(target_path)
        if get_stored_hash(target_text) == current_hash:
            return "skipped"

    if args.dry_run:
        return "would_translate"

    print(f"    Calling LM Studio for {source_path.relative_to(source_root)}")
    translated = call_lm_studio(
        session=session,
        base_url=args.base_url,
        model=args.model,
        source_text=source_text,
        timeout=args.timeout,
        max_retries=args.retries,
    )

    # Basic output validation before touching the target file.
    if get_frontmatter(translated) is None:
        raise ValueError("Model output has missing or malformed YAML frontmatter")

    source_blocks = extract_fenced_code_blocks(source_text)
    translated_blocks = extract_fenced_code_blocks(translated)
    if source_blocks != translated_blocks:
        raise ValueError(
            "Fenced code blocks changed during translation; target was not written"
        )

    translated = set_frontmatter_hash(translated, current_hash)
    atomic_write(target_path, translated)
    return "updated" if target_existed else "created"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Incrementally translate Chinese Markdown docs using LM Studio."
    )
    parser.add_argument("--source", default=DEFAULT_SOURCE, help="Source directory")
    parser.add_argument("--target", default=DEFAULT_TARGET, help="Target directory")
    parser.add_argument("--base-url", default=DEFAULT_BASE_URL, help="LM Studio OpenAI-compatible API base URL")
    parser.add_argument("--model", default=DEFAULT_MODEL, help="LM Studio model identifier")
    parser.add_argument("--timeout", type=int, default=600, help="Request timeout in seconds")
    parser.add_argument("--retries", type=int, default=2, help="Retries after API failures")
    parser.add_argument("--force", action="store_true", help="Translate all files, ignoring stored hashes")
    parser.add_argument("--dry-run", action="store_true", help="Only report what would be translated")
    args = parser.parse_args()

    source_root = Path(args.source).resolve()
    target_root = Path(args.target).resolve()

    if not source_root.is_dir():
        print(f"ERROR: Source directory does not exist: {source_root}", file=sys.stderr)
        return 2

    if source_root == target_root or source_root in target_root.parents:
        print("ERROR: Target directory must not be the source directory or inside it.", file=sys.stderr)
        return 2

    files = sorted(source_root.rglob("*.md"))
    print(f"Found {len(files)} Markdown files in {source_root}")

    counts = {
        "created": 0,
        "updated": 0,
        "skipped": 0,
        "would_translate": 0,
        "failed": 0,
    }
    failures: list[tuple[str, str]] = []

    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})

    # Check that the configured server/model is reachable before processing.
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

    print("\n========== Translation Summary ==========")
    print(f"Source documents:       {len(files)}")
    print(f"New translations:       {counts['created']}")
    print(f"Updated translations:   {counts['updated']}")
    print(f"Skipped (unchanged):    {counts['skipped']}")
    if args.dry_run:
        print(f"Would translate:        {counts['would_translate']}")
    print(f"Failed:                 {counts['failed']}")

    if failures:
        print("\nFailed documents:")
        for path, reason in failures:
            print(f"- {path}: {reason}")

    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
