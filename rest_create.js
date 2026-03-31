const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/items') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', () => {
      try {
        const newItemData = JSON.parse(body);
        const filePath = path.join(process.cwd(), 'data.json');

        fs.readFile(filePath, 'utf8', (err, data) => {
          let items = [];
          if (!err) {
            items = JSON.parse(data);
          }

          // Генеруємо новий ID
          const maxId = items.reduce((max, item) => Math.max(max, item.id), 0);
          const newItem = { id: maxId + 1, ...newItemData };

          items.push(newItem);

          fs.writeFile(filePath, JSON.stringify(items, null, 2), (writeErr) => {
            if (writeErr) {
              res.writeHead(500);
              return res.end();
            }
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newItem));
          });
        });
      } catch (e) {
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