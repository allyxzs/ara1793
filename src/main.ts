import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { ACCENT, DEMO, PORT, chartSvg, parseItems, summarize, verdict } from "./core.ts";
import { PAGE } from "./pagina.ts";
void ACCENT;
const args = process.argv.slice(2);
const li = args.indexOf("--lang");
const lang = li >= 0 ? args[li + 1] : "en";
function show(items: typeof DEMO): void {
  const titles: Record<string, string> = {
    en: "ARA 1793 — Sports Photography Planner (demo, 2026-12-18)",
    pt: "ARA 1793 — Planejador de Fotografia Esportiva (demo, 2026-12-18)",
    es: "ARA 1793 — Planificador de Fotografía Deportiva (demo, 2026-12-18)",
  };
  const s = summarize(items);
  console.log(titles[lang] ?? titles.en);
  for (const r of s.items) console.log("- " + r.name.padEnd(28) + r.score.toFixed(2).padStart(6) + "  " + verdict(r.score, lang));
  console.log(s.count + " items · average " + s.average.toFixed(2) + " · best " + s.best);
}
function serve(): void {
  createServer((req, res) => {
    const send = (code: number, type: string, body: string) => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.url === "/") return send(200, "text/html; charset=utf-8", PAGE);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1793", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(summarize(DEMO)));
    if (req.url === "/api/plan" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(summarize(parseItems(body)))); }
        catch (e: any) { send(400, "application/json", JSON.stringify({ error: String(e.message ?? e) })); }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  }).listen(PORT, "127.0.0.1", () => console.log("ARA 1793 Sports Photography Planner at http://127.0.0.1:" + PORT));
}
try {
  if (args[0] === "--version" || args[0] === "version") console.log("ara1793 1.0.0");
  else if (args[0] === "demo") show(DEMO);
  else if (args[0] === "plan") show(parseItems(readFileSync(args[1], "utf8")));
  else if (args[0] === "grafico") { if (args[1]) writeFileSync(args[1], chartSvg()); else process.stdout.write(chartSvg()); }
  else if (args[0] === "serve") serve();
  else console.log("usage: demo [--lang en|pt|es] | plan <file.json> | grafico [path] | serve | --version");
} catch (e: any) { console.error("error: " + (e.message ?? e)); process.exit(2); }
