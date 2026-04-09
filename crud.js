const fs = require ("fs");
const prompt = require ("prompt-sync")();

function menu(){
    console.log("\nMenu de contatos:");
    console.log("\n1- Adicionar contatos:");
    console.log("\n2- Listar contatos:");
    console.log("\n3- Atualizar contatos:");
    console.log("\n4- Excluir contatos:");
    console.log("\n5- Sair:");
}

function main(){
    do{
        menu();
        opcao = prompt("escolha a opção:");
        switch (opcao){
            case "1":
                adicionar();
                break;
            case "2":
                listar();
                break;
            case "3":
                atualizar();
                break;
                case"4":
                    excluir();
                    break;
            case "5":
                console.log("Saindo...");
                break;
            default:
                console.log("Opção inválida!");
        }
    } while (opcao !== "5");
}

// Função para adicionar um contato
function lerDados(){
    const dados = fs .readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados || "[]"
    );// Retorna um array vazio se o arquivo estiver vazio
}
function adicionar(){
    const nome = prompt("Digite o nome do contato: ");
    const telefone = prompt("Digite o telefone do contato: ");
    const contatos = lerDados();
    contatos.push({ nome, telefone });
    salvarDados(contatos);
    console.log("contato adicionado com sucesso!");
}
function listar(){
    const contatos = lerDados();
    console.log("Contatos: ");
    contatos.forEach((contato, index) => {
        console.log(`${index + 1}. ${contato.nome} - ${contato.telefone}`);
    });
}
function atualizar(){
    const indexAtualizar = parseInt(prompt
        ("Digite o número do contato que deseja atualizar: ")) - 1;
    const contatos = lerDados();
    if (indexAtualizar >=0 && indexAtualizar < contatos.legth){
        const novoNome = prompt ("Digite o novo nome do contato: ");
        const novoTelefone = prompt ("Digite o novo telefone do contato: ");
        contatos [indexAtualizar] = {nome: novoNome, telefone: novoTelefone};
         salvarDados(contatos);
        console.log("Contato atualizado com sucesso!");
    }else{
        console.log("Número do contato inválido!");
    }
}

function excluir() {
    const indexExcluir = parseInt(prompt
        ("Digite o número do contato que deseja excluir: ")) - 1;
    const contatos = lerDados();
    if (indexExcluir >= 0 && indexExcluir < contatos.length){
        contatos.splice(indexExcluir, 1);
        salvarDados(contatos);
        console.log("Contato excluído com sucesso!");
        console.log("contato excluido com sucesso!");
    } else {
        console.log("Número do contato inválido!");
    }

    function salvarDados(contatos) {
        fs.writeFileSync("contatos.json", JSON.stringify
            (contatos, null, 2));
    }
}

main();