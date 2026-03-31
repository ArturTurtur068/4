const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // 1. Отримуємо ID з URL (наприклад, з /data/2 отримаємо 2)
  const parts = req.url.split('/');
  const id = parseInt(parts[parts.length - 1]);

  if (req.method === 'PUT' && req.url.startsWith('/data/')) {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      console.log(`Отримано тіло для ID ${id}:`, body);

      let updateData;
      try {
        updateData = JSON.parse(body);
      } catch (e) {
        console.error("Помилка парсингу JSON з запиту");
        res.writeHead(400);
        return res.end();
      }

      // 2. Читаємо файл data.json
      const filePath = path.join(__dirname, 'data.json');
      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          console.error("Файл data.json не знайдено");
          res.writeHead(500);
          return res.end();
        }

        try {
          let list = JSON.parse(data);
          const index = list.findIndex(item => item.id === id);

          if (index === -1) {
            res.writeHead(404);
            return res.end();
          }

          // 3. Оновлюємо елемент
          list[index] = { ...list[index], ...updateData, id };

          // 4. Записуємо назад
          fs.writeFile(filePath, JSON.stringify(list, null, 2), (writeErr) => {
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
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);