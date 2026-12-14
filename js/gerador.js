
// - existe um deus por linha, por coluna e por região colorida
// - dois deuses nunca se encostam, nem na diagonal
// - a fase é resolvível só com lógica (ver deducoes.js): o jogador acha todos
//   os deuses sem precisar chutar, e a solução é sempre única

// Tamanho mínimo de uma região
const REGIAO_MINIMA = 2;

// Tamanho máximo de uma região, em relação ao lado do tabuleiro (evita região gigante)
const FATOR_REGIAO_MAXIMA = 2.5;

// Quantos ajustes tentar antes de recomeçar com deuses novos
const PASSOS_POR_TENTATIVA = 6000;


// Embaralha uma cópia da lista (Fisher-Yates)
function embaralhar(lista) {
    const copia = lista.slice();

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}


// Sorteia a coluna do deus de cada linha: sem repetir coluna e sem encostar
// Usa backtracking: se uma escolha travar, volta e tenta outra coluna
function gerarDeuses(tamanho) {
    const colunas = new Array(tamanho);
    const usadas = new Array(tamanho).fill(false);

    function posicionar(linha) {
        if (linha === tamanho) {
            return true;
        }

        for (const coluna of embaralhar([...Array(tamanho).keys()])) {
            if (usadas[coluna]) {
                continue;
            }

            // o deus da linha anterior não pode estar na mesma coluna nem na vizinha
            if (linha > 0 && Math.abs(colunas[linha - 1] - coluna) <= 1) {
                continue;
            }

            usadas[coluna] = true;
            colunas[linha] = coluna;

            if (posicionar(linha + 1)) {
                return true;
            }

            usadas[coluna] = false;
        }

        return false;
    }

    posicionar(0);
    return colunas;
}


// Vizinhas de uma casa na mesma linha ou coluna (sem diagonais)
function vizinhasDiretas(indice, tamanho) {
    const linha = Math.floor(indice / tamanho);
    const coluna = indice % tamanho;
    const vizinhas = [];

    if (linha > 0) vizinhas.push(indice - tamanho);
    if (linha < tamanho - 1) vizinhas.push(indice + tamanho);
    if (coluna > 0) vizinhas.push(indice - 1);
    if (coluna < tamanho - 1) vizinhas.push(indice + 1);

    return vizinhas;
}


// Divide o tabuleiro em regiões, uma por deus. Cada região cresce a partir do deus dela.
// Em cada passo, só as regiões menores (ou quase) crescem, para não sobrar região gigante.
// Retorna, para cada casa, o número da região (que é a linha do deus)
function gerarRegioes(tamanho, deuses) {
    const total = tamanho * tamanho;
    const regiao = new Array(total).fill(-1);
    const tamanhos = new Array(tamanho).fill(0);

    deuses.forEach(function (coluna, linha) {
        regiao[linha * tamanho + coluna] = linha;
        tamanhos[linha] = 1;
    });

    let restantes = total - tamanho;

    while (restantes > 0) {
        // casas livres que encostam numa região, junto com o número dessa região
        const fronteira = [];

        for (let i = 0; i < total; i++) {
            if (regiao[i] !== -1) {
                continue;
            }

            for (const vizinha of vizinhasDiretas(i, tamanho)) {
                if (regiao[vizinha] !== -1) {
                    fronteira.push({ indice: i, regiao: regiao[vizinha] });
                    break;
                }
            }
        }

        let menor = Infinity;

        for (const casa of fronteira) {
            menor = Math.min(menor, tamanhos[casa.regiao]);
        }

        const candidatas = fronteira.filter(function (casa) {
            return tamanhos[casa.regiao] <= menor + 1;
        });

        const escolhida = candidatas[Math.floor(Math.random() * candidatas.length)];

        regiao[escolhida.indice] = escolhida.regiao;
        tamanhos[escolhida.regiao]++;
        restantes--;
    }

    return regiao;
}


