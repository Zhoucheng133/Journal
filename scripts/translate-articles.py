"""Generate English Markdown using an unpacked Argos zh_en model entirely locally."""
import argparse
import hashlib
import os
from pathlib import Path
import re
import tempfile

import ctranslate2
import sentencepiece
import yaml


ROOT = Path(__file__).resolve().parents[1] / 'src/content/articles'
HAN = re.compile(r'[\u3400-\u9fff]')
# These Markdown tokens pass through verbatim, including complete link destinations.
TOKENS = re.compile(r'(`[^`\n]+`|</?[A-Za-z][^>]*>|!?\[|\]\([^)]*\)|https?://\S+|\*\*|~~|\|)')
PREFIX = re.compile(r'^[ \t]*(?:(?:>\s*)+)?(?:(?:#{1,6}|[-*+]|\d+\.)[ \t]+)?')


def segments(line):
    prefix = PREFIX.match(line).end()
    yield False, line[:prefix]
    for i, part in enumerate(TOKENS.split(line[prefix:])):
        if i % 2 == 1 or not HAN.search(part):
            yield False, part
            continue
        # Translate separate sentences so that long paragraphs fit the model window.
        for sentence in re.split(r'(?<=[。！？])', part):
            trimmed = sentence.strip()
            if not trimmed:
                yield False, sentence
                continue
            left = len(sentence) - len(sentence.lstrip())
            yield False, sentence[:left]
            yield bool(HAN.search(trimmed)), trimmed
            yield False, sentence[left + len(trimmed):]


def parse_body(markdown):
    fence = None
    for line in markdown.splitlines(keepends=True):
        marker = re.match(r'^\s*(`{3,}|~{3,})', line)
        if marker:
            if fence is None:
                fence = marker[1]
            elif marker[1].startswith(fence):
                fence = None
            yield False, line
        elif fence:
            yield False, line
        else:
            yield from segments(line)


def read_pending():
    pending = []
    for source in sorted((ROOT / 'zh').rglob('*.md')):
        path = ROOT / 'en' / source.relative_to(ROOT / 'zh')
        raw = source.read_text(encoding='utf-8')
        digest = hashlib.sha256(raw.encode()).hexdigest()
        if path.exists() and f'sourceHash: {digest}' in path.read_text(encoding='utf-8').split('---', 2)[1]:
            continue
        _, meta, markdown = raw.split('---', 2)
        data = yaml.safe_load(meta)
        data['sourceHash'] = digest
        pending.append((path, data, list(parse_body(markdown))))
    return pending


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('model', type=Path, help='Unpacked translate-zh_en-1_9 folder')
    args = parser.parse_args()
    pending = read_pending()
    if not pending:
        print('All translations are current.')
        return
    processor = sentencepiece.SentencePieceProcessor(model_file=str(args.model / 'sentencepiece.model'))
    model = ctranslate2.Translator(str(args.model / 'model'), device='cpu', compute_type='int8', intra_threads=4)
    texts = {text for _, _, parts in pending for translate, text in parts if translate}
    for _, data, _ in pending:
        if not data.get('titleEn'):
            texts.add(data['title'])
        if data.get('description'):
            texts.add(data['description'])
    texts = sorted(texts, key=len)
    english = {}
    print(f'Translating {len(texts)} passages in {len(pending)} files…', flush=True)
    for i in range(0, len(texts), 32):
        group = texts[i:i+32]
        results = model.translate_batch(processor.encode(group, out_type=str), beam_size=3, repetition_penalty=1.1)
        for original, result in zip(group, results):
            english[original] = ''.join(result.hypotheses[0]).replace('▁', ' ').strip()
    for path, data, parts in pending:
        data['title'] = data.pop('titleEn', None) or english[data['title']]
        if data.get('description'):
            data['description'] = english[data['description']]
        body = ''.join(english[text] if translate else text for translate, text in parts)
        body = body.replace('](/zh/', '](/en/')
        path.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(mode='w', dir=path.parent, delete=False, encoding='utf-8') as tmp:
            tmp.write('---\n' + yaml.safe_dump(data, allow_unicode=True, sort_keys=False) + '---' + body)
        os.replace(tmp.name, path)
    print(f'Updated {len(pending)} English Markdown files.')


if __name__ == '__main__':
    main()
