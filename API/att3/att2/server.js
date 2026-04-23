const express = require('express');
const app = express();

app.use(express.json());

let tarefas = [];
let id = 1;

// GET
app.get('/tarefas', (req, res) => {
  res.status(200).json(tarefas);
});

// POST
app.post('/tarefas', (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "Nome da tarefa é obrigatório" });
  }

  const nova = { id: id++, nome };
  tarefas.push(nova);

  res.status(201).json(nova);
});

// DELETE
app.delete('/tarefas/:id', (req, res) => {
  const idParam = parseInt(req.params.id);

  const tarefa = tarefas.find(t => t.id === idParam);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas = tarefas.filter(t => t.id !== idParam);

  res.status(200).json({ mensagem: "Tarefa removida" });
});

app.listen(3001, () => {
  console.log("Servidor de tarefas rodando na porta 3001");
});