const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(expressLayouts);
app.set('layout', 'layout');

let tasks = [
  // { text: 'サンプルタスク', done: false, due: '2025-08-10' }
];

app.get('/', (req, res) => {
  res.render('index', { tasks, title: 'ToDo アプリ' });
});

app.post('/add', (req, res) => {
  const { task, due } = req.body;
  if (task && task.trim() !== '') {
    tasks.push({ text: task.trim(), done: false, due: due || null });
  }
  res.redirect('/');
});

app.post('/toggle/:index', (req, res) => {
  const idx = parseInt(req.params.index, 10);
  if (!isNaN(idx) && tasks[idx]) {
    tasks[idx].done = !tasks[idx].done;
  }
  res.redirect('/');
});

app.post('/delete/:index', (req, res) => {
  const idx = parseInt(req.params.index, 10);
  if (!isNaN(idx)) {
    tasks.splice(idx, 1);
  }
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
