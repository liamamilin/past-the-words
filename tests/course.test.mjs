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
  assert.equal(trails.length, 23);
  assert.equal(trails.reduce(function (n, trail) { return n + trail.steps.length; }, 0), 115);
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
      if (index < trail.steps.length - 1) {
        const nextStep = trail.steps[index + 1];
        assert.notEqual(nextStep.bridge, step.exit, step.id + " next bridge copies the exit");
        assert.notEqual(nextStep.bridgeTitle, step.bridgeTitle, step.id + " bridge title repeats");
        assert.ok(nextStep.bridge.length > 40 && step.exit.length > 20, step.id + " exit and next bridge");
        assert.equal(/^why this had to grow$/i.test(nextStep.bridgeTitle), false);
      }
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
          const entries = task.entries || [{ passage: task.passage, wordCount: task.wordCount, questions: task.questions }];
          assert.ok(entries.length >= 1, step.id);
          entries.forEach(function (entry) {
            assert.equal(logic.wordCount(entry.passage), entry.wordCount, step.id + " " + (entry.id || "main"));
            entry.questions.forEach((q) => assert.ok(q.options.some((o) => o.ok) && q.options.some((o) => !o.ok)));
          });
        }
        if (task.kind === "oral") {
          assert.ok(task.repeats >= 2 && task.minSeconds >= 8, step.id);
          assert.ok(task.question.options.some((o) => o.ok) && task.limit.options.some((o) => !o.ok));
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
    "lists sometimes file that case as personification",
    "A function word cannot carry the act",
    "creates a problem and answers it",
    "One mention is not a symbol",
    "you have left description"
  ];
  for (const phrase of banned) assert.equal(blob.includes(phrase), false, phrase);
  assert.match(blob, /AABBA/);
  assert.match(blob, /not free verse|not a free verse|does not keep a set meter/i);
  assert.match(blob, /iambic pentameter/);
  assert.match(blob, /automaticity/i);
  assert.match(blob, /prosody/i);
  assert.equal(/Ada is fluent/i.test(blob), false);
  assert.match(blob, /solo adaptation/i);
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
  const longDraft = "Priya paid the forty-cent fine at the desk, and then she took the book home before the library closed for the night. She had counted the coins twice on the walk. The card worked again only after the payment. She did not call the fine a lesson. She called it the reason the desk had stopped her, and the reason it then let her through.";
  state = logic.setDraft(state, write.idx, longDraft, write.task.minWords);
  state = logic.acceptDraft(state, trails, write.idx);
  assert.equal(logic.isSolved(state, write.idx), false, "word count alone must not pass a writing task");
  state = logic.revealReference(state, trails, write.idx);
  assert.equal(!!state.revealed[logic.taskKey(state, write.idx)], false);
  write.task.rubric.forEach(function (_, n) {
    state = logic.setRubric(state, trails, write.idx, n, "yes");
  });
  state = logic.revealReference(state, trails, write.idx);
  state = logic.acceptDraft(state, trails, write.idx);
  assert.equal(logic.isSolved(state, write.idx), true);
  state = logic.setRubric(state, trails, write.idx, 0, "no");
  assert.equal(logic.isSolved(state, write.idx), false);
  state = logic.setRubric(state, trails, write.idx, 0, "yes");
  assert.equal(logic.isSolved(state, write.idx), false, "an unmet line cannot be marked met until the draft changes");

  const log = find("log");
  state = logic.freshState();
  state.trail = log.ti;
  state.step = log.si;
  assert.ok(log.task.entries && log.task.entries.length >= 2, "the log keeps more than one record");
  log.task.entries.forEach(function (entry) {
    assert.equal(logic.wordCount(entry.passage), entry.wordCount, entry.id);
    entry.questions.forEach(function (question, qi) {
      const right = question.options.findIndex((o) => o.ok);
      state = logic.answerLog(state, trails, log.idx, qi, right, entry.id);
    });
    state = logic.setLogField(state, trails, log.idx, "seconds", "40", entry.id);
    state = logic.setLogField(state, trails, log.idx, "errors", "0", entry.id);
  });
  assert.equal(logic.isSolved(state, log.idx), true);
  const oral = find("oral");
  state = logic.freshState();
  state.trail = oral.ti;
  state.step = oral.si;
  state = logic.finishOral(state, trails, oral.idx, 3);
  assert.equal(logic.isSolved(state, oral.idx), false);
  state = logic.finishOral(state, trails, oral.idx, 12);
  state = logic.finishOral(state, trails, oral.idx, 11);
  oral.task.checks.forEach(function (check) {
    state.oral[logic.taskKey(state, oral.idx)].passes.forEach(function (_, p) {
      state = logic.setOralCheck(state, trails, oral.idx, p, check.id, true);
    });
  });
  const comp = oral.task.question.options.findIndex((o) => o.ok);
  const limit = oral.task.limit.options.findIndex((o) => o.ok);
  state = logic.answerOral(state, trails, oral.idx, "comp", comp);
  assert.equal(logic.isSolved(state, oral.idx), false);
  state = logic.answerOral(state, trails, oral.idx, "limit", limit);
  assert.equal(logic.isSolved(state, oral.idx), true);
  const pair = find("pair");
  state = logic.freshState();
  state.trail = pair.ti;
  state.step = pair.si;
  state = logic.setPairMode(state, pair.idx, "solo");
  const soloRight = pair.task.solo.options.findIndex((o) => o.ok);
  state = logic.answerPair(state, trails, pair.idx, soloRight);
  assert.equal(logic.isSolved(state, pair.idx), false);
  state = logic.ackSolo(state, trails, pair.idx);
  assert.equal(logic.isSolved(state, pair.idx), true);
});

