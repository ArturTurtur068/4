const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-array') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // 1. Валідація: чи є поле numbers масивом
        if (!data.numbers || !Array.isArray(data.numbers)) {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Missing or invalid numbers" }));
        }

        // 2. Валідація: чи всі елементи масиву є числами
        const allNumbers = data.numbers.every(n => typeof n === 'number');
        if (!allNumbers) {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Non-numeric values found" }));
        }

        // 3. Розрахунки
        const count = data.numbers.length;
        const sum = data.numbers.reduce((acc, curr) => acc + curr, 0);
        
        // Обробка порожнього масиву для середнього значення
        const average = count === 0 ? 0 : sum / count;

        const response = {
          count: count,
          sum: sum,
          average: average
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