const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parts = req.url.split('/');
  const id = parseInt(parts[2]);

  // Перевіряємо метод DELETE та шлях /items/:id
  if (req.method === 'DELETE' && parts[1] === 'items' && !isNaN(id)) {
    const filePath = path.join(process.cwd(), 'data.json');

    // 1. Читаємо поточні дані
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end();
      }

      try {
        let items = JSON.parse(data);
        const initialLength = items.length;

        // 2. Фільтруємо масив (залишаємо все, крім потрібного ID)
        const filteredItems = items.filter(item => item.id !== id);

        // 3. Перевіряємо, чи був такий ID взагалі
        if (filteredItems.length === initialLength) {
          res.writeHead(404);
          return res.end();
        }

        // 4. Записуємо оновлений список назад у файл
        fs.writeFile(filePath, JSON.stringify(filteredItems, null, 2), (writeErr) => {
          if (writeErr) {
            res.writeHead(500);
            return res.end();
          }

          res.writeHead(200);
          res.end();
        });
      } catch (e) {
        res.writeHead(500);
        res.end();
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);