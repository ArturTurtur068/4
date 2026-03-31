const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // 1. Перевіряємо шлях та метод
  if (req.method === 'POST' && req.url === '/upload') {
    const filePath = path.join(process.cwd(), 'upload.txt');
    
    // 2. Створюємо потік для запису у файл
    const dest = fs.createWriteStream(filePath);

    // 3. Перенаправляємо потік запиту (req) у потік файлу (dest)
    req.pipe(dest);

    // 4. Чекаємо завершення запису
    dest.on('finish', () => {
      res.writeHead(200);
      res.end('File uploaded successfully');
    });

    // Обробка помилок (наприклад, якщо немає прав на запис)
    dest.on('error', (err) => {
      res.writeHead(500);
      res.end('Internal Server Error');
    });

  } else {
    // Будь-який інший маршрут повертає 404
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);