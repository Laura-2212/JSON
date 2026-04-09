// Importa módulos necessários

const fs = require("fs"); // Para leitura e gravação
const prompt = require("prompt-sync")();

function menu () {
    console.log("\nMenu de contatos:");
    console.log("1. Adicionar Contato");
    console.log("2. Listar Contatos");
    console.log("3. Atualizar Contatos");
    console.log("4. Encluir Contato");
    console.log("5. Sair");
}

// Escolha do grupo
function escolheGrupo() {
    console.log("\n Tipo de contato: ")
    console.log("1. Aluno")
    console.log("2. Professor")

    const opcao = prompt("Escolha: ")

    if (opcao == "1") return "alunos";
    if (opcao == "2") return "professores";

    console.log("Opção inválida")
    return null;
}

function lerDados() {
    const dados = fs.readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados);
}

function salvarDados(dados) {
    fs.writeFileSync("contatos.json", JSON.stringify(dados, null, 2));
}

// Função para adicionar um contato
function adicionar() {
    const grupo = escolheGrupo();
    if (!grupo) return;

    const nome = prompt("Digite o nome do contato: ");
    const telefone = prompt("Digite o telefone do contato: ");

    const dados = lerDados();
    dados[grupo].push({ nome, telefone });

    salvarDados(dados);
    console.log("Contato adicionado com sucesso!");
}

function listar(){ 
    const grupo = escolheGrupo();
    if (!grupo) return;
    const dados = lerDados();
    console.log(`\nLista de ${grupo.toUpperCase()}:`);
    dados[grupo].forEach((contato, index) => {
        console.log(`${index + 1}. ${contato.nome} - ${contato.telefone}`);
    });
}

// Função para atualizar um contato
function atualizar() {
    const grupo = escolheGrupo();
    if (!grupo) return;

    const dados = lerDados();

    const index = parseInt(prompt(`Digite o número do contato que deseja atualizar (1-${dados[grupo].length}): `)) - 1;

    if (index >= 0 && index < dados[grupo].length) {
        const novoNome = prompt("Digite o novo nome do contato: ");
        const novoTelefone = prompt("Digite o novo telefone do contato: ");

        dados[grupo][index] = { nome: novoNome, telefone: novoTelefone };
        salvarDados(dados);
        console.log("Contato atualizado com sucesso!");
    } else {
        console.log("Contato inválido.");
    }