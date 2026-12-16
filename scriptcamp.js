
const TOKEN = "675e9bd9d3971f9f075587fb919f6d9c"; //
const API = "https://" + "v3.football.api-sports.io";
const TEMPORADA = 2024;



const campeonatos = [
    { id: 39, nome: "Premier League", pais: "Inglaterra" },
    { id: 140, nome: "La Liga", pais: "Espanha" },
    { id: 78, nome: "Bundesliga", pais: "Alemanha" },
    { id: 135, nome: "Serie A", pais: "Itália" },
    { id: 61, nome: "Ligue 1", pais: "França" },
    { id: 71, nome: "Brasileirão", pais: "Brasil" }
];




const listaCampeonatos = document.querySelector("#listaCampeonatos");
const nomeCampeonato = document.querySelector("#nomeCampeonato");
const descricaoCampeonato = document.querySelector("#descricaoCampeonato");
const escudoCampeonato = document.querySelector("#escudoCampeonato");
const tabelaClassificacao = document.querySelector("#tabelaClassificacao");
const proximosJogos = document.querySelector("#proximosJogos");
const atualizacaoTabela = document.querySelector("#atualizacaoTabela");



async function buscarAPI(endpoint) {
    const resposta = await fetch(`${API}${endpoint}`, {
        headers: {
            "x-apisports-key": TOKEN
        }
    });

    const dados = await resposta.json();

    if (!resposta.ok || (dados.errors && Object.keys(dados.errors).length > 0)) {
        throw new Error(
            JSON.stringify(dados.errors || dados.message || resposta.status)
        );
    }

    return dados.response;
}



function criarMenu() {
    listaCampeonatos.innerHTML = "";

    campeonatos.forEach(campeonato => {
        const botao = document.createElement("button");
        botao.className = "camp-btn";
        botao.textContent = campeonato.nome;

        botao.addEventListener("click", () => {
            document.querySelectorAll(".camp-btn").forEach(item => {
                item.classList.remove("ativo");
            });

            botao.classList.add("ativo");
            carregarCampeonato(campeonato);
        });

        listaCampeonatos.appendChild(botao);
    });
}



async function carregarCampeonato(campeonato) {
    nomeCampeonato.textContent = campeonato.nome;
    descricaoCampeonato.textContent = "Carregando informações...";
    if (atualizacaoTabela) atualizacaoTabela.textContent = `Temporada ${TEMPORADA}`;

    escudoCampeonato.hidden = true;

    tabelaClassificacao.innerHTML = `
        <tr>
            <td colspan="7" class="camp-loading">
                Carregando classificação...
            </td>
        </tr>
    `;

    proximosJogos.innerHTML = `
        <p class="camp-loading">Carregando partidas...</p>
    `;

    try {
       
        const [dadosTabela, dadosJogos] = await Promise.all([
            buscarAPI(`/standings?league=${campeonato.id}&season=${TEMPORADA}`),
            buscarAPI(`/fixtures?league=${campeonato.id}&season=${TEMPORADA}`)
        ]);

        descricaoCampeonato.textContent = `${campeonato.pais} • Temporada ${TEMPORADA}`;

        const informacoesLiga = dadosTabela[0]?.league;

        if (informacoesLiga?.logo) {
            escudoCampeonato.src = informacoesLiga.logo;
            escudoCampeonato.alt = campeonato.nome;
            escudoCampeonato.hidden = false;
        }

        mostrarClassificacao(dadosTabela);

       
        const ultimosJogos = dadosJogos
            .filter(j => j.fixture.status.short === "FT")
            .slice(-8)
            .reverse();

        mostrarJogos(ultimosJogos);

    } catch (erro) {
        console.error("Erro na API:", erro);

        
        descricaoCampeonato.textContent = `Erro: ${erro.message}`;

        tabelaClassificacao.innerHTML = `
            <tr>
                <td colspan="7" class="camp-loading">
                    Erro ao carregar classificação.
                </td>
            </tr>
        `;

        proximosJogos.innerHTML = `
            <p class="camp-loading">
                Erro ao carregar jogos.
            </p>
        `;
    }
}



function mostrarClassificacao(dados) {
    const classificacao = dados[0]?.league?.standings?.[0];

    if (!classificacao || classificacao.length === 0) {
        tabelaClassificacao.innerHTML = `
            <tr>
                <td colspan="7" class="camp-loading">
                    Classificação indisponível.
                </td>
            </tr>
        `;
        return;
    }

    tabelaClassificacao.innerHTML = "";

    classificacao.forEach(time => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${time.rank}</td>
            <td>
                <div class="camp-time">
                    <img src="${time.team.logo}" alt="${time.team.name}">
                    <span>${time.team.name}</span>
                </div>
            </td>
            <td class="camp-pontos">${time.points}</td>
            <td>${time.all.played}</td>
            <td>${time.all.win}</td>
            <td>${time.all.draw}</td>
            <td>${time.all.lose}</td>
        `;

        tabelaClassificacao.appendChild(linha);
    });
}




function mostrarJogos(dados) {
    proximosJogos.innerHTML = "";

    if (!dados || dados.length === 0) {
        proximosJogos.innerHTML = `
            <p class="camp-loading">
                Nenhum jogo encontrado.
            </p>
        `;
        return;
    }

    dados.forEach(jogo => {
        const data = new Date(jogo.fixture.date);

        const dataFormatada = data.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short"
        });

        const horario = data.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "America/Sao_Paulo"
        });

        const placar = jogo.fixture.status.short === "FT"
            ? `${jogo.goals.home} x ${jogo.goals.away}`
            : "VS";

        const card = document.createElement("div");
        card.className = "camp-jogo";

        card.innerHTML = `
            <div class="camp-data">
                <strong>${dataFormatada}</strong>
                <span>${horario}</span>
            </div>

            <div class="camp-equipes">
                <div class="camp-equipe">
                    <img src="${jogo.teams.home.logo}" alt="${jogo.teams.home.name}">
                    <span>${jogo.teams.home.name}</span>
                </div>

                <span class="camp-vs">${placar}</span>

                <div class="camp-equipe">
                    <img src="${jogo.teams.away.logo}" alt="${jogo.teams.away.name}">
                    <span>${jogo.teams.away.name}</span>
                </div>
            </div>

            <span class="camp-status">
                ${jogo.fixture.status.short === "FT" ? "ENCERRADO" : jogo.fixture.status.long}
            </span>
        `;

        proximosJogos.appendChild(card);
    });
}





criarMenu();
document.querySelector(".camp-btn")?.click();