// A região continua formando um bloco só se a casa for removida?
function continuaConectada(tamanho, regiao, numeroRegiao, removida) {
    const membros = [];

    for (let i = 0; i < regiao.length; i++) {
        if (regiao[i] === numeroRegiao && i !== removida) {
            membros.push(i);
        }
    }

    if (membros.length === 0) {
        return false;
    }

    const visitadas = new Set([membros[0]]);
    const pilha = [membros[0]];

    while (pilha.length > 0) {
        const atual = pilha.pop();

        for (const vizinha of vizinhasDiretas(atual, tamanho)) {
            if (vizinha !== removida && regiao[vizinha] === numeroRegiao && !visitadas.has(vizinha)) {
                visitadas.add(vizinha);
                pilha.push(vizinha);
            }
        }
    }

    return visitadas.size === membros.length;
}


// Passa uma casa de fronteira para a região vizinha, sem mexer nos deuses.
// Retorna a nova divisão de regiões, ou null se não achou um movimento válido
function moverCasaDeFronteira(tamanho, regiao, ehDeus, tamanhoMaximo) {
    const total = tamanho * tamanho;
    const tamanhos = new Array(tamanho).fill(0);

    regiao.forEach(function (numeroRegiao) {
        tamanhos[numeroRegiao]++;
    });

    for (let tentativa = 0; tentativa < 20; tentativa++) {
        const i = Math.floor(Math.random() * total);

        if (ehDeus[i]) {
            continue;
        }

        const outras = vizinhasDiretas(i, tamanho).filter(function (v) {
            return regiao[v] !== regiao[i];
        });

        if (outras.length === 0) {
            continue;
        }

        const destino = regiao[outras[Math.floor(Math.random() * outras.length)]];

        if (tamanhos[regiao[i]] - 1 < REGIAO_MINIMA || tamanhos[destino] + 1 > tamanhoMaximo) {
            continue;
        }

        if (!continuaConectada(tamanho, regiao, regiao[i], i)) {
            continue;
        }

        const nova = regiao.slice();
        nova[i] = destino;
        return nova;
    }

    return null;
}


// Quanto menor, melhor. Zero quer dizer: resolvível e com pelo menos uma dedução avançada
function pontuar(tamanho, regiao) {
    const resultado = deduzirSolucao(tamanho, regiao);

    if (resultado === null) {
        return Infinity;
    }
    if (!resultado.resolvido) {
        return resultado.possiveisRestantes;
    }

    // resolvível só com regras básicas: óbvio demais, então ainda não serve
    return resultado.usouDeducaoAvancada ? 0 : 0.5;
}


// Gera deuses e regiões até a fase ser resolvível só com lógica.
// Os deuses nunca mudam, então continuam sendo uma solução válida. Só as regiões são
// ajustadas aos poucos, trocando casas de fronteira. Se um ajuste travar, recomeça
// com deuses novos. Retorna { regiao, solucao }, onde solucao é o conjunto dos deuses
function gerarFase(tamanho) {
    const tamanhoMaximo = Math.ceil(FATOR_REGIAO_MAXIMA * tamanho);

    while (true) {
        const deuses = gerarDeuses(tamanho);
        const ehDeus = new Array(tamanho * tamanho).fill(false);

        deuses.forEach(function (coluna, linha) {
            ehDeus[linha * tamanho + coluna] = true;
        });

        let regiao = gerarRegioes(tamanho, deuses);
        let pontos = pontuar(tamanho, regiao);

        for (let passo = 0; passo < PASSOS_POR_TENTATIVA && pontos > 0; passo++) {
            const candidata = moverCasaDeFronteira(tamanho, regiao, ehDeus, tamanhoMaximo);

            if (candidata === null) {
                continue;
            }

            const novosPontos = pontuar(tamanho, candidata);

            if (novosPontos <= pontos) {
                regiao = candidata;
                pontos = novosPontos;
            }
        }

        if (pontos === 0) {
            return { regiao: regiao, solucao: deduzirSolucao(tamanho, regiao).solucao };
        }
    }
}


// Monta o modelo usado por tabuleiro.js:
// - tamanho: lado do tabuleiro
// - classes: classe de cor (territorio-*) de cada casa
// - solucao: conjunto com o índice das casas que são deuses
function gerarTabuleiro(tamanho, territorios) {
    const fase = gerarFase(tamanho);

    // cada região recebe um deus/semideus diferente, sorteado
    const nomes = embaralhar(territorios).slice(0, tamanho);

    return {
        tamanho: tamanho,
        classes: fase.regiao.map(function (regiao) {
            return "territorio-" + nomes[regiao];
        }),
        solucao: fase.solucao
    };
}
