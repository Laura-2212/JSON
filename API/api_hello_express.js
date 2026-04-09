const express = require('express');

const app = express();

const PORT = 3000;

app.get('/hello', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});