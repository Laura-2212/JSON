const express = require('express');
const app = express();

// Middleware global
app.use((req, res, next) => {
  console.log(`[LOG] ${req.method} - ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.status(200).send("Middleware funcionando");
});

app.listen(3002, () => {
  console.log("Servidor com middleware de log");
});