const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // 1. Перевіряємо метод та шлях
  if (req.method === 'GET' && req.url === '/items') {
    const filePath = path.join(process.cwd(), 'data.json');

    // 2. Читаємо файл
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        // Якщо файлу немає, повертаємо 500 або порожній масив (залежить від вимог, 
        // але зазвичай 500 для системних помилок)
        res.writeHead(500);
        return res.end('Error reading data');
      }

      // 3. Відправляємо успішну відповідь
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data); // data вже є рядком JSON, тому JSON.stringify не потрібен
    });
  } else {
    // 4. Обробка невідомих маршрутів
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);