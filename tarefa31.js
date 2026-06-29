// Fila da clínica
const fila = [];

// Função para adicionar paciente à fila (enqueue)
function chegarPaciente(nome) {
    fila.push(nome);
    console.log(`Paciente ${nome} chegou à clínica.`);
    exibirFila();
}

// Função para chamar o próximo paciente (dequeue)
function chamarProximo() {
    if (fila.length > 0) {
        const paciente = fila.shift();
        console.log(`Chamando paciente: ${paciente}`);
    } else {
        console.log("Não há pacientes na fila.");
    }
    exibirFila();
}

// Função para exibir a fila
function exibirFila() {
    if (fila.length > 0) {
        console.log("Fila atual:", fila.join(" -> "));
    } else {
        console.log("Fila vazia.");
    }
    console.log("----------------------");
}

// Simulação da chegada de 5 pacientes
chegarPaciente("Ana");
chegarPaciente("Bruno");
chegarPaciente("Carlos");
chegarPaciente("Daniela");
chegarPaciente("Eduardo");

// Simulação do atendimento de 3 pacientes
chamarProximo();
chamarProximo();
chamarProximo();