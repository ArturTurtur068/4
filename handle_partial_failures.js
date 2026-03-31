const http = require('http');
const fs = require('fs').promises;

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/error-handling') {
    let body = '';

    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', async () => {
      let fileNames;
      try {
        fileNames = JSON.parse(body);
        if (!Array.isArray(fileNames)) throw new Error();
      } catch (e) {
        res.writeHead(400);
        return res.end();
      }

      // Запускаємо всі читання. allSettled не "вибухне" при помилці.
      const results = await Promise.allSettled(
        fileNames.map(name => fs.readFile(name, 'utf8'))
      );

      const successes = [];
      const failures = [];

      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          // Якщо успішно — додаємо вміст файлу
          successes.push(result.value.trim());
        } else {
          // Якщо помилка — додаємо ім'я файлу, який не вдалося прочитати
          failures.push(fileNames[index]);
        }
      });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        successes,
        failures,
        total: fileNames.length
      }));
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);