const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевіряємо метод та шлях
  if (req.method === 'POST' && req.url === '/json-echo') {
    let body = '';

    // Отримуємо дані потоком
    req.on('data', chunk => {
      body += chunk.toString();
    });

    // Коли потік закінчився
    req.on('end', () => {
      // Перевірка на порожнє тіло
      if (!body) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: "Missing body" }));
      }

      try {
        // Пробуємо розпарсити JSON
        const parsedData = JSON.parse(body);

        // Якщо успішно — повертаємо статус 200 та той самий об'єкт
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(parsedData));
        
      } catch (err) {
        // Якщо JSON невалідний — повертаємо 400
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else {
    // Для всіх інших маршрутів
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`JSON Echo сервер працює на порту ${port}`);
});