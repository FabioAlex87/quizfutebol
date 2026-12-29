const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.join(__dirname, "..");
const jsonPath = path.join(rootDir, "data", "questions.json");
const jsPath = path.join(rootDir, "js", "questions.js");

const questions = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

const output = `// Gerado a partir de data/questions.json para funcionar também em file:// sem erros de CORS
(function (root) {
  const CATEGORIES = {
    todas: { id: "todas", label: "Todas as Categorias", short: "Todas" },
    selecoes: { id: "selecoes", label: "Mundial & Euro", short: "Seleções" },
    champions: { id: "champions", label: "Liga dos Campeões", short: "Champions" },
    portugal: { id: "portugal", label: "Futebol Português", short: "Portugal" },
    lendas: { id: "lendas", label: "Lendas & Clubes", short: "Lendas" }
  };

  const QUESTIONS = ${JSON.stringify(questions, null, 2)};

  const api = { CATEGORIES, QUESTIONS };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.QuizData = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
`;

fs.writeFileSync(jsPath, output, "utf8");
console.log(`Sincronizadas ${questions.length} perguntas de data/questions.json para js/questions.js.`);