test("missed-word counts are whole numbers inside the passage", () => {
  const log = findTask("log");
  const entry = log.task.entries[0];
  const total = entry.wordCount;
  assert.equal(logic.validMissedWords("", total), false);
  assert.equal(logic.validMissedWords("0", total), true);
  assert.equal(logic.validMissedWords("1", total), true);
  assert.equal(logic.validMissedWords("4", total), true);
  assert.equal(logic.validMissedWords("-1", total), false);
  assert.equal(logic.validMissedWords("1.5", total), false);
  assert.equal(logic.validMissedWords("abc", total), false);
  assert.equal(logic.validMissedWords(String(total + 1), total), false);
  assert.equal(logic.validMissedWords(String(total), total), true);
  function withErrors(errors) {
    let state = logic.freshState();
    state.trail = log.ti;
    state.step = log.si;
    log.task.entries.forEach(function (item) {
      item.questions.forEach(function (question, qi) {
        state = logic.answerLog(state, trails, log.idx, qi, question.options.findIndex((o) => o.ok), item.id);
      });
      state = logic.setLogField(state, trails, log.idx, "seconds", "40", item.id);
      state = logic.setLogField(state, trails, log.idx, "errors", item.id === entry.id ? errors : "0", item.id);
    });
    return logic.isSolved(state, log.idx);
  }
  assert.equal(withErrors(""), false);
  assert.equal(withErrors("0"), true);
  assert.equal(withErrors("1"), true);
  assert.equal(withErrors("-1"), false);
  assert.equal(withErrors("1.5"), false);
  assert.equal(withErrors("abc"), false);
  assert.equal(withErrors(String(total + 1)), false);
  const rate = logic.wordsPerMinute(total, 60);
  assert.equal(rate, total);
});

function findTask(kind) {
  for (let ti = 0; ti < trails.length; ti += 1) {
    for (let si = 0; si < trails[ti].steps.length; si += 1) {
      const idx = trails[ti].steps[si].tasks.findIndex((t) => t.kind === kind);
      if (idx !== -1) return { ti, si, idx, task: trails[ti].steps[si].tasks[idx] };
    }
  }
  return null;
}

test("coverage table matches the first teaching step", () => {
  const doc = readFileSync(path.join(root, "docs/curriculum-coverage.md"), "utf8").split("## Every tracked objective")[1];
  const loc = {};
  trails.forEach(function (trail) {
    trail.steps.forEach(function (step) {
      (step.concepts || []).forEach(function (id) {
        if (!loc[id]) loc[id] = trail.id + " / " + step.id;
      });
    });
  });
  objectives.forEach(function (objective) {
    const row = doc.split("\n").find(function (line) { return line.indexOf("| " + objective.name + " |") === 0; });
    assert.ok(row, "coverage row missing for " + objective.name);
    assert.ok(row.indexOf(loc[objective.id]) !== -1, objective.id + " table should name " + loc[objective.id] + " in " + row);
  });
});

function completeSentences(text) {
  const parts = String(text || "").match(/[^.!?]+[.!?]+/g) || [];
  return parts.filter(function (part) { return part.trim().length > 0; }).length;
}

function stepById(id) {
  for (const trail of trails) {
    for (const step of trail.steps) {
      if (step.id === id) return step;
    }
  }
  return null;
}

test("the seven writing samples are single paragraphs that meet the assignment", () => {
  const ids = ["t6s4", "t22s1", "t22s2", "t22s3", "t22s4", "t22s5", "t22s6"];
  ids.forEach(function (id) {
    const step = stepById(id);
    const task = step && step.tasks.find(function (item) { return item.kind === "write"; });
    assert.ok(task, id);
    assert.ok(logic.wordCount(task.reference) >= 40, id + " sample is under 40 words");
    assert.ok(completeSentences(task.reference) >= 5, id + " sample has fewer than five sentences");
    assert.equal(/\n/.test(task.reference), false, id + " sample is more than one paragraph");
  });
  const order = stepById("t22s5").tasks.find(function (item) { return item.kind === "write"; });
  assert.match(order.reference, /^Wash the apples/);
  assert.doesNotMatch(order.reference, /diary|power failed|at 8|at 9|at 10/i);
  assert.doesNotMatch(order.reference, /\b(she|he) (washed|ate|baked)\b/i);
});

test("the free-verse review uses the poem from the first lesson", () => {
  function poem(id) {
    const step = stepById(id);
    const task = step.tasks.find(function (item) { return item.lines && item.lines.indexOf("his true name") !== -1; });
    return task.lines;
  }
  assert.deepEqual(poem("t23s2"), poem("t19s1"));
  assert.equal(poem("t23s2").filter(function (line) { return line === "a cold fish"; }).length, 1);
});

