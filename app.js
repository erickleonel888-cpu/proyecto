// app.js
const express = require('express');
const path = require('path');

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Servir la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Array para guardar scores en memoria (se borra al reiniciar)
let scores = [];

// --- ENDPOINTS API ---
// Obtener top 10 scores
app.get('/api/scores', (req, res) => {
  const top = scores.sort((a,b) => b.score - a.score).slice(0,10);
  res.json(top);
});

// Guardar un score nuevo
app.post('/api/scores', (req, res) => {
  const { name, score, level } = req.body;
  if (!name || score === undefined) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }
  scores.push({ name, score, level });
  res.json({ ok: true });
});

// Arrancar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
