import { existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const cache = fileURLToPath(new URL('../.translations/', import.meta.url));
const script = fileURLToPath(new URL('./translate-articles.py', import.meta.url));
const model = join(cache, 'translate-zh_en-1_9');
const optional = process.argv.includes('--if-installed');

if (!existsSync(join(model, 'model', 'model.bin'))) {
  console.warn('The local translation model is unavailable. See the translation setup in README.md.');
  if (optional) console.log('Building with the checked-in English articles.');
  process.exit(optional ? 0 : 1);
}

const pythonPath = [join(cache, 'python'), process.env.PYTHONPATH].filter(Boolean).join(delimiter);
const processResult = spawnSync(process.env.PYTHON || 'python3', [script, model], {
  env: { ...process.env, PYTHONPATH: pythonPath },
  stdio: 'inherit',
});
if (processResult.error) console.error(processResult.error.message);
process.exit(processResult.status ?? 1);
