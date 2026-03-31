const http = require('http');
const crypto = require('crypto');
const util = require('util');

const pbkdf2Promise = util.promisify(crypto.pbkdf2);
const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/threadpool-limit') {
    const startTime = Date.now();
    const tasksCount = 8;
    const tasks = [];

    // Створюємо 8 важких криптографічних завдань
    for (let i = 0; i < tasksCount; i++) {
      tasks.push(
        pbkdf2Promise('secret', 'salt', 100000, 64, 'sha512')
      );
    }

    try {
      // Запускаємо їх паралельно
      await Promise.all(tasks);

      const durationMs = Date.now() - startTime;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        tasks: tasksCount,
        durationMs: durationMs
      }));
    } catch (err) {
      res.writeHead(500);
      res.end();
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);