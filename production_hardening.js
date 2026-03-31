const http = require('http');

// Пріоритет: змінні оточення, потім аргумент командного рядка, потім 3000
const port = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Функція для встановлення спільних заголовків безпеки та CORS
  const setBaseHeaders = (statusCode, contentType = 'application/json') => {
    res.writeHead(statusCode, {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Access-Control-Allow-Origin': '*' // CORS підтримка
    });
  };

  // 1. Обробка CORS Preflight (запит OPTIONS)
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // 2. Health Check
  if (req.method === 'GET' && req.url === '/health') {
    setBaseHeaders(200);
    return res.end(JSON.stringify({ ok: true }));
  }

  // 3. Симуляція критичної помилки (Error Handling)
  if (req.method === 'GET' && req.url === '/boom') {
    try {
      // Симулюємо помилку
      throw new Error('Something went wrong');
    } catch (err) {
      // Повертаємо 500, але сервер продовжує працювати
      setBaseHeaders(500, 'text/plain');
      return res.end('Internal Server Error');
    }
  }

  // 4. За замовчуванням (404)
  setBaseHeaders(404);
  res.end();
});

server.listen(port, () => {
  console.log(`Hardened server running on port ${port}`);
});