const http = require('http');

// Отримуємо порт (важливо, щоб це був process.argv[2])
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевірка має бути точною: GET та /time
  if (req.method === 'GET' && req.url === '/time') {
    const data = {
      now: new Date().toISOString()
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  } else {
    // Для всіх інших запитів
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);