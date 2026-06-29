// Importa o prompt-sync
const prompt = require("prompt-sync")();

// Array de objetos representando contatos
const contatos = [
    {
        nome: "Ana Silva",
        telefone: "(51) 99999-1111",
        email: "ana@email.com"
    },
    {
        nome: "Bruno Souza",
        telefone: "(51) 98888-2222",
        email: "bruno@email.com"
    },
    {
        nome: "Carlos Lima",
        telefone: "(51) 97777-3333",
        email: "carlos@email.com"
    }
];

console.log("=== Lista de Contatos ===");

// Lista todos os contatos usando forEach
contatos.forEach(contato => {
    console.log(`
Nome: ${contato.nome}
Telefone: ${contato.telefone}
E-mail: ${contato.email}
-------------------------`);
});

// Busca de contato pelo nome
const nomeBusca = prompt("\nDigite o nome do contato que deseja buscar: ");

let encontrado = false;

for (const contato of contatos) {
    if (contato.nome.toLowerCase() === nomeBusca.toLowerCase()) {
        console.log("\n=== Contato Encontrado ===");
        console.log(`Nome: ${contato.nome}`);
        console.log(`Telefone: ${contato.telefone}`);
        console.log(`E-mail: ${contato.email}`);
        encontrado = true;
        break;
    }
}

if (!encontrado) {
    console.log("\nContato não encontrado.");
}