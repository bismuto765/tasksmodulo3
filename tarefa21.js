const prompt = require("prompt-sync")({ sigint: true});

// Criação do objeto produto
const produto = {
    nome: prompt("Digite o nome do produto: "),
    preco: Number(prompt("Digite o preço do produto: ")),
    categoria: prompt("Digite a categoria do produto: "),
    quantidadeEstoque: Number(prompt("Digite a quantidade em estoque: "))
};

console.log("\n=== Dados do Produto ===");

// Percorre e exibe todas as propriedades do objeto
for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
}

// Adiciona a propriedade desconto
produto.desconto = Number(prompt("\nDigite o desconto (%): "));

// Calcula o preço final
const precoFinal = produto.preco - (produto.preco * produto.desconto / 100);

console.log("\n=== Produto Atualizado ===");
for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
}

console.log(`\nPreço final com desconto: R$ ${precoFinal.toFixed(2)}`);