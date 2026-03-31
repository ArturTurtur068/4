const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Оскільки це вправа саме на 404, ми повертаємо помилку для БУДЬ-ЯКОГО запиту.
  // В реальних додатках це був би блок else після всіх маршрутів.
  
  const errorResponse = {
    error: "Not found"
  };

  // Встановлюємо статус 404 та JSON заголовок
  res.writeHead(404, { 'Content-Type': 'application/json' });
  
  // Відправляємо JSON тіло
  res.end(JSON.stringify(errorResponse));
});

server.listen(port, () => {
  console.log(`404 сервер запущено на порту ${port}`);
});