const express = require('express');
const path = require('path');
const app = express();

// Servir arquivos estáticos
app.use(express.static('public'));

// Rota raiz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3004, () => {
  console.log("Servidor de arquivos estáticos");
});