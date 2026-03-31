const http = require('http');

// Визначаємо порт: 
// 1. Аргумент командного рядка (process.argv[2])
// 2. Змінна оточення (process.env.PORT)
// 3. Значення за замовчуванням (3000)
const port = process.argv[2] || process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200);
    res.end('Server is running');
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Server started on port ${port}`);
});