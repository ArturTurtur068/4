const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/missing-file') {
    const fileName = parsedUrl.query.fileName;

    // 1. Валідація наявності параметра
    if (!fileName) {
      res.writeHead(400);
      return res.end('fileName query parameter is required');
    }

    const filePath = path.join(process.cwd(), fileName);
    const readStream = fs.createReadStream(filePath);

    // 2. Обробка помилок потоку
    readStream.on('error', (err) => {
      console.error(`Stream error: ${err.message}`);

      // Якщо ми ще не встигли відправити заголовки (статус 200)
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal Server Error', message: 'Safe error message' }));
      } else {
        // Якщо помилка сталася посеред передачі даних — просто закриваємо потік
        res.end();
      }
    });

    // 3. Якщо все добре — стрімимо у відповідь
    readStream.pipe(res);

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);