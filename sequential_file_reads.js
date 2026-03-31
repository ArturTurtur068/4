const http = require('http');
const fs = require('fs').promises;

const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/sequential') {
    const startTime = Date.now(); // Початок відліку часу

    try {
      // Читаємо файли ПОСЛІДОВНО (один за одним)
      const a = await fs.readFile('a.txt', 'utf8');
      const b = await fs.readFile('b.txt', 'utf8');
      const c = await fs.readFile('c.txt', 'utf8');

      const endTime = Date.now(); // Кінець відліку часу
      const elapsedMs = endTime - startTime;

      // Об'єднуємо вміст (видаляємо зайві пробіли/переноси рядків через trim)
      const combined = a.trim() + b.trim() + c.trim();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        combined: combined,
        elapsedMs: elapsedMs
      }));

    } catch (err) {
      // Якщо хоча б одного файлу немає
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "One or more files missing" }));
    }
  } else {
    // Обробка невідомих маршрутів або методів
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);