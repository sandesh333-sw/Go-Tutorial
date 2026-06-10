// PM2 process config for running GoQuest on a VPS (native Node path).
// Usage:  npm ci && npm run build && pm2 start ecosystem.config.js
//
// We run `next start` bound to localhost so that nginx is the only
// public-facing entrypoint (TLS termination + reverse proxy).
module.exports = {
  apps: [
    {
      name: "goquest",
      script: "node_modules/next/dist/bin/next",
      args: "start -H 127.0.0.1 -p 3000",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "400M",
      env: {
        NODE_ENV: "production",
        NEXT_TELEMETRY_DISABLED: "1",
      },
    },
  ],
};
