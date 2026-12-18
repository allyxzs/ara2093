import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demoRobots, league, power, robotScore, SAFETY_GATE } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";
import { criarServidor } from "../src/servidor.ts";
import { paginaHtml } from "../src/pagina.ts";

test("demo score and table", () => {
  const r = league(demoRobots());
  assert.ok(Math.abs(r.score - 66.9) < 0.06, String(r.score));
  assert.equal(r.items.length, 4);
  assert.equal(r.summary.gated, 1);
});
test("safety gate halves score", () => {
  const base = { name: "x", speed: 90, agility: 90, durability: 90, battery: 90, safety: 90 };
  const gated = { ...base, safety: SAFETY_GATE - 1 };
  assert.ok(robotScore(gated) < robotScore(base) * 0.6);
});
test("power weights", () => {
  assert.equal(power({ name: "x", speed: 100, agility: 0, durability: 0, battery: 0, safety: 0 }), 30);
});
test("flags for gated and fragile", () => {
  const joined = league(demoRobots()).flags.join("|");
  assert.match(joined, /safety 52 under gate/);
  assert.match(joined, /fragile/);
});
test("validation", () => {
  assert.throws(() => league([]));
  assert.throws(() => league([{ name: "x", speed: 101, agility: 1, durability: 1, battery: 1, safety: 1 }]));
  assert.throws(() => league([{ name: "", speed: 1, agility: 1, durability: 1, battery: 1, safety: 1 }]));
});
test("sorted descending, champion first", () => {
  const r = league(demoRobots());
  for (let i = 1; i < r.items.length; i++) assert.ok(r.items[i - 1].score >= r.items[i].score);
  assert.notEqual(r.items[0].name, "Glass Sprinter");
});
test("chart deterministic", () => {
  const r = league(demoRobots());
  assert.equal(chartSvg(r), chartSvg(r));
  assert.match(chartSvg(r), /#f472b6/);
});
test("i18n parity and selector", () => {
  const m = paginaHtml.match(/\/\*I18N\*\/([\s\S]*?)\/\*\/I18N\*\//);
  assert.ok(m);
  const dict = JSON.parse(m[1]);
  for (const lang of ["en", "pt", "es"]) {
    assert.deepEqual(Object.keys(dict[lang]).sort(), Object.keys(dict.en).sort());
    for (const k of Object.keys(dict.en)) assert.ok(dict[lang][k].length > 0);
  }
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara2093-lang"])
    assert.ok(paginaHtml.includes(want), want);
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"])
      assert.ok(text.includes(link), f + " " + link);
  }
});
test("http health, demo and league post", async () => {
  const srv = criarServidor();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara2093", porta: 20930 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.items.length, 4);
    const post = await fetch(`http://127.0.0.1:${port}/api/league`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ robots: demoRobots().slice(0, 1) }) });
    assert.equal(post.status, 200);
    const bad = await fetch(`http://127.0.0.1:${port}/api/league`, { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify({ robots: [] }) });
    assert.equal(bad.status, 400);
  } finally { srv.close(); }
});
