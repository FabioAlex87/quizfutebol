const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const { createServer, resolveSafePath } = require("../server.js");

function request(port, urlPath, method = "GET") {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, path: urlPath, method }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("Servidor local serve index.html sem dependências externas, CSS e JSON", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const home = await request(port, "/");
    assert.equal(home.status, 200);
    assert.match(home.headers["content-type"], /text\/html/);
    assert.ok(home.body.includes("Quiz Futebol"));
    assert.equal(home.body.includes("fonts.googleapis.com"), false, "Não deve depender de fontes externas");
    assert.equal(home.body.includes("cdnjs.cloudflare.com"), false, "Não deve depender de CDNs externas");

    const css = await request(port, "/css/styles.css");
    assert.equal(css.status, 200);
    assert.match(css.headers["content-type"], /text\/css/);

    const data = await request(port, "/data/questions.json");
    assert.equal(data.status, 200);
    assert.match(data.headers["content-type"], /application\/json/);
    assert.equal(JSON.parse(data.body).length, 80);

    const missing = await request(port, "/nao-existe.js");
    assert.equal(missing.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("Servidor local bloqueia path traversal e ficheiros internos", async () => {
  assert.equal(resolveSafePath("/../etc/passwd"), null);
  assert.equal(resolveSafePath("/.git/HEAD"), null);
  assert.equal(resolveSafePath("/server.js"), null);
  assert.equal(resolveSafePath("/package.json"), null);
  assert.equal(resolveSafePath("/tests/game.test.js"), null);

  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const blocked = await request(port, "/server.js");
    assert.equal(blocked.status, 403);

    const badMethod = await request(port, "/", "POST");
    assert.equal(badMethod.status, 405);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
