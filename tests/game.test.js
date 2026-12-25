const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const { CATEGORIES, QUESTIONS } = require("../js/questions.js");
const {
  PRIZE_LADDER,
  SAFETY_MILESTONES,
  QuizEngine,
  getSafetyPrize
} = require("../js/game.js");

function createDeterministicRng(seed = 42) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test("Integridade do banco de perguntas e sincronização com data/questions.json", () => {
  const jsonPath = path.join(__dirname, "..", "data", "questions.json");
  const jsonQuestions = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  assert.equal(QUESTIONS.length, 80);
  assert.deepEqual(QUESTIONS, jsonQuestions);

  const ids = new Set();
  const counts = {};

  for (const q of QUESTIONS) {
    assert.ok(q.id && !ids.has(q.id), `ID duplicado ou inválido: ${q.id}`);
    ids.add(q.id);
    assert.ok(CATEGORIES[q.categoria], `Categoria inválida: ${q.categoria}`);
    assert.ok(["facil", "medio", "dificil"].includes(q.dificuldade));
    assert.equal(q.opcoes.length, 4, `Pergunta ${q.id} deve ter 4 opções`);
    assert.equal(new Set(q.opcoes).size, 4, `Pergunta ${q.id} tem opções duplicadas`);
    assert.ok(q.correta >= 0 && q.correta <= 3);
    assert.ok(typeof q.dica === "string" && q.dica.trim().length > 10);
    assert.ok(typeof q.curiosidade === "string" && q.curiosidade.trim().length > 10);

    counts[q.categoria] = counts[q.categoria] || { facil: 0, medio: 0, dificil: 0 };
    counts[q.categoria][q.dificuldade]++;
  }

  for (const cat of ["selecoes", "champions", "portugal", "lendas"]) {
    assert.deepEqual(counts[cat], { facil: 7, medio: 7, dificil: 6 });
  }
});

test("Modo Clássico garante progressão real de dificuldade em todas as categorias", () => {
  for (const cat of ["todas", "selecoes", "champions", "portugal", "lendas"]) {
    const engine = new QuizEngine(QUESTIONS, {
      mode: "classic",
      category: cat,
      rng: createDeterministicRng(101)
    });

    assert.equal(engine.deck.length, 20, `Baralho da categoria ${cat} deve ter 20 perguntas`);

    for (let i = 0; i < 7; i++) {
      assert.equal(engine.deck[i].dificuldade, "facil", `${cat} Q${i + 1} deve ser fácil`);
    }
    for (let i = 7; i < 14; i++) {
      assert.equal(engine.deck[i].dificuldade, "medio", `${cat} Q${i + 1} deve ser médio`);
    }
    for (let i = 14; i < 20; i++) {
      assert.equal(engine.deck[i].dificuldade, "dificil", `${cat} Q${i + 1} deve ser difícil`);
    }
  }
});

test("Patamares de segurança e desistência calculam prémios corretamente", () => {
  assert.equal(getSafetyPrize(0).label, "0 €");
  assert.equal(getSafetyPrize(4).label, "0 €");
  assert.equal(getSafetyPrize(5).label, "1.000 €");
  assert.equal(getSafetyPrize(9).label, "1.000 €");
  assert.equal(getSafetyPrize(10).label, "32.000 €");
  assert.equal(getSafetyPrize(14).label, "32.000 €");
  assert.equal(getSafetyPrize(15).label, "1.000.000 €");
  assert.equal(getSafetyPrize(20).label, "32.000.000 €");

  const engine = new QuizEngine(QUESTIONS, { mode: "classic", rng: createDeterministicRng(7) });

  // Não pode desistir antes de acertar pelo menos 1 pergunta
  assert.equal(engine.walkAway().walked, false);

  // Acertar 6 perguntas (passa patamar 5 = 1.000 €, acumulado = 2.000 €)
  for (let i = 0; i < 6; i++) {
    const q = engine.getCurrentQuestion();
    const res = engine.answer(q.correta);
    assert.equal(res.isCorrect, true);
    if (i === 4) assert.equal(res.reachedMilestone, true);
    engine.nextQuestion();
  }

  assert.equal(engine.getState().earnedPrize, "2.000 €");
  assert.equal(engine.getState().safetyPrize, "1.000 €");

  // Se errar na pergunta 7, fica com o patamar de segurança (1.000 €)
  const wrongIdx = (engine.getCurrentQuestion().correta + 1) % 4;
  engine.answer(wrongIdx);
  assert.equal(engine.getState().status, "lost");
  assert.equal(engine.getFinalPrize(), "1.000 €");

  // Num novo jogo, desistir após 6 acertos leva 2.000 €
  engine.reset({ mode: "classic" });
  for (let i = 0; i < 6; i++) {
    engine.answer(engine.getCurrentQuestion().correta);
    engine.nextQuestion();
  }
  const walk = engine.walkAway();
  assert.equal(walk.walked, true);
  assert.equal(walk.prize, "2.000 €");
  assert.equal(engine.getFinalPrize(), "2.000 €");
});

