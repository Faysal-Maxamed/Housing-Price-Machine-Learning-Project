const path = require("path");

module.exports = {
  apps: [
    {
      name: "house-prediction",
      cwd: __dirname,
      script: path.join(__dirname, "scripts", "start-all.cjs"),
      interpreter: "node",
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
