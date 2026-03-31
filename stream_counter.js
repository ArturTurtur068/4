const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/count') {
    let bytes = 0;
    let chunks = 0;

    // Подія 'data' спрацьовує щоразу, коли приходить нова порція даних
    req.on('data', (chunk) => {
      chunks++;
      bytes += chunk.length; // chunk — це зазвичай Buffer, тому використовуємо .length
    });

    // Подія 'end' означає, що запит повністю отримано
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        bytes: bytes,
        chunks: chunks
      }));
    });

    // Обробка помилок у потоці запиту
    req.on('error', (err) => {
      res.writeHead(500);
      res.end();
    });

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);