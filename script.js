
const campoPesquisa = document.querySelector("#pesquisarJogador");

const botoesFiltro = document.querySelectorAll(
    ".filtros-jogadores button"
);


const jogadores = document.querySelectorAll(".jogador-card");


const mensagemVazia = document.querySelector("#mensagemVazia");


let filtroAtual = "todos";



function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}



function filtrarJogadores() {

    const pesquisa = normalizarTexto(campoPesquisa.value.trim());

    let encontrados = 0;

    jogadores.forEach(jogador => {

        
        const informacoes = normalizarTexto(jogador.innerText);

       
        const posicao = jogador.dataset.posicao;

       
        const correspondePosicao =
            filtroAtual === "todos" || posicao === filtroAtual;

       
        const correspondePesquisa =
            informacoes.includes(pesquisa);

       
        const mostrar =
            correspondePosicao && correspondePesquisa;

     
        jogador.parentElement.hidden = !mostrar;

        if (mostrar) {
            encontrados++;
        }

    });

   
    mensagemVazia.hidden = encontrados > 0;

}



campoPesquisa.addEventListener("input", filtrarJogadores);


botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function() {

      
        filtroAtual = this.dataset.filtro;

      
        botoesFiltro.forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");

       
        filtrarJogadores();

    });

});









