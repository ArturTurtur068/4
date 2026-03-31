const http = require('http');

// Отримуємо порт
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Створюємо об'єкт URL, щоб легко дістати параметри
  // Другий аргумент 'http://localhost' потрібен, щоб розпарсити відносний шлях req.url
  const myUrl = new URL(req.url, `http://localhost:${port}`);

  // Перевіряємо метод та шлях (без урахування query-параметрів)
  if (req.method === 'GET' && myUrl.pathname === '/echo') {
    // Дістаємо значення параметра 'msg'
    const msg = myUrl.searchParams.get('msg') || '';

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Echo сервер запущено на порту ${port}`);
});