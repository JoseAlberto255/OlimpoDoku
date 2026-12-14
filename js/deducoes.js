
// Dedução lógica do OlimpoDoku: tenta chegar à solução só com regras, sem chutar
// Regras (todas valem para qualquer solução do jogo):
//  1. Um deus elimina a própria linha, coluna, região e as 8 casas ao redor
//  2. Se uma linha, coluna ou região tem só uma casa possível, ela é o deus
//  3. Se as casas possíveis de uma região estão todas numa mesma linha (ou coluna),
//     essa linha (ou coluna) só pode ter deus dentro daquela região
//  4. Se as casas possíveis de uma linha (ou coluna) estão todas numa mesma região,
//     essa região só pode ter deus naquela linha (ou coluna)
// As regras 1 e 2 são básicas. As 3 e 4 são avançadas.

// Estrutura fixa do tabuleiro (linhas, colunas e vizinhanças), guardada por tamanho
const estruturasPorTamanho = {};

function estruturaDoTabuleiro(tamanho) {
    if (!estruturasPorTamanho[tamanho]) {
        const total = tamanho * tamanho;
        const linhas = [];
        const colunas = [];
        const vizinhas = [];

        for (let k = 0; k < tamanho; k++) {
            linhas.push([]);
            colunas.push([]);
        }

        for (let i = 0; i < total; i++) {
            linhas[Math.floor(i / tamanho)].push(i);
            colunas[i % tamanho].push(i);
            vizinhas.push(vizinhasAoRedor(i, tamanho));
        }

        estruturasPorTamanho[tamanho] = { linhas: linhas, colunas: colunas, vizinhas: vizinhas };
    }

    return estruturasPorTamanho[tamanho];
}

// Casas vizinhas, incluindo diagonais
function vizinhasAoRedor(indice, tamanho) {
    const linha = Math.floor(indice / tamanho);
    const coluna = indice % tamanho;
    const vizinhas = [];

    for (let l = linha - 1; l <= linha + 1; l++) {
        for (let c = coluna - 1; c <= coluna + 1; c++) {
            const dentro = l >= 0 && c >= 0 && l < tamanho && c < tamanho;
            if (dentro && !(l === linha && c === coluna)) {
                vizinhas.push(l * tamanho + c);
            }
        }
    }

    return vizinhas;
}

// Retorna { resolvido, solucao, usouDeducaoAvancada, possiveisRestantes }, ou null se houver contradição
function deduzirSolucao(tamanho, regiao) {
    const total = tamanho * tamanho;
    const estrutura = estruturaDoTabuleiro(tamanho);
    const linhas = estrutura.linhas;
    const colunas = estrutura.colunas;
    const vizinhas = estrutura.vizinhas;

    const regioes = [];
    for (let k = 0; k < tamanho; k++) {
        regioes.push([]);
    }
    for (let i = 0; i < total; i++) {
        regioes[regiao[i]].push(i);
    }

    const grupos = linhas.concat(colunas, regioes);

    // 0 = possível, 1 = deus, -1 = descartada
    const estado = new Int8Array(total);

    function descartar(i) {
        if (estado[i] !== 0) {
            return false;
        }
        estado[i] = -1;
        return true;
    }

    function temDeus(grupo) {
        for (const i of grupo) {
            if (estado[i] === 1) {
                return true;
            }
        }
        return false;
    }

    // Chave comum às casas possíveis de um grupo, ou -1 se não houver ou se forem diferentes
    function chaveComum(grupo, chave) {
        let valor = -2;

        for (const i of grupo) {
            if (estado[i] !== 0) {
                continue;
            }
            const v = chave(i);
            if (valor === -2) {
                valor = v;
            } else if (v !== valor) {
                return -1;
            }
        }

        return valor >= 0 ? valor : -1;
    }

    // Regras 1 e 2. Retorna 1 se avançou, 0 se parou, -1 se há contradição
    function regrasBasicas() {
        let avancou = 0;

        for (let i = 0; i < total; i++) {
            if (estado[i] !== 1) {
                continue;
            }

            const relacionadas = [linhas[Math.floor(i / tamanho)], colunas[i % tamanho], regioes[regiao[i]], vizinhas[i]];

            for (const grupo of relacionadas) {
                for (const j of grupo) {
                    if (j === i) {
                        continue;
                    }
                    if (estado[j] === 1) {
                        return -1;
                    }
                    if (descartar(j)) {
                        avancou = 1;
                    }
                }
            }
        }

        for (const grupo of grupos) {
            let possiveis = 0;
            let ultima = -1;
            let tem = false;

            for (const j of grupo) {
                if (estado[j] === 1) {
                    tem = true;
                    break;
                }
                if (estado[j] === 0) {
                    possiveis++;
                    ultima = j;
                }
            }

            if (tem) {
                continue;
            }
            if (possiveis === 0) {
                return -1;
            }
            if (possiveis === 1) {
                estado[ultima] = 1;
                avancou = 1;
            }
        }

        return avancou;
    }

    // Regras 3 e 4. Retorna true se descartou alguma casa
    function regrasAvancadas() {
        let avancou = false;

        for (let k = 0; k < tamanho; k++) {
            // Regra 3: região k com possíveis só numa linha ou só numa coluna
            if (!temDeus(regioes[k])) {
                const linha = chaveComum(regioes[k], function (i) { return Math.floor(i / tamanho); });
                if (linha !== -1) {
                    for (const i of linhas[linha]) {
                        if (regiao[i] !== k && descartar(i)) {
                            avancou = true;
                        }
                    }
                }

                const coluna = chaveComum(regioes[k], function (i) { return i % tamanho; });
                if (coluna !== -1) {
                    for (const i of colunas[coluna]) {
                        if (regiao[i] !== k && descartar(i)) {
                            avancou = true;
                        }
                    }
                }
            }

            // Regra 4: linha k e coluna k com possíveis numa só região
            if (!temDeus(linhas[k])) {
                const reg = chaveComum(linhas[k], function (i) { return regiao[i]; });
                if (reg !== -1) {
                    for (const i of regioes[reg]) {
                        if (Math.floor(i / tamanho) !== k && descartar(i)) {
                            avancou = true;
                        }
                    }
                }
            }

            if (!temDeus(colunas[k])) {
                const reg = chaveComum(colunas[k], function (i) { return regiao[i]; });
                if (reg !== -1) {
                    for (const i of regioes[reg]) {
                        if (i % tamanho !== k && descartar(i)) {
                            avancou = true;
                        }
                    }
                }
            }
        }

        return avancou;
    }

    let usouDeducaoAvancada = false;

    while (true) {
        const basica = regrasBasicas();

        if (basica === -1) {
            return null;
        }
        if (basica === 1) {
            continue;
        }
        if (!regrasAvancadas()) {
            break;
        }
        usouDeducaoAvancada = true;
    }

    const deuses = [];
    let possiveisRestantes = 0;

    for (let i = 0; i < total; i++) {
        if (estado[i] === 1) {
            deuses.push(i);
        } else if (estado[i] === 0) {
            possiveisRestantes++;
        }
    }

    if (deuses.length !== tamanho) {
        return { resolvido: false, solucao: null, usouDeducaoAvancada: usouDeducaoAvancada, possiveisRestantes: possiveisRestantes };
    }

    return { resolvido: true, solucao: new Set(deuses), usouDeducaoAvancada: usouDeducaoAvancada, possiveisRestantes: 0 };
}
