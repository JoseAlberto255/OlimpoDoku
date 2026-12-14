// Página de seleção: aplica o tema de cada cartão e liga o botão "Jogar"
document.querySelectorAll(".cartao-dificuldade").forEach(function (cartao) {
    const chave = cartao.dataset.dificuldade;
    const config = DIFICULDADES[chave];

    // o cartão herda o tema da própria dificuldade (cores e botões)
    cartao.classList.add(config.tema);

    cartao.querySelector(".botao-dificuldade").addEventListener("click", function () {
        iniciarJogo(chave);
    });
});
