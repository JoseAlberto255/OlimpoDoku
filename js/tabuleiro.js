// Estados de cada casa (atributo data-estado):
//   "vazia"  -> ainda não jogada
//   "acerto" -> bola verde(trocar para icone do deus depois): clique com botão esquerdo numa casa que é deus
//   "erro"   -> X vermelho: clique com botão esquerdo numa casa que não é deus
//   "x"      -> X branco: marcação manual com o botão direito

// Estado que o botão direito está aplicando durante um arraste
let estadoDoArraste = null;

// Fase em andamento: casas que são deuses, quantas já foram achadas e se a fase acabou
let faseAtual = null;


// Monta as casas do tabuleiro a partir do modelo gerado em gerador.js
// Pode ser chamada de novo para trocar de fase: o conteúdo anterior é removido
function criarTabuleiro(elemento, modelo) {
    elemento.innerHTML = "";
    elemento.style.setProperty("--tamanho", modelo.tamanho);

    const fragmento = document.createDocumentFragment();
    const total = modelo.tamanho * modelo.tamanho;

    for (let i = 0; i < total; i++) {
        const casa = document.createElement("button");

        casa.type = "button";
        casa.className = "celula " + modelo.classes[i];
        casa.dataset.indice = i;
        casa.dataset.estado = "vazia";

        fragmento.appendChild(casa);
    }

    elemento.appendChild(fragmento);

    faseAtual = {
        solucao: modelo.solucao,
        acertos: 0,
        concluida: false
    };
}


// Só casas ainda não jogadas (vazias ou com X branco) recebem marcação com o botão direito
function permiteMarcacao(casa) {
    return casa.dataset.estado === "vazia" || casa.dataset.estado === "x";
}


// Liga a interação do tabuleiro. Chamada uma vez só: vale para todas as fases.
// Quando o jogador acha a última casa certa, o tabuleiro dispara o evento "fasecompleta"
function ativarInteracao(tabuleiro) {

    // sem menu de contexto em cima do tabuleiro, para o botão direito marcar X
    tabuleiro.addEventListener("contextmenu", function (evento) {
        evento.preventDefault();
    });

    // Botão esquerdo: só clique, sem arraste.
    // Se o mouse sair da casa antes de soltar, o navegador não dispara "click" e nada acontece.
    tabuleiro.addEventListener("click", function (evento) {
        const casa = evento.target.closest(".celula");

        if (!casa || !faseAtual || faseAtual.concluida || casa.dataset.estado !== "vazia") {
            return;
        }

        if (!faseAtual.solucao.has(Number(casa.dataset.indice))) {
            casa.dataset.estado = "erro";
            return;
        }

        casa.dataset.estado = "acerto";
        faseAtual.acertos++;

        if (faseAtual.acertos === faseAtual.solucao.size) {
            faseAtual.concluida = true;
            tabuleiro.dispatchEvent(new Event("fasecompleta"));
        }
    });

    // Botão direito: clique alterna o X branco.
    // Segurando o botão e arrastando, a mesma marcação é aplicada nas casas por onde passa.
    tabuleiro.addEventListener("pointerdown", function (evento) {
        if (evento.button !== 2 || !faseAtual || faseAtual.concluida) {
            return;
        }

        const casa = evento.target.closest(".celula");

        if (!casa || !permiteMarcacao(casa)) {
            return;
        }

        evento.preventDefault();

        estadoDoArraste = casa.dataset.estado === "x" ? "vazia" : "x";
        casa.dataset.estado = estadoDoArraste;
    });

    tabuleiro.addEventListener("pointermove", function (evento) {
        if (estadoDoArraste === null) {
            return;
        }

        // botão direito já solto: encerra o arraste
        if (evento.buttons !== 2) {
            estadoDoArraste = null;
            return;
        }

        const abaixo = document.elementFromPoint(evento.clientX, evento.clientY);
        const casa = abaixo ? abaixo.closest(".celula") : null;

        if (casa && tabuleiro.contains(casa) && permiteMarcacao(casa)) {
            casa.dataset.estado = estadoDoArraste;
        }
    });

    function encerrarArraste() {
        estadoDoArraste = null;
    }

    window.addEventListener("pointerup", encerrarArraste);
    window.addEventListener("pointercancel", encerrarArraste);
}
