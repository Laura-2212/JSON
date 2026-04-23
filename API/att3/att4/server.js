const express = require('express');
const app = express();

let tarefas = [];

// DELETE com erro
app.delete('/tarefas/:id', (req, res, next) => {
  const id = parseInt(req.params.id);

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return next({ status: 404, message: "Tarefa não encontrada" });
  }

  res.status(200).json({ mensagem: "Removida" });
});

// Middleware de erro
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    erro: err.message || "Erro interno do servidor"
  });
});

app.listen(3003, () => {
  console.log("Servidor com tratamento de erros");
});