const { spawn } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");
const children = [];
let shuttingDown = false;

function run(name, command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    env: process.env,
    stdio: "inherit",
  });
  children.push(child);
  child.on("exit", (code) => {
    if (shuttingDown) return;
    console.error(`[${name}] exited (${code ?? 0})`);
    shutdown(code ?? 1);
  });
}

function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    try {
      child.kill("SIGTERM");
    } catch {
      /* already gone */
    }
  }
  setTimeout(() => process.exit(code), 800);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

run("ml", process.execPath, [path.join(root, "scripts", "start-ml.cjs")], root);
run("api", "npm", ["start"], path.join(root, "backend"));
run("web", "npm", ["start"], path.join(root, "frontend"));
