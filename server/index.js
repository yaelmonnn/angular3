// server/index.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let items = [
  { id: '1', title: 'Item inicial', description: 'Desde server', votesUp: 0, votesDown: 0 }
];

// GET - retorna array
app.get('/api/items', (req, res) => {
  res.json(items);
});

// POST - agrega elemento (recibe JSON) y retorna { success: true, item }
app.post('/api/items', (req, res) => {
  const item = req.body;
  if(!item || !item.id) {
    return res.status(400).json({ success: false, message: 'Item inválido' });
  }
  items.push(item);
  // simular retardo
  setTimeout(() => {
    res.status(201).json({ success: true, item });
  }, 300);
});

// Opcional: reiniciar (testing)
app.post('/api/reset', (req, res) => {
  items = req.body.items || [];
  res.json({ success: true, items });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API server listening on http://localhost:${port}`));
