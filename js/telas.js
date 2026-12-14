// Abre um painel lateral pelo nome (comoJogar, estatisticas, configuracoes)
// e fecha os demais
function abrirTela(nome) {
    document.querySelectorAll(".telaLateral").forEach(function (painel) {
        painel.classList.remove("aberta");
    });

    const alvo = document.querySelector('.telaLateral[data-painel="' + nome + '"]');

    if (alvo) {
        alvo.classList.add("aberta");
    }
}


// Liga os links do cabeçalho que abrem os painéis (atributo data-tela)
document.querySelectorAll("[data-tela]").forEach(function (link) {
    link.addEventListener("click", function (evento) {
        evento.preventDefault();
        abrirTela(link.dataset.tela);
    });
});


// Fecha o painel aberto quando há clique fora dele
// Cliques nos menus (nav) são ignorados para não fechar logo após abrir
document.addEventListener("click", function (evento) {
    const aberta = document.querySelector(".telaLateral.aberta");

    if (!aberta) {
        return;
    }

    if (aberta.contains(evento.target) || evento.target.closest("nav")) {
        return;
    }

    aberta.classList.remove("aberta");
});
