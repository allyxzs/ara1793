import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACCENT, DEMO, FIELDS, chartSvg, parseItems, score, summarize, verdict } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";

test("demo ranked", () => {
  const s = summarize(DEMO);
  assert.equal(s.count, 4);
  assert.equal(s.best, s.items[0].name);
  assert.ok(s.items[0].score >= s.items[s.count - 1].score);
});
test("score bounds", () => {
  assert.ok(score(FIELDS.map(() => 0)) >= 0);
  assert.ok(score(FIELDS.map(() => 9999)) <= 100);
});
test("empty rejected", () => assert.throws(() => summarize([])));
test("negative rejected", () => assert.throws(() => summarize([{ name: "x", vals: FIELDS.map(() => -1) }])));
test("parse example", () => {
  const items = parseItems(readFileSync("exemplo/exemplo.json", "utf8"));
  assert.equal(items.length, 4);
});
test("parse garbage rejected", () => assert.throws(() => parseItems("hello")));
test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes(ACCENT));
});
test("verdicts trilingual", () => {
  for (const sc of [90, 55, 10]) {
    assert.notEqual(verdict(sc, "en"), verdict(sc, "pt"));
    assert.notEqual(verdict(sc, "en"), verdict(sc, "es"));
  }
});
test("page trilingual", () => {
  for (const lg of ['"en": {', '"pt": {', '"es": {']) assert.ok(PAGE.includes(lg), lg);
  assert.ok(PAGE.includes("localStorage") && PAGE.includes("data-lang"));
  assert.ok(PAGE.split('"sub":').length - 1 >= 3, "sub");
  assert.ok(PAGE.split('"demo":').length - 1 >= 3, "demo");
  assert.ok(PAGE.split('"run":').length - 1 >= 3, "run");
  assert.ok(PAGE.split('"input":').length - 1 >= 3, "input");
  assert.ok(PAGE.split('"results":').length - 1 >= 3, "results");
  assert.ok(PAGE.split('"score":').length - 1 >= 3, "score");
  assert.ok(PAGE.split('"average":').length - 1 >= 3, "average");
  assert.ok(PAGE.split('"best":').length - 1 >= 3, "best");
  assert.ok(PAGE.split('"items":').length - 1 >= 3, "items");
  assert.ok(PAGE.split('"empty":').length - 1 >= 3, "empty");
  assert.ok(PAGE.split('"footer":').length - 1 >= 3, "footer");
  assert.ok(PAGE.split('"hero":').length - 1 >= 3, "hero");
  assert.ok(PAGE.split('"title":').length - 1 >= 3, "title");
  assert.ok(PAGE.split('"slogan":').length - 1 >= 3, "slogan");
});
test("readmes exist and link", () => {
  const en = readFileSync("README.md", "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(readFileSync("README.pt-BR.md", "utf8").includes("README.md"));
  assert.ok(readFileSync("README.es.md", "utf8").includes("README.md"));
});
