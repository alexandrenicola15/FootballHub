const url = "https://api.football-data.org/v4/competitions/2003/matches?status=FINISHED";

fetch(url, {
    headers: {
        "X-Auth-Token": "	735ba1d256ac4c8382be7c52efd95be",
        "X-Unfold-Goals": "true"
    }
})
.then(resposta => resposta.json())
.then(dados => {
    console.log(dados.matches);
});