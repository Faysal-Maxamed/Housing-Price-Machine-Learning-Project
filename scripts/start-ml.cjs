const { spawn, spawnSync } = require("child_process");
const path = require("path");

const cwd = path.join(__dirname, "..", "machine-learning");
process.env.PORT = process.env.PORT || "9003";
process.env.FRONTEND_URL = process.env.FRONTEND_URL || "*";

const venvPython =
  process.platform === "win32"
    ? path.join(cwd, ".venv", "Scripts", "python.exe")
    : path.join(cwd, ".venv", "bin", "python");

const candidates =
  process.platform === "win32"
    ? [venvPython, "py", "python", "python3"]
    : [venvPython, "python3", "python"];

function findPython() {
  for (const cmd of candidates) {
    const result = spawnSync(cmd, ["--version"], {
      encoding: "utf8",
      shell: process.platform === "win32",
    });
    if (result.status === 0) return cmd;
  }
  return null;
}

const python = findPython();
if (!python) {
  console.error("Python not found. Install Python 3, then run: py app.py");
  process.exit(1);
}

const child = spawn(python, ["app.py"], {
  cwd,
  env: process.env,
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("exit", (code) => process.exit(code ?? 1));
