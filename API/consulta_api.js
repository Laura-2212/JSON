const prompt = require('prompt-sync')();


async function consultaCEP() {
    try{
                /*
                1. Solicitar ao usuário que digite um CEP 
                2. montar URL
                3. faz requisição HTTP (GET)
                4. Retorna resposta
                */
    
    let cep = prompt('Digite o CEP (somente numero): ');
    cep = cep.trim();

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.erro) {
        console.log('CEP não encontrado.');
        return;
    }

        console.log("dados do CEP: ");
        console.log("CEP: ", dados.cep);
        console.log(`Logradouro: ${dados.logradouro}`);
        console.log(`Bairro: ${dados.bairro}`);
        console.log(`Cidade: ${dados.localidade}`);
        console.log(`Estado: ${dados.uf}`);
    }
        catch(error => {
        console.log('Erro ao consultar o CEP:');
        console.log(error.message);
});
}

consultaCEP();
