const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');
const { Transform } = require('stream');

const port = process.argv[2];

// Створюємо трансформ-потік для перетворення в uppercase
const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    // Перетворюємо чанк (Buffer) у рядок, робимо великим і відправляємо далі
    this.push(chunk.toString().toUpperCase());
    callback();
  }
});

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/upper') {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.writeHead(400);
      return res.end('Missing fileName');
    }

    const filePath = path.join(process.cwd(), fileName);

    // Перевірка існування файлу
    fs.access(filePath, fs.constants.F_OK, (err) => {
      if (err) {
        res.writeHead(400);
        return res.end('File not found');
      }

      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

      const readStream = fs.createReadStream(filePath);

      // Складаємо ланцюжок (pipeline):
      // Файл -> Трансформація -> Відповідь
      readStream
        .pipe(upperCaseTransform)
        .pipe(res);

      readStream.on('error', () => {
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