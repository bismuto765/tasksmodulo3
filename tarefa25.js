// Objeto com o orçamento mensal
const orcamento = {
    alimentacao: {
        planejado: 800,
        gasto: 750
    },
    transporte: {
        planejado: 300,
        gasto: 350
    },
    lazer: {
        planejado: 400,
        gasto: 450
    },
    saude: {
        planejado: 250,
        gasto: 200
    }
};

let totalPlanejado = 0;
let totalGasto = 0;

console.log("=== Controle de Orçamento Mensal ===\n");

// Percorre as categorias
for (let categoria in orcamento) {
    const planejado = orcamento[categoria].planejado;
    const gasto = orcamento[categoria].gasto;

    totalPlanejado += planejado;
    totalGasto += gasto;

    if (gasto <= planejado) {
        console.log(
            `${categoria}: Dentro do orçamento (Planejado: R$${planejado}, Gasto: R$${gasto})`
        );
    } else {
        console.log(
            `${categoria}: Acima do orçamento (Planejado: R$${planejado}, Gasto: R$${gasto})`
        );
    }
}

// Calcula o saldo geral
const saldo = totalPlanejado - totalGasto;

console.log("\n=== Resumo do Mês ===");
console.log(`Total planejado: R$ ${totalPlanejado.toFixed(2)}`);
console.log(`Total gasto: R$ ${totalGasto.toFixed(2)}`);
console.log(`Saldo: R$ ${saldo.toFixed(2)}`);

if (saldo >= 0) {
    console.log("Você terminou o mês dentro do orçamento.");
} else {
    console.log("Você gastou mais do que o planejado.");
}