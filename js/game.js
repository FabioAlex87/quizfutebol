(function (root) {
  const PRIZE_LADDER = [
    "100 €", "200 €", "300 €", "500 €", "1.000 €",
    "2.000 €", "4.000 €", "8.000 €", "16.000 €", "32.000 €",
    "64.000 €", "125.000 €", "250.000 €", "500.000 €", "1.000.000 €",
    "2.000.000 €", "4.000.000 €", "8.000.000 €", "16.000.000 €", "32.000.000 €"
  ];

  // Índices (0-based) dos patamares de segurança: perguntas 5, 10, 15 e 20
  const SAFETY_MILESTONES = [4, 9, 14, 19];

  const CLASSIC_TIER_QUOTA = { facil: 7, medio: 7, dificil: 6 };
  const CLASSIC_QUESTION_SECONDS = 30;
  const TIME_ATTACK_INITIAL_SECONDS = 60;
  const TIME_ATTACK_BONUS_SECONDS = 3;
  const TIME_ATTACK_PENALTY_SECONDS = 5;

  const PHONE_CONTACTS = [
    { name: "Mestre Carlos", role: "Historiador de Futebol" },
    { name: "Ana Sofia", role: "Jornalista Desportiva" },
    { name: "Tiago Neves", role: "Analista de Estatísticas" },
    { name: "Professor Rui", role: "Treinador UEFA Pro" }
  ];

  function shuffleArray(list, rng = Math.random) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildClassicDeck(allQuestions, category = "todas", rng = Math.random) {
    const pool = category === "todas"
      ? allQuestions.slice()
      : allQuestions.filter((q) => q.categoria === category);

    const facil = shuffleArray(pool.filter((q) => q.dificuldade === "facil"), rng);
    const medio = shuffleArray(pool.filter((q) => q.dificuldade === "medio"), rng);
    const dificil = shuffleArray(pool.filter((q) => q.dificuldade === "dificil"), rng);

    const selected = [
      ...facil.slice(0, CLASSIC_TIER_QUOTA.facil),
      ...medio.slice(0, CLASSIC_TIER_QUOTA.medio),
      ...dificil.slice(0, CLASSIC_TIER_QUOTA.dificil)
    ];

    return selected;
  }

  function buildTimeAttackDeck(allQuestions, category = "todas", rng = Math.random) {
    const pool = category === "todas"
      ? allQuestions.slice()
      : allQuestions.filter((q) => q.categoria === category);
    return shuffleArray(pool, rng);
  }

  function getSafetyPrize(correctCount) {
    // Retorna o prémio garantido pelo último patamar de segurança atingido (Q5, Q10, Q15, Q20)
    let guaranteed = "0 €";
    let guaranteedIndex = -1;
    for (const milestoneIdx of SAFETY_MILESTONES) {
      if (correctCount >= milestoneIdx + 1) {
        guaranteed = PRIZE_LADDER[milestoneIdx];
        guaranteedIndex = milestoneIdx;
      }
    }
    return { label: guaranteed, index: guaranteedIndex };
  }

  function getCurrentEarnedPrize(correctCount) {
    if (correctCount <= 0) return { label: "0 €", index: -1 };
    const idx = Math.min(correctCount - 1, PRIZE_LADDER.length - 1);
    return { label: PRIZE_LADDER[idx], index: idx };
  }

  class QuizEngine {
    constructor(allQuestions, options = {}) {
      this.allQuestions = allQuestions || [];
      this.rng = options.rng || Math.random;
      this.reset({ mode: options.mode || "classic", category: options.category || "todas", timed: options.timed !== false });
    }

    reset({ mode = "classic", category = "todas", timed = true } = {}) {
      this.mode = mode;
      this.category = category;
      this.timed = timed;
      this.status = "playing"; // "playing" | "answered" | "won" | "lost" | "walked" | "timeout"
      this.index = 0;
      this.correctCount = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.points = 0;
      this.eliminatedOptions = new Set();
      this.lastAnswer = null;

      this.lifelines = {
        fifty: { used: false },
        audience: { used: false },
        phone: { used: false }
      };

      if (mode === "timeattack") {
        this.deck = buildTimeAttackDeck(this.allQuestions, category, this.rng);
        this.timeLeft = TIME_ATTACK_INITIAL_SECONDS;
      } else {
        this.deck = buildClassicDeck(this.allQuestions, category, this.rng);
        this.timeLeft = timed ? CLASSIC_QUESTION_SECONDS : null;
      }

      return this.getState();
    }

    getCurrentQuestion() {
      return this.deck[this.index] || null;
    }

    getState() {
      const question = this.getCurrentQuestion();
      const earned = getCurrentEarnedPrize(this.correctCount);
      const safety = getSafetyPrize(this.correctCount);
      const currentPrize = this.index < PRIZE_LADDER.length ? PRIZE_LADDER[this.index] : PRIZE_LADDER[PRIZE_LADDER.length - 1];
      const canAct = this.status === "playing";

      return {
        mode: this.mode,
        category: this.category,
        timed: this.timed,
        status: this.status,
        index: this.index,
        total: this.deck.length,
        question,
        correctCount: this.correctCount,
        streak: this.streak,
        bestStreak: this.bestStreak,
        points: this.points,
        timeLeft: this.timeLeft,
        currentPrize,
        earnedPrize: earned.label,
        earnedIndex: earned.index,
        safetyPrize: safety.label,
        safetyIndex: safety.index,
        eliminatedOptions: Array.from(this.eliminatedOptions),
        lifelines: {
          fifty: { used: this.lifelines.fifty.used, available: canAct && this.mode === "classic" && !this.lifelines.fifty.used },
          audience: { used: this.lifelines.audience.used, available: canAct && this.mode === "classic" && !this.lifelines.audience.used },
          phone: { used: this.lifelines.phone.used, available: canAct && this.mode === "classic" && !this.lifelines.phone.used }
        },
        canWalkAway: canAct && this.mode === "classic" && this.correctCount > 0,
        lastAnswer: this.lastAnswer
      };
    }

    answer(optionIndex) {
      if (this.status !== "playing") {
        return { accepted: false, reason: "not_playing" };
      }
      if (this.eliminatedOptions.has(optionIndex)) {
        return { accepted: false, reason: "option_eliminated" };
      }

      const question = this.getCurrentQuestion();
      if (!question || optionIndex < 0 || optionIndex >= question.opcoes.length) {
        return { accepted: false, reason: "invalid_option" };
      }

      const isCorrect = optionIndex === question.correta;
      const reachedMilestone = isCorrect && this.mode === "classic" && SAFETY_MILESTONES.includes(this.index);

      if (this.mode === "timeattack") {
        if (isCorrect) {
          this.correctCount++;
          this.streak++;
          if (this.streak > this.bestStreak) this.bestStreak = this.streak;
          const multiplier = 1 + Math.min(Math.floor((this.streak - 1) / 3), 3) * 0.5;
          const diffBase = question.dificuldade === "dificil" ? 200 : question.dificuldade === "medio" ? 150 : 100;
          this.points += Math.round(diffBase * multiplier);
          this.timeLeft = Math.min(99, this.timeLeft + TIME_ATTACK_BONUS_SECONDS);
        } else {
          this.streak = 0;
          this.timeLeft = Math.max(0, this.timeLeft - TIME_ATTACK_PENALTY_SECONDS);
        }

        this.lastAnswer = {
          selected: optionIndex,
          correct: question.correta,
          isCorrect,
          reachedMilestone: false,
          curiosidade: question.curiosidade
        };

        if (this.timeLeft <= 0) {
          this.status = "timeout";
        } else {
          this.status = "answered";
        }

        return { accepted: true, ...this.lastAnswer, state: this.getState() };
      }

      // Classic Mode
      if (isCorrect) {
        this.correctCount++;
        this.streak++;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;
        const isFinalQuestion = this.index >= this.deck.length - 1;
        this.status = isFinalQuestion ? "won" : "answered";
      } else {
        this.streak = 0;
        this.status = "lost";
      }

      this.lastAnswer = {
        selected: optionIndex,
        correct: question.correta,
        isCorrect,
        reachedMilestone,
        curiosidade: question.curiosidade
      };

      return { accepted: true, ...this.lastAnswer, state: this.getState() };
    }

    nextQuestion() {
      if (this.status !== "answered") {
        return { advanced: false, state: this.getState() };
      }

      this.index++;
      this.eliminatedOptions.clear();
      this.lastAnswer = null;

      if (this.index >= this.deck.length) {
        if (this.mode === "timeattack") {
          // Recicla o baralho caso o jogador esgote todas as perguntas em Contra-Relógio
          this.deck = buildTimeAttackDeck(this.allQuestions, this.category, this.rng);
          this.index = 0;
          this.status = "playing";
        } else {
          this.status = "won";
          return { advanced: false, state: this.getState() };
        }
      } else {
        this.status = "playing";
        if (this.mode === "classic" && this.timed) {
          this.timeLeft = CLASSIC_QUESTION_SECONDS;
        }
      }

      return { advanced: true, state: this.getState() };
    }

    tick() {
      if (this.status !== "playing" || this.timeLeft === null) {
        return { expired: false, timeLeft: this.timeLeft };
      }
      this.timeLeft = Math.max(0, this.timeLeft - 1);
      if (this.timeLeft === 0) {
        this.status = "timeout";
        return { expired: true, timeLeft: 0, state: this.getState() };
      }
      return { expired: false, timeLeft: this.timeLeft };
    }

    walkAway() {
      if (this.mode !== "classic" || this.status !== "playing" || this.correctCount <= 0) {
        return { walked: false, state: this.getState() };
      }
      this.status = "walked";
      return { walked: true, prize: this.getFinalPrize(), state: this.getState() };
    }

    getFinalPrize() {
      if (this.mode === "timeattack") {
        return `${this.points.toLocaleString("pt-PT")} pts`;
      }
      if (this.status === "won") {
        return PRIZE_LADDER[this.deck.length - 1] || PRIZE_LADDER[PRIZE_LADDER.length - 1];
      }
      if (this.status === "walked") {
        return getCurrentEarnedPrize(this.correctCount).label;
      }
      // Derrota ou tempo esgotado -> leva o último patamar de segurança atingido
      return getSafetyPrize(this.correctCount).label;
    }

    useFiftyFifty() {
      if (this.mode !== "classic" || this.status !== "playing" || this.lifelines.fifty.used) {
        return { used: false };
      }
      const question = this.getCurrentQuestion();
      const visibleWrong = question.opcoes
        .map((_, idx) => idx)
        .filter((idx) => idx !== question.correta && !this.eliminatedOptions.has(idx));

      const toRemove = shuffleArray(visibleWrong, this.rng).slice(0, 2);
      toRemove.forEach((idx) => this.eliminatedOptions.add(idx));
      this.lifelines.fifty.used = true;

      return { used: true, eliminated: toRemove, state: this.getState() };
    }

    useAudience() {
      if (this.mode !== "classic" || this.status !== "playing" || this.lifelines.audience.used) {
        return { used: false };
      }
      const question = this.getCurrentQuestion();
      const activeIndices = question.opcoes
        .map((_, idx) => idx)
        .filter((idx) => !this.eliminatedOptions.has(idx));

      // Probabilidade de acerto do público varia consoante a dificuldade
      const baseCorrectRange = question.dificuldade === "facil"
        ? [68, 84]
        : question.dificuldade === "medio"
          ? [50, 68]
          : [36, 56];

      const [minC, maxC] = baseCorrectRange;
      const correctPct = Math.round(minC + this.rng() * (maxC - minC));
      const remaining = 100 - correctPct;

      const wrongIndices = activeIndices.filter((idx) => idx !== question.correta);
      const weights = wrongIndices.map(() => 0.2 + this.rng());
      const weightSum = weights.reduce((a, b) => a + b, 0);

      const percentages = [0, 0, 0, 0];
      percentages[question.correta] = correctPct;

      let distributed = 0;
      wrongIndices.forEach((idx, pos) => {
        if (pos === wrongIndices.length - 1) {
          percentages[idx] = Math.max(0, remaining - distributed);
        } else {
          const share = Math.round((weights[pos] / weightSum) * remaining);
          percentages[idx] = share;
          distributed += share;
        }
      });

      // Ajuste final para garantir soma exata de 100%
      const total = percentages.reduce((a, b) => a + b, 0);
      if (total !== 100) {
        percentages[question.correta] += 100 - total;
      }

      this.lifelines.audience.used = true;
      return { used: true, percentages, state: this.getState() };
    }

    usePhoneFriend() {
      if (this.mode !== "classic" || this.status !== "playing" || this.lifelines.phone.used) {
        return { used: false };
      }
      const question = this.getCurrentQuestion();
      const contact = PHONE_CONTACTS[Math.floor(this.rng() * PHONE_CONTACTS.length)];
      const letters = ["A", "B", "C", "D"];
      const confidence = question.dificuldade === "facil"
        ? "Tenho quase a certeza absoluta!"
        : question.dificuldade === "medio"
          ? "Penso que consigo ajudar-te com isto:"
          : "Esta é difícil, mas pela minha memória:";

      this.lifelines.phone.used = true;
      return {
        used: true,
        contact,
        confidence,
        hint: question.dica,
        suggestedLetter: question.dificuldade === "dificil" ? null : letters[question.correta],
        state: this.getState()
      };
    }
  }

  const api = {
    PRIZE_LADDER,
    SAFETY_MILESTONES,
    CLASSIC_TIER_QUOTA,
    CLASSIC_QUESTION_SECONDS,
    TIME_ATTACK_INITIAL_SECONDS,
    TIME_ATTACK_BONUS_SECONDS,
    TIME_ATTACK_PENALTY_SECONDS,
    shuffleArray,
    buildClassicDeck,
    buildTimeAttackDeck,
    getSafetyPrize,
    getCurrentEarnedPrize,
    QuizEngine
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.QuizEngineModule = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
