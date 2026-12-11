import express from 'express';

const PORT = 3002;
// 3000 mam zajety
const app = express();

app.get('/api/powitanie', (req, res) => {
  res.send('Witaj z Expressa!');
});

const server = app.listen(PORT);

server.on('listening', () => {
  console.log(`Serwer działa: http://localhost:${PORT}/`);
});

app.use(express.static('public'));
