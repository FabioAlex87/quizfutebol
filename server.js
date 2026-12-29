const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = __dirname;
const DEFAULT_HOST = process.env.HOST || "127.0.0.1";
const DEFAULT_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

function resolveSafePath(urlPath) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  } catch (_) {
    return null;
  }

  if (cleanPath === "/" || cleanPath === "") {
    cleanPath = "/index.html";
  }

  const resolved = path.resolve(ROOT_DIR, "." + cleanPath);
  const rootPrefix = ROOT_DIR.endsWith(path.sep) ? ROOT_DIR : ROOT_DIR + path.sep;
  if (resolved !== ROOT_DIR && !resolved.startsWith(rootPrefix)) {
    return null;
  }

  // Bloqueia acesso a pastas ocultas (ex.: .git) e ficheiros de servidor/testes
  const rel = path.relative(ROOT_DIR, resolved);
  const firstSegment = rel.split(path.sep)[0];
  if (
    firstSegment.startsWith(".") ||
    firstSegment === "tests" ||
    firstSegment === "scripts" ||
    rel === "server.js" ||
    rel === "package.json"
  ) {
    return null;
  }

  return resolved;
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Método não permitido");
      return;
    }

    const filePath = resolveSafePath(req.url || "/");
    if (!filePath) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Acesso negado");
      return;
    }

    fs.stat(filePath, (statErr, stats) => {
      if (statErr || !stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Ficheiro não encontrado");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";

      res.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": "no-cache"
      });

      if (req.method === "HEAD") {
        res.end();
        return;
      }

      const stream = fs.createReadStream(filePath);
      stream.on("error", () => {
        if (!res.headersSent) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        }
        res.end("Erro interno ao ler ficheiro");
      });
      stream.pipe(res);
    });
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(DEFAULT_PORT, DEFAULT_HOST, () => {
    console.log(`Quiz Futebol a correr localmente em http://${DEFAULT_HOST}:${DEFAULT_PORT}`);
    console.log("Prime Ctrl+C para terminar.");
  });
}

module.exports = { createServer, resolveSafePath };