test("Vitória completa após 20 respostas corretas atribui 32.000.000 €", () => {
  const engine = new QuizEngine(QUESTIONS, { mode: "classic", rng: createDeterministicRng(99) });
  for (let i = 0; i < 20; i++) {
    const q = engine.getCurrentQuestion();
    const res = engine.answer(q.correta);
    assert.equal(res.isCorrect, true);
    if (i < 19) engine.nextQuestion();
  }
  assert.equal(engine.getState().status, "won");
  assert.equal(engine.getFinalPrize(), PRIZE_LADDER[19]);
});

test("Ajudas (50:50, Público e Telefonema) respeitam estado, unicidade e opções eliminadas", () => {
  const engine = new QuizEngine(QUESTIONS, { mode: "classic", rng: createDeterministicRng(13) });
  const q = engine.getCurrentQuestion();

  // 50:50 remove exatamente 2 incorretas e nunca a correta
  const fifty = engine.useFiftyFifty();
  assert.equal(fifty.used, true);
  assert.equal(fifty.eliminated.length, 2);
  assert.equal(fifty.eliminated.includes(q.correta), false);

  // Segunda chamada ao 50:50 é recusada
  assert.equal(engine.useFiftyFifty().used, false);

  // Não permite responder a uma opção eliminada
  const eliminatedAnswer = engine.answer(fifty.eliminated[0]);
  assert.equal(eliminatedAnswer.accepted, false);

  // Ajuda do Público dá 0% às opções eliminadas pelo 50:50 e soma exatamente 100%
  const audience = engine.useAudience();
  assert.equal(audience.used, true);
  assert.equal(audience.percentages.reduce((a, b) => a + b, 0), 100);
  for (const idx of fifty.eliminated) {
    assert.equal(audience.percentages[idx], 0);
  }
  assert.equal(engine.useAudience().used, false);

  // Responder bloqueia a ajuda restante (Telefonema)
  engine.answer(q.correta);
  assert.equal(engine.usePhoneFriend().used, false);

  // Na próxima pergunta o Telefonema volta a estar disponível
  engine.nextQuestion();
  const phone = engine.usePhoneFriend();
  assert.equal(phone.used, true);
  assert.ok(phone.hint.length > 10);
  assert.ok(phone.contact.name.length > 0);
  assert.equal(engine.usePhoneFriend().used, false);
});

test("Modo Contra-Relógio atualiza pontuação, série e bónus/penalização de tempo", () => {
  const engine = new QuizEngine(QUESTIONS, { mode: "timeattack", rng: createDeterministicRng(21) });
  assert.equal(engine.getState().timeLeft, 60);
  assert.equal(engine.useFiftyFifty().used, false);

  // Tique-taque reduz 1s
  engine.tick();
  assert.equal(engine.getState().timeLeft, 59);

  // Acerto dá +3s e soma pontos
  const q1 = engine.getCurrentQuestion();
  const r1 = engine.answer(q1.correta);
  assert.equal(r1.isCorrect, true);
  assert.equal(engine.getState().timeLeft, 62);
  assert.ok(engine.getState().points > 0);
  assert.equal(engine.getState().streak, 1);

  engine.nextQuestion();

  // Erro retira 5s e zera série
  const q2 = engine.getCurrentQuestion();
  const r2 = engine.answer((q2.correta + 1) % 4);
  assert.equal(r2.isCorrect, false);
  assert.equal(engine.getState().timeLeft, 57);
  assert.equal(engine.getState().streak, 0);
});
