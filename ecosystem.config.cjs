const path = require("path");

const root = __dirname;

module.exports = {
  apps: [
    {
      name: "house-ml",
      cwd: path.join(root, "machine-learning"),
      script: path.join(root, "machine-learning", ".venv", "bin", "python"),
      args: "app.py",
      interpreter: "none",
      env: {
        PORT: "9003",
        FRONTEND_URL: "*",
      },
    },
    {
      name: "house-api",
      cwd: path.join(root, "backend"),
      script: "dist/index.js",
      env: {
        NODE_ENV: "production",
      },
    },
    {
      name: "house-web",
      cwd: path.join(root, "frontend"),
      script: "node_modules/next/dist/bin/next",
      args: "start -H 0.0.0.0 -p 2009",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
