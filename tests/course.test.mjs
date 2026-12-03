import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logic = require(path.join(root, "logic.js"));

function loadScripts() {
  const sandbox = { globalThis: {}, console };
  sandbox.globalThis = sandbox;
  const files = [
    "curriculum/objectives.js",
    "curriculum/stage1.js",
    "curriculum/stage2.js",
    "curriculum/stage3.js",
    "curriculum/stage4a.js",
    "curriculum/stage4b.js",
    "curriculum/stage4c.js",
    "curriculum/stage4d.js",
    "curriculum/stage5.js"
  ];
  for (const file of files) {
    const code = readFileSync(path.join(root, file), "utf8");
    vm.runInNewContext(code, sandbox, { filename: file });
  }
  return { trails: sandbox.PTWTrails, objectives: sandbox.PTWObjectives, pedagogy: new Set(sandbox.PTWPedagogy) };
}

const { trails, objectives, pedagogy } = loadScripts();

function indexOfConcept(id) {
  let at = -1;
  trails.forEach(function (trail, ti) {
    trail.steps.forEach(function (step, si) {
      if ((step.concepts || []).includes(id) && at === -1) at = ti * 100 + si;
    });
  });
  return at;
}

test("course has a continuous seed chain and five stages", () => {
  assert.ok(trails.length >= 8);
  const stages = new Set(trails.map((t) => t.stage));
  for (const n of [1, 2, 3, 4, 5]) assert.ok(stages.has(n), "missing stage " + n);
  assert.match(trails[0].seed, /recognize every word/i);
  for (let i = 0; i < trails.length - 1; i += 1) {
    assert.equal(trails[i].nextSeed, trails[i + 1].seed, trails[i].id + " does not hand its question to the next trail");
  }
});

test("every step is teachable and capped at two new concepts", () => {
  const seen = new Set();
  for (const trail of trails) {
    assert.equal(trail.findings.length, trail.steps.length, trail.id + " findings");
    assert.ok(trail.seed && trail.nextSeed && trail.endTitle);
    trail.steps.forEach(function (step, index) {
      assert.ok(step.bridge && step.bridge.length > 40, step.id + " bridge");
      assert.ok(!/^why this had to grow$/i.test(step.bridgeTitle || ""), step.id);
      assert.ok(step.tasks && step.tasks.length >= 2, step.id + " needs a transfer task");
      assert.ok(step.name && step.name.body && step.name.body.length > 40, step.id);
      assert.ok(step.exit && step.exit.length > 20, step.id);
      const fresh = (step.concepts || []).filter((id) => !seen.has(id));
      assert.ok(fresh.length <= 2, step.id + " introduces " + fresh.join(", "));
      (step.concepts || []).forEach((id) => seen.add(id));
      if (!(step.concepts || []).length) assert.ok(step.reviewOf && step.reviewOf.length, step.id + " empty concepts");
      step.tasks.forEach(function (task, ti) {
        if (task.kind === "choice" || task.kind === "picture") {
          assert.ok(task.options.some((o) => o.ok), step.id + " task " + ti);
          assert.ok(task.options.some((o) => !o.ok), step.id + " task " + ti + " counterexample");
          task.options.forEach(function (opt) {
            assert.ok(opt.say && opt.say.length >= 20, step.id + " thin feedback");
          });
        }
        if (task.kind === "mark") {
          assert.ok(task.expect && task.expect.length);
          assert.ok(task.hint && task.okSay);
        }
        if (task.kind === "order") {
          assert.ok(!logic.sameList(task.items.map((item) => item.id), task.correct), step.id + " order starts solved");
          assert.equal(task.correct.length, task.items.length);
        }
        if (task.kind === "classify") {
          assert.ok(task.bins.length >= 2);
          task.items.forEach((item) => assert.ok(task.bins.some((bin) => bin.id === item.bin)));
        }
        if (task.kind === "write") {
          assert.ok(task.reference && task.rubric && task.rubric.length >= 3);
          assert.ok(task.minWords >= 12);
        }
        if (task.kind === "log") {
          const words = logic.wordCount(task.passage);
          assert.equal(words, task.wordCount, step.id + " word count " + words);
          task.questions.forEach((q) => assert.ok(q.options.some((o) => o.ok) && q.options.some((o) => !o.ok)));
        }
      });
    });
  }
});

