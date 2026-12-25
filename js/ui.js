(function () {
  const { CATEGORIES, QUESTIONS } = window.QuizData;
  const {
    PRIZE_LADDER,
    SAFETY_MILESTONES,
    CLASSIC_QUESTION_SECONDS,
    TIME_ATTACK_INITIAL_SECONDS,
    QuizEngine
  } = window.QuizEngineModule;

  const AudioFX = window.QuizAudio;
  const Confetti = window.QuizConfetti;

  const LEADERBOARD_KEY = "quizFutebolLeaderboardV2";
  const LETTERS = ["A", "B", "C", "D"];
  const DIFF_LABELS = {
    facil: "Fácil",
    medio: "Médio",
    dificil: "Difícil"
  };

  let engine = null;
  let selectedMode = "classic";
  let selectedCategory = "todas";
  let classicTimed = true;
  let timerId = null;
  let autoAdvanceId = null;
  let suspenseId = null;
  let isLocking = false;
  let timerPausedByModal = false;
  let lastSavedId = null;
  let activeModal = null;

  // Referências DOM
  const els = {
    lobbyScreen: document.getElementById("lobby-screen"),
    gameScreen: document.getElementById("game-screen"),
    resultScreen: document.getElementById("result-screen"),

    brandHomeBtn: document.getElementById("brand-home-btn"),
    btnMute: document.getElementById("btn-mute"),
    muteIconOn: document.getElementById("mute-icon-on"),
    muteIconOff: document.getElementById("mute-icon-off"),
    muteLabel: document.getElementById("mute-label"),
    btnOpenRankingTop: document.getElementById("btn-open-ranking-top"),

    modeClassicBtn: document.getElementById("mode-classic"),
    modeTimeAttackBtn: document.getElementById("mode-timeattack"),
    categoryStrip: document.getElementById("category-strip"),
    timerToggleRow: document.getElementById("timer-toggle-row"),
    timerToggleInput: document.getElementById("timer-toggle-input"),
    btnStartGame: document.getElementById("btn-start-game"),
    btnLobbyRanking: document.getElementById("btn-lobby-ranking"),

    mobileHud: document.getElementById("mobile-hud"),
    mobilePrizeLabel: document.getElementById("mobile-prize-label"),
    mobilePrizeValue: document.getElementById("mobile-prize-value"),
    mobileSafeLabel: document.getElementById("mobile-safe-label"),
    mobileSafeValue: document.getElementById("mobile-safe-value"),
    btnMobilePyramid: document.getElementById("btn-mobile-pyramid"),

    questionCounterTag: document.getElementById("question-counter-tag"),
    categoryTag: document.getElementById("category-tag"),
    difficultyTag: document.getElementById("difficulty-tag"),
    timerBox: document.getElementById("timer-box"),
    timerValue: document.getElementById("timer-value"),
    timerBarTrack: document.getElementById("timer-bar-track"),
    timerBarFill: document.getElementById("timer-bar-fill"),

    questionText: document.getElementById("question-text"),
    optionsGrid: document.getElementById("options-grid"),

    feedbackBanner: document.getElementById("feedback-banner"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackDelta: document.getElementById("feedback-delta"),
    feedbackFact: document.getElementById("feedback-fact"),

    lifelinesBar: document.getElementById("lifelines-bar"),
    btnFifty: document.getElementById("btn-fifty"),
    btnAudience: document.getElementById("btn-audience"),
    btnPhone: document.getElementById("btn-phone"),
    btnWalkAway: document.getElementById("btn-walkaway"),
    btnNext: document.getElementById("btn-next"),

    sidePanelClassic: document.getElementById("side-panel-classic"),
    sidePanelTimeAttack: document.getElementById("side-panel-timeattack"),
    sideSafePill: document.getElementById("side-safe-pill"),
    pyramidList: document.getElementById("pyramid-list"),

    taPoints: document.getElementById("ta-points"),
    taCorrect: document.getElementById("ta-correct"),
    taStreak: document.getElementById("ta-streak"),
    taBestStreak: document.getElementById("ta-best-streak"),

    resultStatus: document.getElementById("result-status"),
    resultTitle: document.getElementById("result-title"),
    resultPrize: document.getElementById("result-prize"),
    resultSummary: document.getElementById("result-summary"),
    saveScoreForm: document.getElementById("save-score-form"),
    playerNameInput: document.getElementById("player-name-input"),
    btnSaveScore: document.getElementById("btn-save-score"),
    resultLeaderboardTitle: document.getElementById("result-leaderboard-title"),
    resultLeaderboardBody: document.getElementById("result-leaderboard-body"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnBackLobby: document.getElementById("btn-back-lobby"),

    modalBackdrop: document.getElementById("modal-backdrop"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalCloseBtn: document.getElementById("modal-close-btn")
  };

  function clearTimers() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (autoAdvanceId) {
      clearTimeout(autoAdvanceId);
      autoAdvanceId = null;
    }
    if (suspenseId) {
      clearTimeout(suspenseId);
      suspenseId = null;
    }
  }

  function showScreen(name) {
    els.lobbyScreen.classList.toggle("hidden", name !== "lobby");
    els.gameScreen.classList.toggle("hidden", name !== "game");
    els.resultScreen.classList.toggle("hidden", name !== "result");
  }

  function syncMuteUI() {
    const muted = AudioFX.isMuted();
    els.btnMute.setAttribute("aria-pressed", String(muted));
    els.muteIconOn.classList.toggle("hidden", muted);
    els.muteIconOff.classList.toggle("hidden", !muted);
    els.muteLabel.textContent = muted ? "Sem Som" : "Som";
  }

  function buildCategoryButtons() {
    els.categoryStrip.innerHTML = "";
    Object.values(CATEGORIES).forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn" + (cat.id === selectedCategory ? " active" : "");
      btn.textContent = cat.label;
      btn.dataset.category = cat.id;
      btn.addEventListener("click", () => {
        AudioFX.playClick();
        selectedCategory = cat.id;
        els.categoryStrip.querySelectorAll(".cat-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.category === selectedCategory);
        });
      });
      els.categoryStrip.appendChild(btn);
    });
  }

  function setMode(mode) {
    selectedMode = mode;
    els.modeClassicBtn.classList.toggle("active", mode === "classic");
    els.modeTimeAttackBtn.classList.toggle("active", mode === "timeattack");
    els.timerToggleRow.classList.toggle("hidden", mode !== "classic");
  }

  function startNewGame() {
    clearTimers();
    closeModal();
    isLocking = false;
    lastSavedId = null;

    engine = new QuizEngine(QUESTIONS, {
      mode: selectedMode,
      category: selectedCategory,
      timed: classicTimed
    });

    showScreen("game");
    renderGame();
    startClockIfNeeded();
  }

  function startClockIfNeeded() {
    clearInterval(timerId);
    timerId = null;
    const state = engine.getState();
    if (state.status !== "playing" || state.timeLeft === null) return;

    timerId = setInterval(() => {
      if (timerPausedByModal || isLocking) return;
      const tickRes = engine.tick();
      updateTimerUI(engine.getState());
      if (tickRes.timeLeft > 0 && tickRes.timeLeft <= 5) {
        AudioFX.playTick(true);
      }
      if (tickRes.expired) {
        clearTimers();
        handleTimeout();
      }
    }, 1000);
  }

  function updateTimerUI(state) {
    if (state.timeLeft === null) {
      els.timerBox.classList.add("hidden");
      els.timerBarTrack.classList.add("hidden");
      return;
    }

    els.timerBox.classList.remove("hidden");
    els.timerBarTrack.classList.remove("hidden");

    const maxTime = state.mode === "timeattack" ? TIME_ATTACK_INITIAL_SECONDS : CLASSIC_QUESTION_SECONDS;
    const pct = Math.max(0, Math.min(100, (state.timeLeft / maxTime) * 100));
    const isUrgent = state.timeLeft <= 5;

    els.timerValue.textContent = `${state.timeLeft}s`;
    els.timerBox.classList.toggle("urgent", isUrgent);
    els.timerBarFill.style.width = `${pct}%`;
    els.timerBarFill.classList.toggle("urgent", isUrgent);
  }

  function renderPyramidInto(container, state) {
    container.innerHTML = "";
    PRIZE_LADDER.forEach((label, idx) => {
      const li = document.createElement("li");
      li.className = "pyramid-step";
      if (SAFETY_MILESTONES.includes(idx)) li.classList.add("milestone");
      if (idx < state.correctCount) li.classList.add("passed");
      if (idx === state.index && state.status === "playing") li.classList.add("current");
      if (state.status === "answered" && idx === state.index) li.classList.add("passed");

      const numSpan = document.createElement("span");
      numSpan.className = "step-num";
      numSpan.textContent = String(idx + 1).padStart(2, "0");

      const valSpan = document.createElement("span");
      valSpan.textContent = label;

      li.append(numSpan, valSpan);
      container.appendChild(li);
    });
  }

  function renderGame() {
    const state = engine.getState();
    const q = state.question;
    if (!q) return;

    const isClassic = state.mode === "classic";

    // Painel lateral e HUD mobile
    els.sidePanelClassic.classList.toggle("hidden", !isClassic);
    els.sidePanelTimeAttack.classList.toggle("hidden", isClassic);
    els.lifelinesBar.classList.toggle("hidden", !isClassic);
    els.btnWalkAway.classList.toggle("hidden", !isClassic);
    els.btnMobilePyramid.classList.toggle("hidden", !isClassic);

    if (isClassic) {
      els.questionCounterTag.textContent = `Pergunta ${state.index + 1} / ${state.total}`;
      els.mobilePrizeLabel.textContent = "Em Jogo";
      els.mobilePrizeValue.textContent = state.currentPrize;
      els.mobileSafeLabel.textContent = "Seguro";
      els.mobileSafeValue.textContent = state.safetyPrize;
      els.sideSafePill.textContent = `Seguro: ${state.safetyPrize}`;
      renderPyramidInto(els.pyramidList, state);
    } else {
      els.questionCounterTag.textContent = `Pergunta #${state.index + 1}`;
      els.mobilePrizeLabel.textContent = "Pontos";
      els.mobilePrizeValue.textContent = `${state.points.toLocaleString("pt-PT")} pts`;
      els.mobileSafeLabel.textContent = "Série";
      els.mobileSafeValue.textContent = `${state.streak}x`;

      els.taPoints.textContent = state.points.toLocaleString("pt-PT");
      els.taCorrect.textContent = String(state.correctCount);
      els.taStreak.textContent = `${state.streak}`;
      els.taBestStreak.textContent = `${state.bestStreak}`;
    }

    const catInfo = CATEGORIES[q.categoria] || CATEGORIES.todas;
    els.categoryTag.textContent = catInfo.label;

    els.difficultyTag.textContent = DIFF_LABELS[q.dificuldade] || q.dificuldade;
    els.difficultyTag.className = `meta-tag tier-${q.dificuldade}`;

    updateTimerUI(state);

    // Pergunta
    els.questionText.textContent = q.pergunta;

    // Opções
    els.optionsGrid.innerHTML = "";
    q.opcoes.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);
      btn.id = `option-btn-${idx}`;

      if (state.eliminatedOptions.includes(idx)) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const text = document.createElement("span");
      text.className = "option-label";
      text.textContent = optionText;

      btn.append(letter, text);
      btn.addEventListener("click", () => onSelectOption(idx));
      els.optionsGrid.appendChild(btn);
    });

    // Feedback & Próxima
    els.feedbackBanner.classList.add("hidden");
    els.btnNext.classList.add("hidden");

    syncActionButtons(state);
  }

  function syncActionButtons(state) {
    els.btnFifty.disabled = !state.lifelines.fifty.available || isLocking;
    els.btnAudience.disabled = !state.lifelines.audience.available || isLocking;
    els.btnPhone.disabled = !state.lifelines.phone.available || isLocking;
    els.btnWalkAway.disabled = !state.canWalkAway || isLocking;
  }

  function onSelectOption(optionIdx) {
    if (isLocking || !engine) return;
    const preState = engine.getState();
    if (preState.status !== "playing") return;
    if (preState.eliminatedOptions.includes(optionIdx)) return;

    const buttons = Array.from(els.optionsGrid.querySelectorAll(".option-btn"));

    if (preState.mode === "timeattack") {
      // Modo rápido sem atraso de suspense
      clearInterval(timerId);
      const res = engine.answer(optionIdx);
      if (!res.accepted) return;

      buttons.forEach((b) => { b.disabled = true; });
      buttons[optionIdx].classList.add(res.isCorrect ? "correct" : "wrong");
      if (!res.isCorrect) {
        buttons[res.correct].classList.add("correct");
      }

      if (res.isCorrect) {
        AudioFX.playCorrect();
      } else {
        AudioFX.playWrong();
      }

      const postState = res.state;
      updateTimerUI(postState);
      els.taPoints.textContent = postState.points.toLocaleString("pt-PT");
      els.taCorrect.textContent = String(postState.correctCount);
      els.taStreak.textContent = `${postState.streak}`;
      els.taBestStreak.textContent = `${postState.bestStreak}`;
      els.mobilePrizeValue.textContent = `${postState.points.toLocaleString("pt-PT")} pts`;
      els.mobileSafeValue.textContent = `${postState.streak}x`;

      showFeedbackBanner({
        isCorrect: res.isCorrect,
        title: res.isCorrect ? "Certo! +3 segundos" : "Errado! -5 segundos",
        delta: res.isCorrect ? `${postState.points.toLocaleString("pt-PT")} pts` : "",
        fact: res.curiosidade
      });

      if (postState.status === "timeout") {
        els.btnNext.textContent = "Ver Resultado Final";
        els.btnNext.classList.remove("hidden");
      } else {
        els.btnNext.textContent = "Próxima Pergunta";
        els.btnNext.classList.remove("hidden");
        autoAdvanceId = setTimeout(() => {
          advanceOrFinish();
        }, 950);
      }
      return;
    }

    // Modo Clássico: breve suspense estilo programa de TV
    isLocking = true;
    clearInterval(timerId);
    buttons.forEach((b) => { b.disabled = true; });
    buttons[optionIdx].classList.add("locked");
    syncActionButtons(preState);
    AudioFX.playLockIn();

    suspenseId = setTimeout(() => {
      isLocking = false;
      const res = engine.answer(optionIdx);
      if (!res.accepted) return;

      buttons[optionIdx].classList.remove("locked");
      if (res.isCorrect) {
        buttons[optionIdx].classList.add("correct");
        if (res.state.status === "won") {
          AudioFX.playVictory();
          Confetti.victory();
        } else if (res.reachedMilestone) {
          AudioFX.playMilestone();
          Confetti.milestone();
        } else {
          AudioFX.playCorrect();
          Confetti.burst();
        }
      } else {
        buttons[optionIdx].classList.add("wrong");
        buttons[res.correct].classList.add("correct");
        AudioFX.playWrong();
      }

      const postState = res.state;
      renderPyramidInto(els.pyramidList, postState);
      els.sideSafePill.textContent = `Seguro: ${postState.safetyPrize}`;
      els.mobileSafeValue.textContent = postState.safetyPrize;
      syncActionButtons(postState);

      let title = res.isCorrect ? "Resposta correta!" : "Resposta incorreta";
      let delta = "";
      if (res.state.status === "won") {
        title = "Prémio Máximo Conquistado!";
        delta = postState.earnedPrize;
      } else if (res.reachedMilestone) {
        title = `Patamar de segurança garantido: ${postState.safetyPrize}`;
        delta = "Garantido";
      } else if (res.isCorrect) {
        delta = `Acumulado: ${postState.earnedPrize}`;
      } else {
        delta = `Prémio final: ${engine.getFinalPrize()}`;
      }

      showFeedbackBanner({
        isCorrect: res.isCorrect,
        title,
        delta,
        fact: res.curiosidade
      });

      els.btnNext.textContent =
        postState.status === "answered" ? "Próxima Pergunta" : "Ver Resultado Final";
      els.btnNext.classList.remove("hidden");
    }, 550);
  }

  function handleTimeout() {
    const state = engine.getState();
    const q = state.question;
    AudioFX.playWrong();

    const buttons = Array.from(els.optionsGrid.querySelectorAll(".option-btn"));
    buttons.forEach((b) => { b.disabled = true; });
    if (q && buttons[q.correta]) {
      buttons[q.correta].classList.add("correct");
    }

    syncActionButtons(state);
    showFeedbackBanner({
      isCorrect: false,
      title: "Tempo esgotado!",
      delta: state.mode === "classic" ? `Prémio final: ${engine.getFinalPrize()}` : `${state.points.toLocaleString("pt-PT")} pts`,
      fact: q ? q.curiosidade : ""
    });

    els.btnNext.textContent = "Ver Resultado Final";
    els.btnNext.classList.remove("hidden");
  }

  function showFeedbackBanner({ isCorrect, title, delta, fact }) {
    els.feedbackBanner.classList.remove("hidden", "is-correct", "is-wrong");
    els.feedbackBanner.classList.add(isCorrect ? "is-correct" : "is-wrong");
    els.feedbackTitle.textContent = title;
    els.feedbackDelta.textContent = delta;
    els.feedbackFact.textContent = fact;
  }

  function advanceOrFinish() {
    clearTimers();
    if (!engine) return;
    const state = engine.getState();

    if (state.status === "answered") {
      AudioFX.playClick();
      const res = engine.nextQuestion();
      if (res.advanced) {
        renderGame();
        startClockIfNeeded();
        return;
      }
    }

    openResultScreen();
  }

  // Ajudas (Lifelines)
  function onUseFifty() {
    if (!engine || isLocking) return;
    const res = engine.useFiftyFifty();
    if (!res.used) return;
    AudioFX.playLifeline();
    res.eliminated.forEach((idx) => {
      const btn = document.getElementById(`option-btn-${idx}`);
      if (btn) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }
    });
    syncActionButtons(res.state);
  }

  function onUseAudience() {
    if (!engine || isLocking) return;
    const res = engine.useAudience();
    if (!res.used) return;
    AudioFX.playLifeline();
    syncActionButtons(res.state);

    const maxPct = Math.max(...res.percentages);
    const chartHtml = `
      <p style="margin:0 0 14px; font-size:0.9rem; color:var(--text-secondary);">
        O público em estúdio votou na opção que considera correta:
      </p>
      <div class="audience-chart" role="img" aria-label="Distribuição da votação do público">
        ${res.percentages
          .map(
            (pct, idx) => `
          <div class="audience-col">
            <span class="audience-pct">${pct}%</span>
            <div class="audience-bar-wrap">
              <div class="audience-bar ${pct === maxPct && pct > 0 ? "top" : ""}" data-target-height="${pct}"></div>
            </div>
            <span class="audience-letter">${LETTERS[idx]}</span>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-next" id="modal-ok-btn">Voltar à Pergunta</button>
      </div>
    `;

    openModal("Ajuda do Público", chartHtml, { pauseTimer: true });

    requestAnimationFrame(() => {
      els.modalBody.querySelectorAll(".audience-bar").forEach((bar) => {
        bar.style.height = `${bar.dataset.targetHeight}%`;
      });
    });

    document.getElementById("modal-ok-btn").addEventListener("click", closeModal);
  }

  function onUsePhone() {
    if (!engine || isLocking) return;
    const res = engine.usePhoneFriend();
    if (!res.used) return;
    AudioFX.playPhoneRing();
    syncActionButtons(res.state);

    const initials = res.contact.name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("");

    const suggestionHtml = res.suggestedLetter
      ? `<div class="phone-suggestion">Palpite sugerido: opção ${res.suggestedLetter}</div>`
      : `<div class="phone-suggestion">Nota: pergunta difícil — usa a pista para decidir!</div>`;

    const phoneHtml = `
      <div class="phone-caller">
        <div class="phone-avatar">${initials}</div>
        <div>
          <strong>${res.contact.name}</strong>
          <span>${res.contact.role}</span>
        </div>
      </div>
      <blockquote class="phone-quote">
        “${res.confidence} ${res.hint}”
        ${suggestionHtml}
      </blockquote>
      <div class="modal-actions">
        <button type="button" class="btn-next" id="modal-ok-btn">Obrigado!</button>
      </div>
    `;

    openModal("Telefonema a um Amigo", phoneHtml, { pauseTimer: true });
    document.getElementById("modal-ok-btn").addEventListener("click", closeModal);
  }

  function onPromptWalkAway() {
    if (!engine || isLocking) return;
    const state = engine.getState();
    if (!state.canWalkAway) return;
    AudioFX.playClick();

    const html = `
      <p style="margin:0 0 12px; color:var(--text-secondary); font-size:0.95rem;">
        Tens a certeza de que queres desistir agora e garantir o prémio acumulado?
      </p>
      <div class="stat-tile" style="margin-bottom:12px;">
        <span class="stat-tile-label">Prémio a levar agora</span>
        <span class="stat-tile-value gold">${state.earnedPrize}</span>
      </div>
      <p style="margin:0; font-size:0.84rem; color:var(--text-muted);">
        Se arriscares e falhares esta pergunta, ficas apenas com o patamar de segurança (${state.safetyPrize}).
      </p>
      <div class="modal-actions">
        <button type="button" class="btn-walkaway" id="walk-cancel-btn">Continuar a Jogar</button>
        <button type="button" class="btn-next" id="walk-confirm-btn">Desistir e Levar ${state.earnedPrize}</button>
      </div>
    `;

    openModal("Desistir com o Prémio", html, { pauseTimer: true });
    document.getElementById("walk-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("walk-confirm-btn").addEventListener("click", () => {
      closeModal();
      clearTimers();
      engine.walkAway();
      AudioFX.playMilestone();
      Confetti.burst();
      openResultScreen();
    });
  }

  function onOpenMobilePyramid() {
    if (!engine) return;
    const state = engine.getState();
    AudioFX.playClick();
    openModal(
      `Pirâmide de Prémios (Seguro: ${state.safetyPrize})`,
      `<ol class="pyramid-list" id="mobile-pyramid-list"></ol>`,
      { pauseTimer: true }
    );
    renderPyramidInto(document.getElementById("mobile-pyramid-list"), state);
  }

  // Ranking (localStorage)
  function loadLeaderboard() {
    try {
      const raw = JSON.parse(localStorage.getItem(LEADERBOARD_KEY));
      if (raw && Array.isArray(raw.classic) && Array.isArray(raw.timeattack)) {
        return raw;
      }
    } catch (_) {}
    return { classic: [], timeattack: [] };
  }

  function saveLeaderboardEntry(mode, entry) {
    const board = loadLeaderboard();
    board[mode].push(entry);
    if (mode === "classic") {
      board[mode].sort((a, b) => b.correctCount - a.correctCount || b.prizeRank - a.prizeRank);
    } else {
      board[mode].sort((a, b) => b.points - a.points || b.correctCount - a.correctCount);
    }
    board[mode] = board[mode].slice(0, 10);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board));
    } catch (_) {}
    return board[mode];
  }

  function renderLeaderboardRows(tbody, mode, highlightId = null) {
    const board = loadLeaderboard();
    const list = board[mode] || [];
    tbody.innerHTML = "";

    if (list.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="4" class="leaderboard-empty">Ainda não há registos neste modo. Sê o primeiro a entrar no Top 10!</td>`;
      tbody.appendChild(tr);
      return;
    }

    list.forEach((entry, idx) => {
      const tr = document.createElement("tr");
      if (highlightId && entry.id === highlightId) {
        tr.classList.add("is-highlight");
      }

      const rankTd = document.createElement("td");
      rankTd.className = "rank-cell";
      rankTd.textContent = `#${idx + 1}`;

      const nameTd = document.createElement("td");
      nameTd.textContent = entry.name;

      const scoreTd = document.createElement("td");
      scoreTd.textContent = `${entry.correctCount} acertos`;

      const prizeTd = document.createElement("td");
      prizeTd.className = "prize-cell";
      prizeTd.textContent = entry.resultLabel;

      tr.append(rankTd, nameTd, scoreTd, prizeTd);
      tbody.appendChild(tr);
    });
  }

  function openRankingModal(initialMode = selectedMode) {
    AudioFX.playClick();
    let currentTab = initialMode;

    const html = `
      <div class="modal-tabs">
        <button type="button" class="modal-tab ${currentTab === "classic" ? "active" : ""}" data-tab="classic">Modo Clássico</button>
        <button type="button" class="modal-tab ${currentTab === "timeattack" ? "active" : ""}" data-tab="timeattack">Contra-Relógio</button>
      </div>
      <div class="leaderboard-table-wrap">
        <table class="leaderboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Jogador</th>
              <th>Desempenho</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody id="modal-ranking-body"></tbody>
        </table>
      </div>
    `;

    openModal("Top 10 — Quadro de Honra", html, { pauseTimer: true });

    const tbody = document.getElementById("modal-ranking-body");
    renderLeaderboardRows(tbody, currentTab);

    els.modalBody.querySelectorAll(".modal-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        currentTab = tabBtn.dataset.tab;
        els.modalBody.querySelectorAll(".modal-tab").forEach((b) => {
          b.classList.toggle("active", b.dataset.tab === currentTab);
        });
        renderLeaderboardRows(tbody, currentTab);
      });
    });
  }

  function openResultScreen() {
    clearTimers();
    const state = engine.getState();
    const finalPrize = engine.getFinalPrize();

    els.resultStatus.className = "result-status";
    if (state.status === "won") {
      els.resultStatus.classList.add("won");
      els.resultStatus.textContent = "Vitória Épica";
      els.resultTitle.textContent = "És um Génio do Futebol!";
    } else if (state.status === "walked") {
      els.resultStatus.classList.add("walked");
      els.resultStatus.textContent = "Desistência Estratégica";
      els.resultTitle.textContent = "Levaste o prémio para casa!";
    } else if (state.mode === "timeattack") {
      els.resultStatus.classList.add("won");
      els.resultStatus.textContent = "Tempo Esgotado — Contra-Relógio";
      els.resultTitle.textContent = "Excelente corrida contra o tempo!";
    } else {
      els.resultStatus.classList.add("lost");
      els.resultStatus.textContent = state.status === "timeout" ? "Tempo Esgotado" : "Fim de Jogo";
      els.resultTitle.textContent = state.safetyIndex >= 0 ? "Garantiste o patamar de segurança!" : "Fica para a próxima!";
    }

    els.resultPrize.textContent = finalPrize;

    const catLabel = (CATEGORIES[state.category] || CATEGORIES.todas).label;
    els.resultSummary.innerHTML = `
      <span>Modo: <strong>${state.mode === "classic" ? "Clássico" : "Contra-Relógio"}</strong></span>
      <span>Categoria: <strong>${catLabel}</strong></span>
      <span>Acertos: <strong>${state.correctCount}</strong></span>
      <span>Melhor Série: <strong>${state.bestStreak}</strong></span>
    `;

    // Repor formulário de gravação
    els.playerNameInput.value = "";
    els.playerNameInput.disabled = false;
    els.btnSaveScore.disabled = false;
    els.btnSaveScore.textContent = "Guardar no Ranking";

    els.resultLeaderboardTitle.textContent =
      state.mode === "classic" ? "Top 10 — Modo Clássico" : "Top 10 — Contra-Relógio";
    renderLeaderboardRows(els.resultLeaderboardBody, state.mode);

    showScreen("result");
  }

  function onSaveScoreSubmit(e) {
    e.preventDefault();
    if (!engine) return;
    const name = els.playerNameInput.value.trim();
    if (name.length < 2) {
      els.playerNameInput.focus();
      return;
    }

    const state = engine.getState();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    lastSavedId = id;

    const finalPrize = engine.getFinalPrize();
    const prizeRank = PRIZE_LADDER.indexOf(finalPrize);

    saveLeaderboardEntry(state.mode, {
      id,
      name: name.slice(0, 14),
      correctCount: state.correctCount,
      points: state.points,
      prizeRank,
      resultLabel: finalPrize,
      date: new Date().toISOString()
    });

    AudioFX.playCorrect();
    els.playerNameInput.disabled = true;
    els.btnSaveScore.disabled = true;
    els.btnSaveScore.textContent = "Guardado ✓";

    renderLeaderboardRows(els.resultLeaderboardBody, state.mode, lastSavedId);
  }

  // Modal helpers
  function openModal(title, bodyHtml, { pauseTimer = false } = {}) {
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = bodyHtml;
    els.modalBackdrop.classList.remove("hidden");
    activeModal = title;
    if (pauseTimer) timerPausedByModal = true;
  }

  function closeModal() {
    els.modalBackdrop.classList.add("hidden");
    els.modalBody.innerHTML = "";
    activeModal = null;
    timerPausedByModal = false;
  }

  // Atalhos de Teclado
  function onKeyDown(e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
      return;
    }

    if (e.key === "Escape" && activeModal) {
      closeModal();
      return;
    }

    if (e.key.toLowerCase() === "m") {
      AudioFX.toggleMute();
      syncMuteUI();
      return;
    }

    if (activeModal || els.gameScreen.classList.contains("hidden") || !engine) {
      return;
    }

    const state = engine.getState();
    const key = e.key.toLowerCase();

    if (state.status === "playing" && !isLocking) {
      const map = { a: 0, "1": 0, b: 1, "2": 1, c: 2, "3": 2, d: 3, "4": 3 };
      if (key in map) {
        e.preventDefault();
        onSelectOption(map[key]);
      }
    } else if ((e.key === "Enter" || e.key === " ") && !els.btnNext.classList.contains("hidden")) {
      e.preventDefault();
      advanceOrFinish();
    }
  }

  function init() {
    syncMuteUI();
    buildCategoryButtons();
    setMode("classic");
    showScreen("lobby");

    els.brandHomeBtn.addEventListener("click", () => {
      AudioFX.playClick();
      clearTimers();
      closeModal();
      showScreen("lobby");
    });

    els.btnMute.addEventListener("click", () => {
      AudioFX.toggleMute();
      syncMuteUI();
    });

    els.btnOpenRankingTop.addEventListener("click", () => openRankingModal(selectedMode));
    els.btnLobbyRanking.addEventListener("click", () => openRankingModal(selectedMode));

    els.modeClassicBtn.addEventListener("click", () => {
      AudioFX.playClick();
      setMode("classic");
    });

    els.modeTimeAttackBtn.addEventListener("click", () => {
      AudioFX.playClick();
      setMode("timeattack");
    });

    els.timerToggleInput.addEventListener("change", (e) => {
      classicTimed = e.target.checked;
    });

    els.btnStartGame.addEventListener("click", () => {
      AudioFX.playClick();
      startNewGame();
    });

    els.btnFifty.addEventListener("click", onUseFifty);
    els.btnAudience.addEventListener("click", onUseAudience);
    els.btnPhone.addEventListener("click", onUsePhone);
    els.btnWalkAway.addEventListener("click", onPromptWalkAway);
    els.btnNext.addEventListener("click", advanceOrFinish);
    els.btnMobilePyramid.addEventListener("click", onOpenMobilePyramid);

    els.saveScoreForm.addEventListener("submit", onSaveScoreSubmit);
    els.btnPlayAgain.addEventListener("click", () => {
      AudioFX.playClick();
      startNewGame();
    });
    els.btnBackLobby.addEventListener("click", () => {
      AudioFX.playClick();
      showScreen("lobby");
    });

    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", onKeyDown);
  }

  init();
})();
