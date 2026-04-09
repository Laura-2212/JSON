const http = require ('http');

const hostname = '127.0.0.1';
const port = 3000;

//funcao p manmiplar requisições
const requestHandler = (req, res) => {
    //def cabeçalho da resposta
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application /json');

    //def a logica da rota
    if (req.url === '/hello' && req.method === 'GET') {
        res.end(JSON.stringify({ message: 'Hello, World!' }));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Rota não encontrada ' }));
    }
};

//cria o servidor
const server = http.createServer(requestHandler);

//inicia o servidor
server.listen(port, hostname, () => {
    console.log(`Servidor rodando em http://${hostname}:${port}/`);
});