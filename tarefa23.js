// Objeto funcionário
const funcionario = {
    nome: "João Silva",
    cargo: "Desenvolvedor",
    salario: 3500,
    anosExperiencia: 4
};

console.log("=== Dados do Funcionário ===");

// Exibe todas as propriedades do objeto
for (let propriedade in funcionario) {
    console.log(`${propriedade}: ${funcionario[propriedade]}`);
}

// Calcula o bônus anual
let bonus = 0;

if (funcionario.anosExperiencia <= 2) {
    bonus = funcionario.salario * 0.05;
} else if (funcionario.anosExperiencia <= 5) {
    bonus = funcionario.salario * 0.10;
} else {
    bonus = funcionario.salario * 0.15;
}

console.log(`\nBônus anual: R$ ${bonus.toFixed(2)}`);