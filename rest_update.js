const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parts = req.url.split('/');
  const id = parseInt(parts[2]);

  // Перевіряємо метод PUT, шлях /items/ та наявність ID
  if (req.method === 'PUT' && parts[1] === 'items' && !isNaN(id)) {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const updateData = JSON.parse(body);
        const filePath = path.join(process.cwd(), 'data.json');

        fs.readFile(filePath, 'utf8', (err, data) => {
          if (err) {
            res.writeHead(500);
            return res.end();
          }

          let items = JSON.parse(data);
          const index = items.findIndex(item => item.id === id);

          // Якщо елемента з таким ID немає
          if (index === -1) {
            res.writeHead(404);
            return res.end();
          }

          // Оновлюємо об'єкт (зберігаємо старий ID, додаємо нові поля)
          const updatedItem = { ...items[index], ...updateData, id };
          items[index] = updatedItem;

          fs.writeFile(filePath, JSON.stringify(items, null, 2), (writeErr) => {
            if (writeErr) {
              res.writeHead(500);
              return res.end();
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(updatedItem));
          });
        });
      } catch (e) {
        // Помилка парсингу JSON з тіла запиту
        res.writeHead(400);
        res.end();
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);