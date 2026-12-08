const express = require('express');
const app = express();
app.use(express.json());

const students = [{ id: 1, name: 'Aida' }];

app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

app.get('/students', (req, res) => {
  res.json(students);
});

app.post('/students', (req, res) => {
  console.log('Пришли данные:', req.body);
  students.push(req.body);
  res.status(201).json(req.body);
});

app.listen(3000, () => console.log('Сервер запущен на порту 3000'));
