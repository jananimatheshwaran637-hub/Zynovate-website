/**
 * PM2 process definition for the Zynovate Technologies API.
 *
 *   Start (first time):  pm2 start ecosystem.config.js
 *   Deploy new code:     pm2 reload zynovate_backend      (or: pm2 restart zynovate_backend)
 *   Logs / status:       pm2 logs zynovate_backend   |   pm2 describe zynovate_backend
 *
 * - Only the app named below is managed. Never run `pm2 restart all`, `pm2 delete all` or
 *   `pm2 kill` on the shared server: other applications run under the same PM2 daemon.
 * - No secrets live here. The backend reads backend/.env itself (see backend/.env.example);
 *   keep that file at chmod 600 and out of git.
 * - Fork mode with ONE instance: the in-memory rate limiter and the 1 GB shared RAM budget both
 *   assume a single process. (Cluster mode would multiply memory use and split rate-limit counters.)
 */
const path = require('path');

const backendDir = path.join(__dirname, 'backend');

module.exports = {
  apps: [
    {
      name: 'zynovate_backend',
      script: path.join(backendDir, 'src', 'server.js'),
      cwd: backendDir,

      exec_mode: 'fork',
      instances: 1,

      env: {
        NODE_ENV: 'production',
      },

      // Restart behaviour
      autorestart: true,
      watch: false,
      min_uptime: '15s',               // a start that dies sooner counts as a failed start
      max_restarts: 10,                // then PM2 stops retrying (e.g. invalid backend/.env)
      exp_backoff_restart_delay: 200,  // 200 ms, growing on repeated crashes

      // Memory guard for the shared 1 GB server (Express + mysql2 idles around 80-100 MB).
      max_memory_restart: '256M',
      node_args: '--max-old-space-size=192',

      // The server closes HTTP + MySQL on SIGINT/SIGTERM within 10 s; PM2 must wait longer.
      kill_timeout: 12000,

      // Logs: ~/.pm2/logs/zynovate-backend-out.log / zynovate-backend-error.log
      time: true,
      merge_logs: true,
    },
  ],
};
