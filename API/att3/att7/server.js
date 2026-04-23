const express = require('express');
const app = express();

app.use(express.json());

let usuarios = [];
let id = 1;

// GET todos
app.get('/usuarios', (req, res) => {
  res.status(200).json(usuarios);
});

// GET por ID
app.get('/usuarios/:id', (req, res) => {
  const user = usuarios.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  res.status(200).json(user);
});

// POST
app.post('/usuarios', (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
  }

  const novo = { id: id++, nome };
  usuarios.push(novo);

  res.status(201).json(novo);
});

// PUT
app.put('/usuarios/:id', (req, res) => {
  const user = usuarios.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  user.nome = req.body.nome;

  res.status(200).json(user);
});

// DELETE
app.delete('/usuarios/:id', (req, res) => {
  const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  usuarios.splice(index, 1);

  res.status(200).json({ mensagem: "Usuário removido" });
});

app.listen(3006, () => {
  console.log("API REST completa rodando");
});