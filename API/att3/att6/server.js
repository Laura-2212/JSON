const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());

// GET
app.get('/usuarios', (req, res) => {
  res.status(200).json(db.getUsuarios());
});

// POST
app.post('/usuarios', (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "Nome obrigatório" });
  }

  res.status(201).json(db.addUsuario(nome));
});

// DELETE
app.delete('/usuarios/:id', (req, res) => {
  const sucesso = db.deleteUsuario(parseInt(req.params.id));

  if (!sucesso) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  res.status(200).json({ mensagem: "Usuário removido" });
});

app.listen(3005, () => {
  console.log("Servidor com DB simulado");
});