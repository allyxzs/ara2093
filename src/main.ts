// main.ts — CLI: demo | league <robos.json> | grafico | serve | --version
import { readFileSync } from "node:fs";
import { demoRobots, league } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { criarServidor, PORTA_PADRAO, VERSAO } from "./servidor.ts";
const args = process.argv.slice(2).filter((a, i, arr) => a !== "--lang" && arr[i - 1] !== "--lang");
const cmd = args[0];
try {
  if (cmd === "--version" || cmd === "version") console.log(`ara2093 ${VERSAO}`);
  else if (cmd === "demo") console.log(JSON.stringify(league(demoRobots()), null, 2));
  else if (cmd === "league") {
    if (!args[1]) throw new Error("league needs a JSON file");
    const body = JSON.parse(readFileSync(args[1], "utf-8"));
    console.log(JSON.stringify(league(body.robots), null, 2));
  } else if (cmd === "grafico") process.stdout.write(chartSvg(league(demoRobots())));
  else if (cmd === "serve") {
    criarServidor().listen(PORTA_PADRAO, "127.0.0.1", () =>
      console.log(`ARA 2093 at http://127.0.0.1:${PORTA_PADRAO}`));
  } else {
    console.log("ara2093 — Future Sports with Robots Lab " + VERSAO);
    console.log("usage: ara2093 demo | league <robos.json> | grafico | serve | --version");
    if (cmd) process.exit(2);
  }
} catch (e) {
  console.error("error:", e instanceof Error ? e.message : String(e));
  process.exit(1);
}
