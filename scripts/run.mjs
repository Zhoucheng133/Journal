import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

const pythonScript = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "translate.py"
);

const commands = process.platform === "win32"
  ? ["python", "py"]
  : ["python3", "python"];

let python = null;

for (const cmd of commands) {
  const result = spawnSync(cmd, ["--version"], {
    encoding: "utf-8",
    windowsHide: true
  });

  if (result.status === 0) {
    python = cmd;
    console.log(`Python: ${cmd}`);
    break;
  }
}

if (!python) {
  console.error("No python found");
  process.exit(1);
}

const result = spawnSync(
  python,
  [pythonScript, ...process.argv.slice(2)],
  {
    cwd: projectRoot,
    stdio: "inherit",
    windowsHide: true
  }
);

if (result.error) {
  console.error("Execute failed:", result.error.message);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}