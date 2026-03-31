const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/data') {
    let body = '';

    // 1. Отримуємо дані з потоку запиту
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        // 2. Валідація: чи є вхідні дані валідним JSON
        JSON.parse(body);

        // 3. Записуємо дані у файл data.json
        fs.writeFile('data.json', body, (err) => {
          if (err) {
            res.writeHead(500);
            return res.end(JSON.stringify({ error: "File write error" }));
          }

          // 4. Успішне завершення
          res.writeHead(200);
          res.end();
        });
      } catch (err) {
        // Якщо JSON невалідний — повертаємо 400
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);