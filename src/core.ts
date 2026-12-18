// ARA 1793 Sports Photography Planner — sports photo positions, settings and shot list planner. Zero dependencies.
export const PORT = 17930;
export const ACCENT = "#f472b6";
export const FIELDS = [{"key": "priority", "max": 10, "invert": false, "weight": 0.4}, {"key": "light", "max": 10, "invert": false, "weight": 0.3}, {"key": "access", "max": 10, "invert": false, "weight": 0.3}];
export const VERDICTS = [["Must-shoot position", "Posição obrigatória", "Posición obligatoria"], ["Good coverage", "Boa cobertura", "Buena cobertura"], ["Nice if time allows", "Se sobrar tempo", "Si sobra tiempo"]];
export interface Item { name: string; vals: number[] }
export function score(vals: number[]): number {
  let s = 0;
  FIELDS.forEach((f, i) => {
    let v = Math.max(0, Math.min(vals[i] ?? 0, f.max)) / f.max;
    if (f.invert) v = 1 - v;
    s += f.weight * v;
  });
  return Math.round(s * 10000) / 100;
}
export function verdict(sc: number, lang: string): string {
  const v = VERDICTS[sc >= 70 ? 0 : sc >= 45 ? 1 : 2];
  return lang === "pt" ? v[1] : lang === "es" ? v[2] : v[0];
}
export function summarize(items: Item[]) {
  if (!items.length) throw new Error("items must not be empty");
  const totals: Record<string, number> = {};
  const rows = items.map((it) => {
    if (!it.name || it.vals.length !== FIELDS.length || it.vals.some((v) => !(v >= 0)))
      throw new Error("item " + it.name + " needs a name and non-negative numeric fields");
    FIELDS.forEach((f, i) => { totals[f.key] = Math.round(((totals[f.key] ?? 0) + it.vals[i]) * 100) / 100; });
    const sc = score(it.vals);
    return { name: it.name, score: sc, verdict: verdict(sc, "en") };
  }).sort((x, y) => y.score - x.score);
  const average = Math.round((rows.reduce((t, r) => t + r.score, 0) / rows.length) * 100) / 100;
  return { count: rows.length, average, best: rows[0].name, items: rows, totals };
}
export const DEMO: Item[] = [{"name": "Corner flag low angle", "vals": [9, 7, 8]}, {"name": "Bench reaction", "vals": [8, 6, 5]}, {"name": "Finish-line head-on", "vals": [10, 8, 6]}, {"name": "Crowd wide shot", "vals": [6, 9, 9]}];
export function parseItems(text: string): Item[] {
  const raw = JSON.parse(text);
  if (!raw || !Array.isArray(raw.items) || !raw.items.length) throw new Error("no items found in JSON");
  return raw.items.map((m: any) => {
    if (typeof m.name !== "string") throw new Error("item missing name");
    const vals = FIELDS.map((f) => {
      if (typeof m[f.key] !== "number") throw new Error("item " + m.name + " missing numeric field " + f.key);
      return m[f.key];
    });
    return { name: m.name, vals };
  });
}
export function chartSvg(): string {
  const s = summarize(DEMO);
  const h = 90 + s.items.length * 56;
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="' + h + '" viewBox="0 0 640 ' + h + '"><rect width="640" height="' + h + '" fill="#0b1020"/><text x="24" y="40" fill="#ffffff" font-size="22" font-weight="800">ARA 1793 — Sports Photography Planner</text>\n';
  s.items.forEach((r, i) => {
    const y = 70 + i * 56;
    out += '<text x="24" y="' + (y + 18) + '" fill="#e5e7eb" font-size="16">' + r.name + '</text><rect x="24" y="' + (y + 26) + '" width="520" height="16" rx="8" fill="#ffffff22"/><rect x="24" y="' + (y + 26) + '" width="' + Math.trunc(r.score * 5.2) + '" height="16" rx="8" fill="' + ACCENT + '"/><text x="556" y="' + (y + 40) + '" fill="' + ACCENT + '" font-size="17" font-weight="700">' + r.score.toFixed(2) + '</text>\n';
  });
  return out + "</svg>\n";
}
