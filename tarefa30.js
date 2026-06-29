// Pilha que representa o histórico do navegador
const historico = [];

// Função para visitar uma página (push)
function visitar(pagina) {
    historico.push(pagina);
    console.log(`Visitando: ${pagina}`);
    paginaAtual();
}

// Função para voltar uma página (pop)
function voltar() {
    if (historico.length > 1) {
        const paginaRemovida = historico.pop();
        console.log(`Voltando da página: ${paginaRemovida}`);
    } else {
        console.log("Não há páginas anteriores para voltar.");
    }
    paginaAtual();
}

// Função para exibir a página atual (peek)
function paginaAtual() {
    if (historico.length > 0) {
        console.log(`Página atual: ${historico[historico.length - 1]}\n`);
    } else {
        console.log("Nenhuma página aberta.\n");
    }
}

// Simulação da sessão

visitar("google.com");
visitar("youtube.com");
visitar("github.com");
visitar("wikipedia.org");

voltar();
voltar();