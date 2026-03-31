const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-nested') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // 1. Валідація: перевірка наявності об'єкта user
        if (!data.user || typeof data.user !== 'object') {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Missing user object" }));
        }

        const { name, roles } = data.user;

        // 2. Валідація: перевірка ролей (має бути масивом)
        if (!roles || !Array.isArray(roles)) {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Missing or invalid roles" }));
        }

        // 3. Формування відповіді
        const response = {
          name: name || "Anonymous",
          roleCount: roles.length,
          // Перевіряємо наявність рядка "admin" у масиві ролей
          isAdmin: roles.includes("admin")
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);