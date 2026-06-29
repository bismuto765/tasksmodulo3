// Nó da lista ligada
class No {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

// Lista ligada
class ListaLigada {
    constructor() {
        this.cabeca = null;
    }

    // Adiciona uma tarefa ao final da lista
    adicionar(tarefa) {
        const novoNo = new No(tarefa);

        if (this.cabeca === null) {
            this.cabeca = novoNo;
            return;
        }

        let atual = this.cabeca;

        while (atual.proximo !== null) {
            atual = atual.proximo;
        }

        atual.proximo = novoNo;
    }

    // Remove uma tarefa pelo nome
    remover(tarefa) {
        if (this.cabeca === null) {
            return;
        }

        // Remove se estiver na cabeça
        if (this.cabeca.valor === tarefa) {
            this.cabeca = this.cabeca.proximo;
            return;
        }

        let atual = this.cabeca;

        while (
            atual.proximo !== null &&
            atual.proximo.valor !== tarefa
        ) {
            atual = atual.proximo;
        }

        if (atual.proximo !== null) {
            atual.proximo = atual.proximo.proximo;
        }
    }

    // Exibe todas as tarefas
    exibir() {
        if (this.cabeca === null) {
            console.log("Lista vazia.");
            return;
        }

        let atual = this.cabeca;

        while (atual !== null) {
            console.log(`- ${atual.valor}`);
            atual = atual.proximo;
        }
    }
}

// Simulação do gerenciador de tarefas
const tarefas = new ListaLigada();

tarefas.adicionar("Estudar JavaScript");
tarefas.adicionar("Fazer exercícios");
tarefas.adicionar("Enviar trabalho");
tarefas.adicionar("Ler documentação");

console.log("=== Lista de Tarefas (Antes da Remoção) ===");
tarefas.exibir();

tarefas.remover("Enviar trabalho");

console.log("\n=== Lista de Tarefas (Depois da Remoção) ===");
tarefas.exibir();