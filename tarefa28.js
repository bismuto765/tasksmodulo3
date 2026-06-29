// Array de objetos representando produtos
const produtos = [
    { nome: "Notebook", preco: 3500, quantidade: 5 },
    { nome: "Mouse", preco: 80, quantidade: 20 },
    { nome: "Teclado", preco: 150, quantidade: 10 },
    { nome: "Monitor", preco: 900, quantidade: 8 }
];

let valorTotalEstoque = 0;

console.log("=== Relatório de Estoque ===");

// Calcula e exibe o valor em estoque de cada produto
produtos.forEach(produto => {
    const valorProduto = produto.preco * produto.quantidade;
    valorTotalEstoque += valorProduto;

    console.log(
        `${produto.nome} | Preço: R$ ${produto.preco.toFixed(2)} | ` +
        `Quantidade: ${produto.quantidade} | ` +
        `Valor em Estoque: R$ ${valorProduto.toFixed(2)}`
    );
});

// Exibe o valor total geral
console.log("\n=== Resumo Geral ===");
console.log(`Valor total do estoque: R$ ${valorTotalEstoque.toFixed(2)}`);