test("path count, step count, and step ids stay fixed", () => {
  assert.equal(trails.length, 23);
  const ids = [];
  trails.forEach(function (trail) {
    trail.steps.forEach(function (step) { ids.push(step.id); });
  });
  assert.equal(ids.length, 115);
  assert.equal(new Set(ids).size, 115);
  assert.deepEqual(ids, ["t1s1","t1s2","t1s3","t1s4","t2s1","t2s2","t2s3","t2s4","t2s5","t2s6","t3s1","t3s2","t3s3","t3s4","t4s1","t4s2","t4s3","t4s4","t4s5","t5s1","t5s2","t5s3","t5s4","t5s5","t6s1","t6s2","t6s3","t6s4","t7s1","t7s2","t7s3","t7s4","t7s5","t7s6","t8s1","t8s2","t8s3","t8s4","t8s5","t8s6","t8s7","t9s1","t9s2","t9s3","t9s4","t9s5","t9s6","t10s1","t10s2","t10s3","t10s4","t10s5","t10s6","t11s1","t11s2","t11s3","t11s4","t11s5","t11s6","t12s1","t12s2","t12s3","t12s4","t12s5","t13s1","t13s2","t13s3","t13s4","t13s5","t13s6","t14s1","t14s2","t14s3","t15s1","t15s2","t15s3","t15s4","t15s5","t16s1","t16s2","t16s3","t16s4","t16s5","t16s6","t17s1","t17s2","t17s3","t18s1","t18s2","t18s3","t18s4","t18s5","t19s1","t19s2","t19s3","t19s4","t20s1","t20s2","t20s3","t20s4","t21s1","t21s2","t21s3","t21s4","t21s5","t21s6","t22s1","t22s2","t22s3","t22s4","t22s5","t22s6","t23s1","t23s2","t23s3"]);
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


test("the extended reading library includes long and attributed complete texts", () => {
  function passageText(id) {
    const step = stepById(id);
    assert.ok(step, "missing step " + id);
    return step.tasks.flatMap(function (task) {
      return (task.passages || []).map(function (passage) {
        return (passage.h || "") + "\n" + (passage.t || "");
      });
    }).join("\n");
  }

  const beavers = passageText("t5s2");
  assert.match(beavers, /What a Beaver Dam Changes/);
  assert.match(beavers, /effects depend on the stream/);

  const folktale = passageText("t13s2");
  assert.match(folktale, /The Three Billy Goats Gruff/);
  assert.match(folktale, /Asbjørnsen and Jørgen Moe/);
  assert.match(folktale, /George Webbe Dasent/);

  assert.match(passageText("t18s1"), /Who Has Seen the Wind\\?/);
  assert.match(passageText("t18s2"), /The Swing — Robert Louis Stevenson/);

  const longStory = passageText("t20s4");
  for (const chapter of [
    "Chapter One: Sandpaper",
    "Chapter Two: The Rain",
    "Chapter Three: The Strip",
    "Chapter Four: The Notice",
    "Chapter Five: The Photograph",
    "Chapter Six: Three Columns",
    "Chapter Seven: The Detour",
    "Chapter Eight: The Record",
    "Chapter Nine: The Meeting",
    "Chapter Ten: The Repair Plan",
    "Chapter Eleven: The Storm",
    "Chapter Twelve: Another Day"
  ]) assert.ok(longStory.includes(chapter), "missing " + chapter);
  assert.ok(logic.wordCount(longStory) > 2000, "the twelve-chapter story should exceed 2,000 words");

  const analysis = stepById("t20s4");
  assert.match(analysis.name.body, /Niko/);
  assert.doesNotMatch(analysis.name.body, /Priya|the brother's talk|the cup and the bridge/);
});


test("the reading course contains 25 timed narrative and informational selections", () => {
  const entries = [];
  for (const trail of trails) {
    for (const step of trail.steps) {
      for (const task of step.tasks) {
        if (task.kind !== "log") continue;
        for (const entry of task.entries || []) {
          entries.push({ step: step.id, entry });
        }
      }
    }
  }

  assert.equal(entries.length, 25, "the timed reading set must contain 25 selections");
  assert.equal(new Set(entries.map(({ entry }) => entry.id)).size, 25, "each selection needs a unique id");

  for (const { step, entry } of entries) {
    assert.ok(entry.passage && entry.passage.length > 300, step + " " + entry.id + " needs a complete passage");
    assert.equal(logic.wordCount(entry.passage), entry.wordCount, step + " " + entry.id + " word count");
    assert.equal(entry.questions.length, 1, step + " " + entry.id + " needs its own comprehension quiz");
    const options = entry.questions[0].options;
    assert.equal(options.filter((option) => option.ok).length, 1, step + " " + entry.id + " needs exactly one correct answer");
    assert.ok(options.filter((option) => !option.ok).length >= 2, step + " " + entry.id + " needs plausible wrong answers");
  }
});
