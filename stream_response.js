const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // Перевіряємо шлях та метод
  if (req.method === 'GET' && parsedUrl.pathname === '/file') {
    const fileName = parsedUrl.query.fileName;

    // 1. Валідація: чи передано назву файлу
    if (!fileName) {
      res.writeHead(400);
      return res.end('Missing fileName');
    }

    const filePath = path.join(process.cwd(), fileName);

    // 2. Перевіряємо, чи існує файл перед стрімінгом
    fs.access(filePath, fs.constants.F_OK, (err) => {
      if (err) {
        res.writeHead(400);
        return res.end('File not found');
      }

      // 3. Налаштовуємо заголовки
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

      // 4. Створюємо потік читання та "вставляємо" його у відповідь (pipe)
      const src = fs.createReadStream(filePath);
      
      // Автоматично передає дані з файлу в res
      src.pipe(res);

      // Обробка помилок під час стрімінгу
      src.on('error', () => {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
    });

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);