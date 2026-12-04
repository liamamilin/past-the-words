import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { stages, lessons, lessonById, neighborLessons, glossary, memoryCards, diagnostic } from "../js/data/curriculum.js";
import { plotNodes } from "../js/toys/plot-architect.js";
import { createStore } from "../js/store.js";

// 1. Structure & Cognitive-First invariants
assert.equal(stages.length, 5, "Expected 5 organic stages");
assert.equal(lessons.length, 18, "Expected 18 high-density lessons");

const seenIds = new Set();
const toyTypes = new Set();
let produceCount = 0;
for (const lesson of lessons) {
  assert.ok(!seenIds.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
  seenIds.add(lesson.id);
  assert.ok(lesson.probe?.prompt && lesson.probe?.options?.length >= 2, `Missing opening probe in ${lesson.id}`);
  assert.ok(lesson.probe.options.some((o) => o.ok), `Opening probe needs a valid option in ${lesson.id}`);
  assert.ok(lesson.tension?.already && lesson.tension?.stuck && lesson.tension?.growth, `Missing Seed-Tension-Growth in ${lesson.id}`);
  assert.ok(lesson.contrasts?.length >= 2, `Need >=2 contrasts in ${lesson.id}`);
  assert.ok(lesson.toy?.type, `Missing interactive toy in ${lesson.id}`);
  toyTypes.add(lesson.toy.type);
  assert.ok(lesson.rule && lesson.anchor, `Missing rule or anchor in ${lesson.id}`);
  if (lesson.produce?.items?.length) produceCount += 1;
  assert.ok(lesson.terms?.length >= 1, `Missing bilingual terms in ${lesson.id}`);
  for (const t of lesson.terms) {
    assert.ok(t.en && t.zh && t.def, `Incomplete term in ${lesson.id}`);
  }
  assert.ok(lesson.transfer?.options?.some((o) => o.ok), `Transfer check must have a correct option in ${lesson.id}`);
  assert.ok(lesson.transfer?.repair, `Missing upstream repair in ${lesson.id}`);
  assert.ok(lesson.recall?.length >= 1, `Missing recall card in ${lesson.id}`);

  if (lesson.toy.type === "lens") {
    for (const s of lesson.toy.scenes) {
      const targets = s.targets || (s.target ? [s.target] : []);
      for (const t of targets) {
        assert.ok(s.passage.includes(t), `Lens target "${t}" not in passage of ${lesson.id}`);
      }
    }
  }
  if (lesson.toy.type === "evidence") {
    for (const c of lesson.toy.cases) {
      assert.ok(c.segments.some((seg) => seg.ok), `Evidence case has no valid segment in ${lesson.id}`);
    }
  }
  if (lesson.toy.type === "plot") {
    const validSlots = new Set(plotNodes().map((n) => n.id));
    assert.equal(lesson.toy.beats.length, validSlots.size, `Plot beats must match 5 mountain nodes in ${lesson.id}`);
    for (const b of lesson.toy.beats) assert.ok(validSlots.has(b.slot), `Invalid plot slot ${b.slot}`);
  }
  if (lesson.toy.type === "poetry") {
    for (const p of lesson.toy.poems) {
      if (p.mode === "meter") {
        assert.ok(p.syllables.length >= 6 && p.stressed.length >= 3, `Invalid meter lab in ${p.tab}`);
      } else {
        assert.equal(p.lines.length, p.scheme.length, `Poetry scheme length mismatch in ${p.tab}`);
      }
    }
  }
  if (lesson.toy.type === "venn") {
    for (const c of lesson.toy.cases) {
      assert.ok(c.items.some((it) => it.zone === "both"), `Venn case missing overlap item in ${c.tab}`);
    }
  }
}
assert.equal(toyTypes.size, 7, `Expected all 7 interactive reading toys used, got ${[...toyTypes].join(",")}`);
assert.ok(produceCount >= 3, `Expected >=3 micro-production labs, got ${produceCount}`);

// 2. Navigation helpers
assert.equal(neighborLessons(lessons[0].id).prev, null);
assert.equal(neighborLessons(lessons[lessons.length - 1].id).next, null);
assert.equal(lessonById("poetry-architecture").stageId, 5);
assert.equal(lessonById("comparing-works").stageId, 4);
assert.equal(lessonById("predicting-endings").stageId, 3);

// 3. Glossary, Memory Deck & Diagnostic
assert.ok(glossary.length >= 45, `Expected >=45 bilingual terms, got ${glossary.length}`);
assert.ok(memoryCards.length >= 18, `Expected >=18 memory cards, got ${memoryCards.length}`);
assert.equal(diagnostic.questions.length, 8, "Expected 8 checkup traps");

// 4. Store blindspot calibration
const mem = new Map();
const store = createStore({ getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v) });
store.rateMemory(memoryCards[0].id, "blindspot");
assert.equal(store.blindspotCount(memoryCards), 1);
store.rateMemory(memoryCards[0].id, "solid");
assert.equal(store.blindspotCount(memoryCards), 0);

// 5. Required files
for (const rel of ["index.html", "favicon.svg", "css/app.css", "js/app.js", "js/store.js"]) {
  assert.ok(fs.existsSync(path.resolve(rel)), `Missing required file: ${rel}`);
}

console.log(`PASS: ${stages.length} stages, ${lessons.length} lessons, ${toyTypes.size} interactive toys, ${produceCount} active-production labs, ${glossary.length} bilingual terms, ${memoryCards.length} recall cards.`);
