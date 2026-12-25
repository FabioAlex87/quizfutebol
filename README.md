# Quiz Futebol — Rumo aos 32 Milhões

Aplicação web interativa de trivia sobre futebol inspirada no formato televisivo *"Quem Quer Ser Milionário"*, desenvolvida em HTML5, CSS3 e JavaScript puro (sem frameworks nem dependências externas obrigatórias).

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
- **Áudio sintetizado via Web Audio API:** efeitos sonoros de estúdio (suspense, acerto, patamar de segurança, erro, ajudas e vitória) com controlo de silenciar persistido localmente — sem dependência de ficheiros MP3 externos.
- **Interface responsiva (Desktop & Mobile):** pirâmide lateral completa em desktop e barra compacta de prémio/patamar com pirâmide expansível em mobile.
- **Atalhos de teclado:** `A`–`D` ou `1`–`4` para responder, `Enter`/`Espaço` para avançar, `M` para silenciar e `Esc` para fechar janelas.
- **Quadro de Honra (Top 10):** ranking local separado por modo de jogo (*Clássico* e *Contra-Relógio*).

## Arquitetura do Projeto

```text
quizfutebol/
├── index.html          # Estrutura semântica e ecrãs (Lobby, Jogo, Resultado, Modais)
├── css/
│   └── styles.css      # Design system estilo estúdio de TV (responsivo)
├── data/
│   └── questions.json  # Base de dados estruturada com as 80 perguntas
├── js/
│   ├── questions.js    # Módulo de perguntas (compatível com file:// e Node.js)
│   ├── game.js         # Motor de jogo puro e testável (QuizEngine)
│   ├── audio.js        # Sintetizador de efeitos sonoros (Web Audio API)
│   ├── confetti.js     # Efeitos de confetis em Canvas 2D
│   └── ui.js           # Controlador de interface, eventos e ranking
└── tests/
    └── game.test.js    # Suite de testes automatizados (Node.js)
```

## Executar Localmente

Basta clonar o repositório e abrir o ficheiro `index.html` diretamente no navegador (ou servir com qualquer servidor HTTP local):

```bash
git clone https://github.com/FabioAlex87/quizfutebol.git
cd quizfutebol
# Opcional: servir localmente
python3 -m http.server 8080
```

## Executar Testes Automatizados

Requer Node.js 18+:

```bash
node --test tests/game.test.js
```

## Licença

Distribuído sob a licença MIT. Desenvolvido por **Fábio Alexandre Bastos Santos**.