test("objectives are covered in prerequisite order", () => {
  const ids = new Set();
  for (const trail of trails) {
    for (const step of trail.steps) {
      for (const id of step.concepts || []) ids.add(id);
    }
  }
  for (const objective of objectives) {
    assert.ok(ids.has(objective.id), "missing objective " + objective.id);
    const at = indexOfConcept(objective.id);
    for (const need of objective.after || []) {
      const earlier = indexOfConcept(need);
      assert.ok(earlier !== -1, objective.id + " missing prereq " + need);
      assert.ok(earlier <= at, objective.id + " arrives before " + need);
    }
  }
  for (const id of ids) {
    const known = objectives.some((o) => o.id === id) || pedagogy.has(id);
    assert.ok(known, "unexpected concept " + id);
  }
});

test("known wrong definitions are not taught", () => {
  const blob = JSON.stringify(trails);
  const banned = [
    "Accuracy is catching the job",
    "same score",
    "same mechanism",
    "Five names, one machine",
    "lists sometimes file that case as personification"
  ];
  for (const phrase of banned) assert.equal(blob.includes(phrase), false, phrase);
  assert.match(blob, /AABBA/);
  assert.match(blob, /not free verse|not a free verse|does not keep a set meter/i);
  assert.match(blob, /iambic pentameter/);
  assert.match(blob, /verbal irony/i);
  assert.match(blob, /situational irony/i);
  assert.match(blob, /dramatic irony/i);
});

test("interaction logic locks, retries, and unlocks in order", () => {
  const state0 = logic.freshState();
  let state = logic.begin(state0, trails);
  assert.equal(state.phase, "play");
  assert.equal(state.trail, 0);
  assert.equal(state.step, 0);
  const step = trails[0].steps[0];
  const wrong = step.tasks[0].options.findIndex((o) => !o.ok);
  const right = step.tasks[0].options.findIndex((o) => o.ok);
  state = logic.answerChoice(state, trails, 0, wrong);
  assert.equal(logic.allSolved(state, step), false);
  const stuck = logic.goNext(state, trails);
  assert.equal(stuck.step, 0);
  state = logic.answerChoice(state, trails, 0, right);
  assert.equal(logic.isSolved(state, 0), true);
  assert.equal(logic.visibleCount(state, step) >= 2, true);
  const second = step.tasks[1].options.findIndex((o) => o.ok);
  state = logic.answerChoice(state, trails, 1, second);
  state = logic.goNext(state, trails);
  assert.equal(state.step, 1);
  state = logic.goBack(state);
  assert.equal(state.step, 0);
  assert.equal(logic.isSolved(state, 0), true);

  let markAt = null;
  trails.forEach(function (trail, ti) {
    trail.steps.forEach(function (step, si) {
      step.tasks.forEach(function (task, idx) {
        if (!markAt && task.kind === "mark") markAt = { ti, si, idx, task };
      });
    });
  });
  state.trail = markAt.ti;
  state.step = markAt.si;
  state = logic.checkMark(state, trails, markAt.idx);
  assert.equal(logic.isSolved(state, markAt.idx), false);
  for (const n of markAt.task.expect) state = logic.toggleMark(state, trails, markAt.idx, n);
  state = logic.checkMark(state, trails, markAt.idx);
  assert.equal(logic.isSolved(state, markAt.idx), true);

  let cursor = logic.freshState();
  const refused = logic.finish(cursor, trails);
  assert.equal(refused.phase, "home");
  cursor = logic.begin(cursor, trails);
  while (cursor.trail === 0 && cursor.phase === "play") {
    const current = trails[cursor.trail].steps[cursor.step];
    current.tasks.forEach(function (task, idx) {
      if (task.kind === "choice" || task.kind === "picture") {
        cursor = logic.answerChoice(cursor, trails, idx, task.options.findIndex((o) => o.ok));
      }
    });
    const last = cursor.step === trails[0].steps.length - 1;
    cursor = last ? logic.finish(cursor, trails) : logic.goNext(cursor, trails);
  }
  assert.equal(cursor.phase, "map");
  assert.equal(cursor.unlocked, 1);
  cursor = logic.openNext(cursor, trails);
  assert.equal(cursor.trail, 1);
  assert.equal(cursor.step, 0);
});

