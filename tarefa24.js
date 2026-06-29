// Importa o prompt-sync
const prompt = require("prompt-sync")();

// Objeto de inventário
const inventario = {
    espada: 1,
    pocao: 5,
    escudo: 2
};

console.log("=== Inventário do Jogador ===");

// Exibe todos os itens do inventário
for (let item in inventario) {
    console.log(`${item}: ${inventario[item]}`);
}

// Solicita o item que o jogador deseja usar
const itemUsado = prompt("\nDigite o nome do item que deseja usar: ").toLowerCase();

// Verifica se o item existe no inventário
if (itemUsado in inventario) {
    if (inventario[itemUsado] > 0) {
        inventario[itemUsado]--;
        console.log(`\nVocê usou 1 ${itemUsado}.`);
        console.log(`Quantidade restante: ${inventario[itemUsado]}`);
    } else {
        console.log("\nItem esgotado!");
    }
} else {
    console.log("\nEsse item não existe no inventário.");
}

console.log("\n=== Inventário Atualizado ===");
for (let item in inventario) {
    console.log(`${item}: ${inventario[item]}`);
}