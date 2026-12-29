# Quiz Futebol — Rumo aos 32 Milhões

Aplicação web interativa de trivia sobre futebol inspirada no formato televisivo *"Quem Quer Ser Milionário"*, desenhada para correr **100% localmente e offline** (HTML5, CSS3 e JavaScript puro, sem `npm install` nem chamadas externas a CDNs).

## Funcionalidades

- **80 perguntas verificadas em Português Europeu (PT-PT)** organizadas em **4 categorias** (*Mundial & Euro*, *Liga dos Campeões*, *Futebol Português* e *Lendas & Clubes*) e **3 níveis de dificuldade** (*Fácil*, *Médio* e *Difícil*).
- **Dois Modos de Jogo:**
  - **Clássico (20 perguntas):** progressão real de dificuldade (7 fáceis → 7 médias → 6 difíceis), patamares de segurança reais (**1.000 €**, **32.000 €** e **1.000.000 €**), desistência estratégica com confirmação e temporizador opcional de 30 segundos por pergunta.
  - **Contra-Relógio (60 segundos):** ritmo rápido com bónus de **+3s** por acerto, séries multiplicadoras e penalização de **-5s** por erro.
- **Ajudas Clássicas de Estúdio:**
  - **50:50:** elimina duas respostas incorretas ainda visíveis.
  - **Ajuda do Público:** gráfico de barras animado com votação ponderada pela dificuldade da pergunta (respeitando opções já eliminadas).
  - **Telefonema a um Amigo:** simulação de chamada a um especialista com pista contextual específica para cada pergunta.
- **Curiosidade após cada resposta:** breve nota histórica/factual exibida no final de cada jogada.
- **Áudio sintetizado via Web Audio API:** efeitos sonoros de estúdio com controlo de silenciar persistido localmente — 100% offline.
- **Interface responsiva (Desktop & Mobile):** pirâmide lateral completa em desktop e barra compacta de prémio/patamar com pirâmide expansível em mobile.
- **Atalhos de teclado:** `A`–`D` ou `1`–`4` para responder, `Enter`/`Espaço` para avançar, `M` para silenciar e `Esc` para fechar janelas.
- **Quadro de Honra (Top 10):** ranking local separado por modo de jogo (*Clássico* e *Contra-Relógio*) guardado no `localStorage`.

## Correr Localmente

O projeto não precisa de `npm install` nem de ligação à internet. Podes correr de duas formas:

### Opção 1 — Com servidor local incluído (Node.js 18+)

```bash
git clone https://github.com/FabioAlex87/quizfutebol.git
cd quizfutebol
npm start
```

Depois abre o endereço indicado no terminal (`http://127.0.0.1:3000`). Para usar outra porta:

```bash
PORT=8080 npm start
```

### Opção 2 — Abrir diretamente no navegador (sem servidor)

Basta fazer duplo clique em `index.html` (protocolo `file://`). Todo o jogo, áudio, confetis e perguntas funcionam sem erros de CORS.

## Editar Perguntas Localmente

Se editares `data/questions.json`, sincroniza o módulo offline executando:

```bash
npm run sync-questions
```

## Executar Testes Automatizados

```bash
npm test
```

## Arquitetura do Projeto

```text
quizfutebol/
├── index.html               # Estrutura semântica e ecrãs (100% offline)
├── server.js                # Servidor HTTP local sem dependências (Node.js)
├── package.json             # Scripts locais (start, dev, test, sync-questions)
├── css/
│   └── styles.css           # Design system estilo estúdio de TV (fontes locais)
├── data/
│   └── questions.json       # Base de dados estruturada com as 80 perguntas
├── js/
│   ├── questions.js         # Módulo de perguntas (compatível com file:// e Node.js)
│   ├── game.js              # Motor de jogo puro e testável (QuizEngine)
│   ├── audio.js             # Sintetizador de efeitos sonoros (Web Audio API)
│   ├── confetti.js          # Efeitos de confetis em Canvas 2D
│   └── ui.js                # Controlador de interface, eventos e ranking
├── scripts/
│   └── sync-questions.js    # Sincroniza data/questions.json -> js/questions.js
└── tests/
    ├── game.test.js         # Testes do motor de jogo e integridade das perguntas
    └── server.test.js       # Testes do servidor local e isolamento offline
```

## Licença

Distribuído sob a licença MIT. Desenvolvido por **Fábio Alexandre Bastos Santos**.
