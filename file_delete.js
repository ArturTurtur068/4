const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parts = req.url.split('/');
  const id = parseInt(parts[parts.length - 1]);

  // Перевіряємо метод DELETE та правильність маршруту
  if (req.method === 'DELETE' && req.url.startsWith('/data/')) {
    const filePath = path.join(process.cwd(), 'data.json');

    // 1. Читаємо файл
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        // Якщо файлу немає (error 500 за умовою)
        res.writeHead(500);
        return res.end();
      }

      let list;
      try {
        // 2. Парсимо вміст файлу
        list = JSON.parse(data);
      } catch (parseErr) {
        // Якщо JSON у файлі пошкоджений (error 400 за умовою)
        res.writeHead(400);
        return res.end();
      }

      // 3. Шукаємо елемент
      const initialLength = list.length;
      const updatedList = list.filter(item => item.id !== id);

      // Якщо довжина масиву не змінилася — id не знайдено
      if (updatedList.length === initialLength) {
        res.writeHead(404);
        return res.end();
      }

      // 4. Записуємо оновлений масив назад у файл
      fs.writeFile(filePath, JSON.stringify(updatedList, null, 2), (writeErr) => {
        if (writeErr) {
          res.writeHead(500);
          return res.end();
        }
        res.writeHead(200);
        res.end();
      });
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);