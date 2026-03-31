const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parts = req.url.split('/'); // Розбиваємо шлях /items/1 на ["", "items", "1"]
  const id = parseInt(parts[2]);

  // 1. Перевіряємо метод, шлях та чи є ID числом
  if (req.method === 'GET' && parts[1] === 'items' && !isNaN(id)) {
    const filePath = path.join(process.cwd(), 'data.json');

    // 2. Читаємо файл даних
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end();
      }

      try {
        const items = JSON.parse(data);
        // 3. Шукаємо об'єкт із потрібним ID
        const item = items.find(i => i.id === id);

        if (item) {
          // Якщо знайдено — повертаємо 200 та об'єкт
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(item));
        } else {
          // Якщо ID немає в базі — 404
          res.writeHead(404);
          res.end();
        }
      } catch (parseErr) {
        res.writeHead(500);
        res.end();
      }
    });
  } else {
    // Неправильний маршрут або метод
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);