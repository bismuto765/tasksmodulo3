// Array de objetos representando músicas
const musicas = [
    {
        titulo: "Blinding Lights",
        artista: "The Weeknd",
        duracao: 200
    },
    {
        titulo: "Shape of You",
        artista: "Ed Sheeran",
        duracao: 233
    },
    {
        titulo: "Believer",
        artista: "Imagine Dragons",
        duracao: 204
    }
];

console.log("=== Lista de Músicas ===");

// Exibe cada música usando for...of
for (const musica of musicas) {
    const minutos = Math.floor(musica.duracao / 60);
    const segundos = musica.duracao % 60;

    console.log(
        `${musica.artista} — ${musica.titulo} (${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")})`
    );
}

// Soma a duração total usando forEach
let duracaoTotal = 0;

musicas.forEach(musica => {
    duracaoTotal += musica.duracao;
});

// Converte a duração total para mm:ss
const minutosTotais = Math.floor(duracaoTotal / 60);
const segundosTotais = duracaoTotal % 60;

console.log("\n=== Duração Total ===");
console.log(
    `${String(minutosTotais).padStart(2, "0")}:${String(segundosTotais).padStart(2, "0")}`
);