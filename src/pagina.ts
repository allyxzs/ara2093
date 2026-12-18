// pagina.ts — trilingual dark arena page (EN default, PT/ES, localStorage).
export const paginaHtml = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Future Sports with Robots Lab · ARA 2093</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:#160a12;color:#f4f4f5}
.wrap{max-width:1180px;margin:0 auto;padding:28px 20px 48px}
.top{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-block;padding:6px 14px;border:1px solid #f472b666;border-radius:999px;color:#f472b6;font-size:13px;letter-spacing:.12em}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button{background:#ffffff14;color:#e4e4e7;border:1px solid #ffffff2a;border-radius:999px;padding:7px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:#f472b6;color:#18181b;border-color:#f472b6}
h1{font-size:clamp(30px,5vw,54px);margin:14px 0 6px;line-height:1.05}h1 em{color:#f472b6;font-style:normal}
.sub{color:#c9c9d1;max-width:720px;font-size:17px;line-height:1.5}
.hero{margin:24px 0;border:1px solid #ffffff1f;border-radius:20px;background:linear-gradient(135deg,#ffffff14,#ffffff05);backdrop-filter:blur(10px);padding:22px;overflow:hidden}
.hero svg{width:100%;height:auto;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:18px}
.card{background:#ffffff0d;border:1px solid #ffffff1c;border-radius:20px;padding:20px;backdrop-filter:blur(8px)}
label{font-weight:700;display:block;margin-bottom:10px}
textarea{width:100%;min-height:210px;background:#00000055;color:#fafafa;border:1px solid #ffffff2a;border-radius:14px;padding:14px;font-family:ui-monospace,monospace;font-size:13px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.btns button{border:0;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;background:#f472b6;color:#18181b}
.btns button.ghost{background:#ffffff14;color:#fafafa;border:1px solid #ffffff2a}
.big{font-size:76px;font-weight:900;color:#f472b6;line-height:1}
.row{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding:11px 0;border-bottom:1px solid #ffffff14}
.row b{color:#f472b6}.muted{color:#a1a1aa;font-size:14px}
.flag{background:#f472b622;border:1px solid #f472b655;border-radius:12px;padding:10px 14px;margin-top:10px}
footer{color:#8b8b95;margin-top:30px;font-size:14px;line-height:1.6}
@keyframes pulse{0%,100%{opacity:.45}50%{opacity:1}}.pulse{animation:pulse 2.4s ease-in-out infinite}
</style></head><body><div class="wrap">
<div class="top"><span class="pill">ARA 2093 · 127.0.0.1:20930</span>
<div class="langs" role="group" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></div></div>
<h1>Future Sports <em>with Robots</em> Lab</h1><p class="sub" data-i18n="subtitle"></p>
<section class="hero"><div class="muted" data-i18n="heroLabel"></div><svg viewBox="0 0 900 210" role="img" aria-label="robot league arena"><ellipse cx="450" cy="105" rx="390" ry="88" fill="none" stroke="#f472b6" stroke-width="4"/><ellipse cx="450" cy="105" rx="130" ry="40" fill="none" stroke="#ffffff55" stroke-width="3"/><line x1="450" y1="17" x2="450" y2="193" stroke="#ffffff33"/><g class="pulse"><rect x="116" y="46" width="68" height="48" rx="12" fill="#f472b6"/><circle cx="138" cy="66" r="6" fill="#160a12"/><circle cx="162" cy="66" r="6" fill="#160a12"/><rect x="136" y="80" width="28" height="5" rx="2" fill="#160a12"/></g><g class="pulse"><rect x="266" y="126" width="68" height="48" rx="12" fill="#f472b6"/><circle cx="288" cy="146" r="6" fill="#160a12"/><circle cx="312" cy="146" r="6" fill="#160a12"/><rect x="286" y="160" width="28" height="5" rx="2" fill="#160a12"/></g><g class="pulse"><rect x="416" y="36" width="68" height="48" rx="12" fill="#f472b6"/><circle cx="438" cy="56" r="6" fill="#160a12"/><circle cx="462" cy="56" r="6" fill="#160a12"/><rect x="436" y="70" width="28" height="5" rx="2" fill="#160a12"/></g><g class="pulse"><rect x="566" y="126" width="68" height="48" rx="12" fill="#f472b6"/><circle cx="588" cy="146" r="6" fill="#160a12"/><circle cx="612" cy="146" r="6" fill="#160a12"/><rect x="586" y="160" width="28" height="5" rx="2" fill="#160a12"/></g><g class="pulse"><rect x="716" y="46" width="68" height="48" rx="12" fill="#f472b6"/><circle cx="738" cy="66" r="6" fill="#160a12"/><circle cx="762" cy="66" r="6" fill="#160a12"/><rect x="736" y="80" width="28" height="5" rx="2" fill="#160a12"/></g></svg></section>
<div class="grid">
<section class="card"><label for="inp" data-i18n="inputLabel"></label>
<textarea id="inp" spellcheck="false">{
  "robots": [
    {
      "name": "Bolt-9",
      "speed": 92,
      "agility": 85,
      "durability": 70,
      "battery": 64,
      "safety": 88
    },
    {
      "name": "Tortoise Titan",
      "speed": 45,
      "agility": 50,
      "durability": 98,
      "battery": 90,
      "safety": 95
    }
  ]
}</textarea>
<div class="btns"><button id="run" data-i18n="run"></button>
<button id="demo" class="ghost" data-i18n="demo"></button></div>
<p class="muted" data-i18n="hint"></p></section>
<section class="card"><label data-i18n="results"></label>
<div class="big" id="score">–</div><div class="muted" data-i18n="scoreLabel"></div>
<div id="rows"></div><div id="flags"></div><p class="muted" id="msg"></p></section>
</div><footer data-i18n="footer"></footer></div>
<script>
const I18N = /*I18N*/{
 "en": {
  "subtitle": "A local lab for robot leagues, exoskeleton sports and brand-new games — power, agility and a hard safety gate before kickoff.",
  "heroLabel": "Robot league arena · power score, safety gate at 60, battery watch",
  "inputLabel": "League JSON (robots)",
  "run": "Run league",
  "demo": "Load demo",
  "hint": "speed/agility/durability/battery/safety, all 0–100. Safety under 60 halves the score.",
  "results": "League table",
  "scoreLabel": "league score / 100",
  "noFlags": "Every robot passes the safety gate.",
  "done": "League computed locally.",
  "error": "Could not run league",
  "footer": "Local-first: nothing leaves 127.0.0.1. Scores are a lab heuristic, not a safety certification."
 },
 "pt": {
  "subtitle": "Um laboratório local para ligas de robôs, esportes com exoesqueleto e jogos novos — potência, agilidade e um portão de segurança rígido antes do apito.",
  "heroLabel": "Arena da liga robótica · nota de potência, portão de segurança em 60, olho na bateria",
  "inputLabel": "JSON da liga (robôs)",
  "run": "Rodar liga",
  "demo": "Carregar demo",
  "hint": "speed/agility/durability/battery/safety, todos 0–100. Segurança abaixo de 60 corta a nota pela metade.",
  "results": "Tabela da liga",
  "scoreLabel": "nota da liga / 100",
  "noFlags": "Todos os robôs passam no portão de segurança.",
  "done": "Liga calculada localmente.",
  "error": "Não foi possível rodar a liga",
  "footer": "Local primeiro: nada sai de 127.0.0.1. As notas são heurística de laboratório, não certificação de segurança."
 },
 "es": {
  "subtitle": "Un laboratorio local para ligas de robots, deportes con exoesqueleto y juegos nuevos — potencia, agilidad y una puerta de seguridad estricta antes del silbato.",
  "heroLabel": "Arena de la liga robótica · nota de potencia, puerta de seguridad en 60, ojo en la batería",
  "inputLabel": "JSON de la liga (robots)",
  "run": "Jugar liga",
  "demo": "Cargar demo",
  "hint": "speed/agility/durability/battery/safety, todos 0–100. Seguridad bajo 60 reduce la nota a la mitad.",
  "results": "Tabla de la liga",
  "scoreLabel": "nota de la liga / 100",
  "noFlags": "Todos los robots pasan la puerta de seguridad.",
  "done": "Liga calculada localmente.",
  "error": "No se pudo jugar la liga",
  "footer": "Local primero: nada sale de 127.0.0.1. Las notas son heurística de laboratorio, no certificación de seguridad."
 }
}/*/I18N*/;
let lang = localStorage.getItem("ara2093-lang") || "en";
if (!I18N[lang]) lang = "en";
function t(k) { return I18N[lang][k] || k; }
function apply() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el) { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach(function(b) { b.classList.toggle("on", b.dataset.lang === lang); });
}
document.querySelectorAll("[data-lang]").forEach(function(b) {
  b.addEventListener("click", function() { lang = b.dataset.lang; localStorage.setItem("ara2093-lang", lang); apply(); });
});
function render(data) {
  document.getElementById("score").textContent = Number(data.score).toFixed(1);
  document.getElementById("rows").innerHTML = (data.items || []).map(function(it) {
    return '<div class="row"><span>' + it.name + '<br><span class="muted">' + it.detail + '</span></span><b>' + Number(it.score).toFixed(1) + '</b></div>';
  }).join("");
  document.getElementById("flags").innerHTML = (data.flags || []).map(function(f) {
    return '<div class="flag">⚠ ' + f + '</div>';
  }).join("") || '<div class="flag">✓ ' + t("noFlags") + '</div>';
  document.getElementById("msg").textContent = t("done");
}
async function call(url, opts) {
  try { const r = await fetch(url, opts); const data = await r.json();
    if (!r.ok) throw new Error(data.error || r.status); render(data);
  } catch (e) { document.getElementById("msg").textContent = t("error") + ": " + e.message; }
}
document.getElementById("run").addEventListener("click", function() {
  let body; try { body = JSON.parse(document.getElementById("inp").value); }
  catch (e) { document.getElementById("msg").textContent = t("error") + ": JSON"; return; }
  call("/api/league", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
});
document.getElementById("demo").addEventListener("click", function() { call("/api/demo"); });
apply(); call("/api/demo");
</script></body></html>`;
