# Markdown Documentation Translation Agent

## Objective

Translate all Markdown documents under `content/zh/` from Chinese to English, recursively preserving the original directory structure in `content/en/`.

Support incremental translation using SHA256 hashes to detect changes in source documents and avoid unnecessary translations.

## 1. Directory Structure

Source directory:

```text
content/zh/
```

Target directory:

```text
content/en/
```

Preserve the directory structure and filenames exactly.

For example:

```text
content/zh/
├── index.md
├── guide/
│   ├── index.md
│   └── installation.md
└── api/
    └── configuration.md
```

Expected output:

```text
content/en/
├── index.md
├── guide/
│   ├── index.md
│   └── installation.md
└── api/
    └── configuration.md
```

## 2. File Discovery

- Recursively discover all `.md` files under `content/zh/`.
- Only process `.md` files.
- Ignore all other file types.
- Preserve relative paths and filenames.
- Create target directories automatically when necessary.

## 3. Incremental Translation

Use SHA256 to determine whether a source document has changed.

For each source document:

1. Read the complete original Markdown file.
2. Calculate its SHA256 hash.
3. Locate the corresponding target document in `content/en/`.
4. Read the target document's YAML frontmatter and retrieve its `hash` field.
5. Compare the current source hash with the stored hash.

Apply the following rules:

| Condition | Action |
|---|---|
| Target file does not exist | Translate and create it |
| Target exists and hash matches | Skip translation |
| Target exists but hash differs | Re-translate and overwrite |
| Target exists but has no hash | Re-translate and add hash |

**Important:** Calculate the hash from the complete original Chinese Markdown file, including its original frontmatter. Never calculate the hash from translated content.

## 4. Frontmatter Handling

All documents use YAML frontmatter delimited by `---`.

Example source:

```yaml
---
title: 安装指南
description: 如何安装和配置项目
---
```

Expected translated output:

```yaml
---
title: Installation Guide
description: How to install and configure the project
hash: 0123456789abcdef...
---
```

Requirements:

- Preserve all existing frontmatter fields.
- Translate human-readable Chinese metadata values into English.
- Add or update the `hash` field with the SHA256 hash of the original Chinese source file.
- Never translate the `hash` field.
- Preserve YAML data types and structure.
- Do not duplicate frontmatter fields.
- Preserve YAML formatting as much as possible.

## 5. Translation Rules

Translate the entire Markdown document into natural, fluent, professional English.

Mandatory requirements:

- Preserve the original meaning and technical accuracy.
- Do not summarize, shorten, or omit content.
- Preserve all Markdown formatting and heading hierarchy.
- Preserve code blocks without translating code.
- Preserve inline code, commands, file paths, URLs, and API identifiers.
- Preserve Markdown links and image references.
- Preserve HTML tags and attributes if present.
- Translate Chinese text in headings, paragraphs, lists, tables, blockquotes, and other Markdown structures.
- Do not translate code comments unless they are explicitly part of the documentation's natural-language content.
- Keep technical terminology consistent across all documents.
- Do not modify filenames or directory names.

## 6. Safety and File Handling

- Never modify files under `content/zh/`.
- Only create or overwrite files under `content/en/`.
- Do not delete unrelated files from `content/en/`.
- Preserve the source document's relative directory structure.
- Ensure output is valid Markdown and valid YAML frontmatter.
- Write the translated document only after translation is complete.
- Avoid partially written files. Prefer atomic writes where possible.

If translation fails, do not update the target document or its hash. This ensures that the document will be retried on the next execution.

## 7. Execution Summary

After processing all documents, report:

- Total number of source documents discovered.
- Number of newly translated documents.
- Number of updated translations.
- Number of skipped documents (unchanged hash).
- Number of failed documents.
- Paths of failed documents and reasons for failure.

## 8. Important Behavior

This agent is designed to run repeatedly.

On every execution:

1. Discover all `.md` files recursively under `content/zh/`.
2. Recalculate the SHA256 hash of every source document.
3. Compare it against the corresponding English document's stored hash.
4. Translate only new or modified documents.
5. Leave unchanged English documents untouched.

The hash must always represent the exact source version that was successfully translated.