test("classify, order, write, and log do not unlock early", () => {
  function find(kind) {
    for (let ti = 0; ti < trails.length; ti += 1) {
      for (let si = 0; si < trails[ti].steps.length; si += 1) {
        const idx = trails[ti].steps[si].tasks.findIndex((t) => t.kind === kind);
        if (idx !== -1) return { ti, si, idx, task: trails[ti].steps[si].tasks[idx] };
      }
    }
    return null;
  }
  const order = find("order");
  let state = logic.freshState();
  state.phase = "play";
  state.trail = order.ti;
  state.step = order.si;
  state.inProgress = true;
  state = logic.checkOrder(state, trails, order.idx);
  assert.equal(logic.isSolved(state, order.idx), false);
  state.order[logic.taskKey(state, order.idx)] = order.task.correct.slice();
  state = logic.checkOrder(state, trails, order.idx);
  assert.equal(logic.isSolved(state, order.idx), true);

  const classify = find("classify");
  state = logic.freshState();
  state.trail = classify.ti;
  state.step = classify.si;
  state = logic.checkClassify(state, trails, classify.idx);
  assert.equal(logic.isSolved(state, classify.idx), false);
  for (const item of classify.task.items) state = logic.assignBin(state, trails, classify.idx, item.id, item.bin);
  state = logic.checkClassify(state, trails, classify.idx);
  assert.equal(logic.isSolved(state, classify.idx), true);

  const write = find("write");
  state = logic.freshState();
  state.trail = write.ti;
  state.step = write.si;
  state = logic.setDraft(state, write.idx, "Too short.", write.task.minWords);
  state = logic.revealReference(state, trails, write.idx);
  assert.equal(state.revealed[logic.taskKey(state, write.idx)], undefined);
  state = logic.setDraft(state, write.idx, "Priya paid the forty-cent fine at the desk, and then she took the book home before the library closed for the night.", write.task.minWords);
  state = logic.revealReference(state, trails, write.idx);
  state = logic.acceptDraft(state, trails, write.idx);
  assert.equal(logic.isSolved(state, write.idx), true);

  const log = find("log");
  state = logic.freshState();
  state.trail = log.ti;
  state.step = log.si;
  log.task.questions.forEach(function (question, qi) {
    const right = question.options.findIndex((o) => o.ok);
    state = logic.answerLog(state, trails, log.idx, qi, right);
  });
  assert.equal(logic.isSolved(state, log.idx), false);
  state = logic.setLogField(state, trails, log.idx, "seconds", "40");
  state = logic.setLogField(state, trails, log.idx, "errors", "0");
  assert.equal(logic.isSolved(state, log.idx), true);
  assert.equal(logic.wordsPerMinute(log.task.wordCount, 40) > 0, true);
});

test("a finished trail does not open a trail beyond the next question", () => {
  let state = logic.freshState();
  state.unlocked = 2;
  state.trail = 0;
  state.phase = "map";
  const skipped = logic.openNext(state, trails);
  assert.equal(skipped.trail, 0);
  state.trail = 1;
  const opened = logic.openNext(state, trails);
  assert.equal(opened.trail, 2);
  assert.equal(opened.phase, "play");
});
