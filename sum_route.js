const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === 'GET' && myUrl.pathname === '/sum') {
    // Отримуємо значення параметрів a та b
    const aParam = myUrl.searchParams.get('a');
    const bParam = myUrl.searchParams.get('b');

    // Перетворюємо їх на числа
    const a = parseFloat(aParam);
    const b = parseFloat(bParam);

    // Перевіряємо, чи є обидва значення коректними числами
    // isNaN перевіряє, чи не є результат "Not a Number"
    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: "Invalid numbers" }));
    }

    // Якщо все добре, рахуємо суму
    const result = { sum: a + b };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Sum сервер працює на порту ${port}`);
});