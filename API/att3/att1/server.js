const express = require('express');
const app = express();

const PORT = 3000;

app.get('/hello', (req, res) => {
  res.status(200).send("Olá, Mundo!");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});