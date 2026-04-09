// Importa readline para entrada de dados
const readline = require('readline');

// Cria interface do terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função principal
async function buscarPokemon(nome) {
  try {
    // Normaliza o input (minúsculo e sem espaços)
    nome = nome.toLowerCase().trim();

    if (!nome) {
      console.log("❌ Digite o nome de um Pokémon.");
      return;
    }

    // URL da PokeAPI
    const url = `https://pokeapi.co/api/v2/pokemon/${nome}`;

    // Requisição HTTP GET
    const resposta = await fetch(url);

    // Verifica erro HTTP (ex: 404)
    if (!resposta.ok) {
      console.log("❌ Pokémon não encontrado.");
      return;
    }

    // Converte para JSON
    const dados = await resposta.json();

    // Pegando habilidades
    const habilidades = dados.abilities
      .map(h => h.ability.name)
      .join(", ");

    // Pegando tipos
    const tipos = dados.types
      .map(t => t.type.name)
      .join(", ");

    // Exibe no console
    console.log("\n🐱‍👤 Dados do Pokémon:\n");
    console.log(`Nome: ${dados.name}`);
    console.log(`ID: ${dados.id}`);
    console.log(`Altura: ${dados.height}`);
    console.log(`Peso: ${dados.weight}`);
    console.log(`Tipos: ${tipos}`);
    console.log(`Habilidades: ${habilidades}`);

  } catch (erro) {
    console.log("⚠️ Erro na requisição:", erro.message);
  }
}

// Pergunta ao usuário
rl.question("Digite o nome de um Pokémon: ", (nome) => {
  buscarPokemon(nome).then(() => rl.close());
});