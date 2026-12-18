<img width="795" height="590" alt="image" src="https://github.com/user-attachments/assets/48f8ad4e-80f5-420a-b317-4e4985133e47" /># OlimpoDoku

Jogo de lógica no navegador, com tema de mitologia grega. O jogador procura **deuses e semideuses** escondidos no tabuleiro, usando apenas dedução. Nenhuma fase exige chute.

> **Status:** Versão Alfa 

---

## Como jogar

Cada tabuleiro é dividido em regiões coloridas, cada uma ligada a um deus ou semideus. O objetivo é marcar **uma casa por região** seguindo estas regras:

1. Um deus elimina a própria linha, coluna, região e as 8 casas ao redor.
2. Se uma linha, coluna ou região tem só uma casa possível, ela é o deus.
3. Se as casas possíveis de uma região estão todas numa mesma linha (ou coluna),
   essa linha (ou coluna) só pode ter deus dentro daquela região.
4. Se as casas possíveis de uma linha (ou coluna) estão todas numa mesma região,
  essa região só pode ter deus naquela linha (ou coluna).
  
- As regras 1 e 2 são básicas. As 3 e 4 são avançadas.

### Controles

| Ação | Resultado |
|---|---|
| Clique esquerdo numa casa | Revela a casa: **bola verde** se for um deus, **X vermelho** se não for |
| Clique direito numa casa | Alterna um **X branco** (marcação manual, para anotar descartes) |
| Clique direito + arrastar | Aplica a mesma marcação nas casas por onde o mouse passa |

Ao achar todos os deuses, a fase é concluída e a próxima começa automaticamente, com um tamanho de tabuleiro diferente.

### Dificuldades

| Dificuldade | Tabuleiros | Tema | Regiões |
|---|---|---|---|
| **Normal** | 4x4 até 9x9 | Olimpo (mármore, nuvens e ouro) | Semideuses (Percy, Annabeth, Talia, Luke, Clarisse, Nico, Leo, Piper, Will) |
| **Difícil** | 10x10 até 15x15 | Submundo (obsidiana, brasas e lava) | Deuses (Zeus, Hades, Poseidon, Atena, Ares, Afrodite, Apolo, Ártemis, Deméter, Hermes, Hera, Dionísio, Perséfone, Hefesto, Nix) |

O tamanho é sorteado a cada fase, sempre diferente do anterior.

---

## Tecnologias

- HTML5
- CSS
- JavaScript
 
---

## Estrutura do projeto

```
OlimpoDoku/
├── index.html                  # Redireciona para a seleção de dificuldade
├── html/
│   ├── selecaoDificuldade.html # Tela de escolha da dificuldade
│   └── main.html               # Tela do jogo
├── css/
│   └── style.css               # Estilos, variáveis e temas (Olimpo / Submundo)
├── js/
│   ├── dificuldades.js         # Configuração das dificuldades 
│   ├── selecao.js              # Lógica da tela de seleção
│   ├── jogo.js                 # Controle das fases em sequência
│   ├── gerador.js              # Geração de deuses e regiões
│   ├── deducoes.js             # Solver lógico (garante solução única sem chute)
│   ├── tabuleiro.js            # Montagem do tabuleiro e interação (cliques/arraste)
│   └── telas.js                # Painéis laterais (Como Jogar, Estatísticas, Configurações)
└── imagens/
    ├── fundo-olimpo.jpg
    └── fundo-submundo.jpg
```

### Separação de responsabilidades

- **Visual:** arquivos HTML e `style.css`
- **Lógica de geração:** `gerador.js` e `deducoes.js`
- **Controle e interação:** `jogo.js`, `tabuleiro.js`, `selecao.js`, `telas.js`
- **Configuração:** `dificuldades.js`

---

## Como executar

**Opção 1: direto no navegador**

1. Clone o repositório:
   ```bash
   git clone (https://github.com/JoseAlberto255/OlimpoDoku.git)
   ```
2. Abra o arquivo `index.html` no navegador.

**Opção 2: servidor local (recomendado)**

```bash
cd OlimpoDoku
npx serve
```

Ou use a extensão **Live Server** do VS Code com clique direito em `index.html` e *Open with Live Server*.

---

## Telas implementadas nesta versão

1. **Seleção de dificuldade** (`selecaoDificuldade.html`): dois cartões (Normal e Difícil), cada um já com o tema visual da própria dificuldade.
2. **Tela do jogo** (`main.html`): tabuleiro gerado dinamicamente, com regiões coloridas, marcação de acertos e erros e transição automática entre fases.
3. **Painéis laterais:** *Como Jogar*, *Estatísticas* e *Configurações*, abertos pelo cabeçalho e fechados com clique fora.

Navegação: `index.html` → seleção de dificuldade → jogo (`main.html?dificuldade=normal|dificil`). O link **Dificuldade** no cabeçalho volta para a seleção.

---

## Destaque técnico: geração de fases sem chute

Toda fase é validada por um solver lógico (`deducoes.js`) antes de ser entregue ao jogador:

1. O gerador sorteia as posições dos deuses (backtracking, sem repetir coluna e sem encostar).
2. As regiões crescem a partir de cada deus e são ajustadas aos poucos, movendo casas de fronteira.
3. Cada ajuste é pontuado pelo solver. A fase só é aceita se for **resolvível apenas por dedução** e exigir **pelo menos uma dedução avançada**, evitando fases óbvias demais.

Regras usadas pelo solver:

- **Básicas:** um deus elimina sua linha, coluna, região e as 8 casas ao redor. Se um grupo tem só uma casa possível, ela é o deus.
- **Avançadas:** se as casas possíveis de uma região estão todas numa mesma linha (ou coluna), essa linha (ou coluna) só pode ter deus dentro daquela região, e vice-versa.

---

## Estado atual da alfa

**Implementado**

- Duas dificuldades com temas visuais distintos
- Gerador de fases com solução única resolvível por lógica
- Interação completa: acerto, erro, marcação manual e arraste
- Progressão automática entre fases
- Navegação entre telas

---

## Equipe

- Luiz Carlos 
- Felipe Faustino 
- Jose Alberto 
- Artur Gabriel 
- Daniel Aires 
- Anderson Carvalho

Projeto desenvolvido para a disciplina *Tecnologias de Desenvolvimento de Interface Gráfica*, *UEPB*.
