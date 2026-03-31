// file_read.js
const http = require('http'); // модуль для сервера
const fs = require('fs');     // модуль для роботи з файлами

// Беремо порт із аргументів командного рядка
const port = process.argv[2] || 3000;

// Створюємо сервер
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/data') {
    try {
      // Читаємо файл data.json
      const rawData = fs.readFileSync('data.json', 'utf8');

      // Парсимо JSON
      const jsonData = JSON.parse(rawData);

      // Відправляємо успішну відповідь
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(jsonData));

    } catch (err) {
      // Якщо файл не читається або JSON некоректний
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Помилка читання або JSON');
    }

  } else {
    // Якщо запит не /data
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

// Запуск сервера
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});