// Objetos dos personagens
const personagem1 = {
    nome: "Guerreiro",
    vida: 120,
    ataque: 40,
    defesa: 30
};

const personagem2 = {
    nome: "Mago",
    vida: 90,
    ataque: 60,
    defesa: 20
};

console.log("=== Atributos dos Personagens ===");

// Exibe os atributos lado a lado
for (let atributo in personagem1) {
    console.log(
        `${atributo}: ${personagem1[atributo]} \t|\t ${personagem2[atributo]}`
    );
}

// Calcula o poder total de cada personagem
let poder1 = 0;
let poder2 = 0;

for (let atributo in personagem1) {
    if (atributo !== "nome") {
        poder1 += personagem1[atributo];
        poder2 += personagem2[atributo];
    }
}

console.log("\n=== Poder Total ===");
console.log(`${personagem1.joao}: ${poder1}`);
console.log(`${personagem2.julia}: ${poder2}`);

// Verifica quem tem maior poder
if (poder1 > poder2) {
    console.log(`\n${personagem1.joao} possui o maior poder total!`);
} else if (poder2 > poder1) {
    console.log(`\n${personagem2.julia} possui o maior poder total!`);
} else {
    console.log("\nOs dois personagens possuem o mesmo poder total!");
}