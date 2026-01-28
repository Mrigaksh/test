module.exports = {
  apps: [
    {
      name: "ecomm-api",
      script: "dist/server.js",
      instances: 1,          // keep 1 inside Docker
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000
      }
    }
  ]
};
