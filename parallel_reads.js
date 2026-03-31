const http = require('http');
const fs = require('fs').promises;

const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/parallel') {
    const startTime = Date.now();

    try {
      // Запускаємо читання всіх файлів ОДНОЧАСНО
      // Promise.all повертає масив результатів у тому ж порядку
      const results = await Promise.all([
        fs.readFile('a.txt', 'utf8'),
        fs.readFile('b.txt', 'utf8'),
        fs.readFile('c.txt', 'utf8')
      ]);

      const endTime = Date.now();
      const elapsedMs = endTime - startTime;

      // results[0] це a.txt, results[1] це b.txt і так далі
      const combined = results.map(content => content.trim()).join('');

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        combined: combined,
        elapsedMs: elapsedMs
      }));

    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "One or more files missing" }));
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);