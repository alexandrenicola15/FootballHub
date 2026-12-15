// CAMPO DE PESQUISA
const campoPesquisa = document.querySelector("#pesquisarJogador");

// BOTÕES DE FILTRO
const botoesFiltro = document.querySelectorAll(
    ".filtros-jogadores button"
);

// CARDS DOS JOGADORES
const jogadores = document.querySelectorAll(".jogador-card");

// MENSAGEM QUANDO NÃO ENCONTRAR JOGADORES
const mensagemVazia = document.querySelector("#mensagemVazia");

// FILTRO SELECIONADO
let filtroAtual = "todos";


// FUNÇÃO PARA REMOVER ACENTOS DA PESQUISA
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


// FUNÇÃO PRINCIPAL
function filtrarJogadores() {

    const pesquisa = normalizarTexto(campoPesquisa.value.trim());

    let encontrados = 0;

    jogadores.forEach(jogador => {

        // Informações do jogador
        const informacoes = normalizarTexto(jogador.innerText);

        // Posição do jogador
        const posicao = jogador.dataset.posicao;

        // Verifica se corresponde ao filtro
        const correspondePosicao =
            filtroAtual === "todos" || posicao === filtroAtual;

        // Verifica se corresponde à pesquisa
        const correspondePesquisa =
            informacoes.includes(pesquisa);

        // Decide se o jogador aparece
        const mostrar =
            correspondePosicao && correspondePesquisa;

        // Mostra ou esconde a coluna inteira do Bootstrap
        jogador.parentElement.hidden = !mostrar;

        if (mostrar) {
            encontrados++;
        }

    });

    // Mostra mensagem se não encontrar ninguém
    mensagemVazia.hidden = encontrados > 0;

}


// EVENTO DA PESQUISA
campoPesquisa.addEventListener("input", filtrarJogadores);


// EVENTOS DOS BOTÕES
botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function() {

        // Guarda a posição selecionada
        filtroAtual = this.dataset.filtro;

        // Remove a classe ativa de todos
        botoesFiltro.forEach(item => {
            item.classList.remove("ativo");
        });

        // Ativa somente o botão clicado
        this.classList.add("ativo");

        // Atualiza os jogadores
        filtrarJogadores();

    });

});