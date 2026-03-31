const http = require('http');

// Отримуємо порт із першого аргументу командного рядка
// process.argv[0] - шлях до node
// process.argv[1] - шлях до файлу
// process.argv[2] - наш аргумент (порт)
const PORT = process.argv[2];

if (!PORT) {
  console.error('Будь ласка, вкажіть порт як аргумент: node solution.js <port>');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  // Перевіряємо метод та шлях
  if (req.method === 'GET' && req.url === '/') {
    // Встановлюємо статус та заголовок
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    
    // Відправляємо тіло відповіді та закриваємо з'єднання
    res.end('Welcome to Manual HTTP Router');
  } else {
    // Для інших маршрутів (хоча це не перевіряється, це гарна практика)
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});