/* Pure course logic. No DOM. Used by app.js and by tests. */
(function (root, factory) {
  const api = factory();
  root.PTWLogic = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const VERSION = 3;

  function freshState() {
    return {
      version: VERSION,
      phase: "home",
      trail: 0,
      step: 0,
      unlocked: 0,
      inProgress: false,
      choice: {},
      marks: {},
      order: {},
      assign: {},
      ok: {},
      drafts: {},
      log: {},
      revealed: {},
      attempts: {},
      rubric: {},
      rubricSnap: {},
      oral: {},
      pair: {}
    };
  }

  function clone(state) {
    return JSON.parse(JSON.stringify(state));
  }

  function taskKey(state, taskIndex) {
    return state.trail + "." + state.step + "." + taskIndex;
  }

  function isSolved(state, taskIndex) {
    return !!state.ok[taskKey(state, taskIndex)];
  }

  function allSolved(state, step) {
    return step.tasks.every(function (_, index) {
      return isSolved(state, index);
    });
  }

  function visibleCount(state, step) {
    let count = 1;
    for (let i = 0; i < step.tasks.length - 1; i += 1) {
      if (isSolved(state, i)) count += 1;
      else break;
    }
    return Math.min(count, step.tasks.length);
  }

  function wordCount(value) {
    const found = String(value || "").trim().match(/[A-Za-z0-9''’-]+/g);
    return found ? found.length : 0;
  }

  function clearTrail(state, index) {
    const next = clone(state);
    const prefix = index + ".";
    ["choice", "marks", "order", "assign", "ok", "drafts", "log", "revealed", "attempts", "rubric", "rubricSnap", "oral", "pair"].forEach(function (bucket) {
      Object.keys(next[bucket]).forEach(function (id) {
        if (id.startsWith(prefix) || id.startsWith("f" + prefix)) delete next[bucket][id];
      });
    });
    return next;
  }

  function currentStep(state, trails) {
    return trails[state.trail].steps[state.step];
  }

  function begin(state, trails) {
    const next = clone(state);
    if (!next.inProgress) {
      if (next.unlocked >= trails.length) return next;
      next.trail = next.unlocked;
      next.step = 0;
      const cleared = clearTrail(next, next.trail);
      cleared.inProgress = true;
      cleared.phase = "play";
      return cleared;
    }
    next.phase = "play";
    return next;
  }

  function goHome(state) {
    const next = clone(state);
    next.phase = "home";
    return next;
  }

  function goNext(state, trails) {
    const step = currentStep(state, trails);
    if (!allSolved(state, step)) return clone(state);
    const next = clone(state);
    next.step += 1;
    return next;
  }

  function goBack(state) {
    const next = clone(state);
    if (next.step > 0) next.step -= 1;
    return next;
  }

  function finish(state, trails) {
    const step = currentStep(state, trails);
    if (!allSolved(state, step)) return clone(state);
    const next = clone(state);
    next.inProgress = false;
    next.unlocked = Math.max(next.unlocked, next.trail + 1);
    next.phase = "map";
    return next;
  }

  function openNext(state, trails) {
    if (state.trail + 1 !== state.unlocked) return clone(state);
    if (state.unlocked >= trails.length) return clone(state);
    let next = clone(state);
    next.trail += 1;
    next.step = 0;
    next.inProgress = true;
    next.phase = "play";
    next = clearTrail(next, next.trail);
    next.trail = state.trail + 1;
    next.step = 0;
    next.inProgress = true;
    next.phase = "play";
    next.unlocked = state.unlocked;
    return next;
  }

  function revisit(state) {
    if (state.inProgress || state.unlocked < 1) return clone(state);
    const next = clone(state);
    next.trail = next.unlocked - 1;
    next.phase = "map";
    return next;
  }

  function restart(state) {
    let next = clearTrail(state, state.trail);
    next.step = 0;
    next.inProgress = true;
    next.phase = "play";
    return next;
  }

  function answerChoice(state, trails, taskIndex, optIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind === "mark" || task.kind === "order" || task.kind === "classify" || task.kind === "write") {
      return clone(state);
    }
    const options = task.kind === "log" ? null : task.options;
    if (!options || !options[optIndex]) return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    next.choice[id] = optIndex;
    next.ok[id] = !!options[optIndex].ok;
    return next;
  }

  function toggleMark(state, trails, taskIndex, wordIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "mark") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const marks = new Set(next.marks[id] || []);
    if (marks.has(wordIndex)) marks.delete(wordIndex);
    else marks.add(wordIndex);
    next.marks[id] = Array.from(marks);
    next.ok[id] = false;
    delete next.choice["f" + id];
    return next;
  }

  function checkMark(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "mark") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const selected = next.marks[id] || [];
    const missing = task.expect.filter(function (n) { return selected.indexOf(n) === -1; });
    const extra = selected.filter(function (n) { return task.expect.indexOf(n) === -1; });
    next.attempts[id] = (next.attempts[id] || 0) + 1;
    if (!missing.length && !extra.length && selected.length === task.expect.length) {
      next.ok[id] = true;
      delete next.choice["f" + id];
      return next;
    }
    next.ok[id] = false;
    const bits = [];
    if (!selected.length) bits.push("Nothing is marked yet.");
    else if (missing.length && extra.length) bits.push("The marking both misses the word that does this job and includes a word that does not.");
    else if (missing.length) bits.push("The word that does this job is still unmarked.");
    else bits.push("A marked word is not doing this job.");
    if (task.hint) bits.push(task.hint);
    if (next.attempts[id] >= 2) {
      if (missing.length) bits.push("Look again at: " + missing.map(function (n) { return task.words[n]; }).join(", ") + ".");
      if (extra.length) bits.push("This mark is extra: " + extra.map(function (n) { return task.words[n]; }).join(", ") + ".");
    }
    next.choice["f" + id] = bits.join(" ");
    return next;
  }

  function ensureOrder(state, task, id) {
    if (!state.order[id]) state.order[id] = task.items.map(function (item) { return item.id; });
  }

  function moveOrder(state, trails, taskIndex, index, direction) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "order") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    ensureOrder(next, task, id);
    const order = next.order[id].slice();
    const j = direction === "up" ? index - 1 : index + 1;
    if (j < 0 || j >= order.length) return next;
    const swap = order[index];
    order[index] = order[j];
    order[j] = swap;
    next.order[id] = order;
    next.ok[id] = false;
    delete next.choice["f" + id];
    return next;
  }

  function checkOrder(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "order") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    ensureOrder(next, task, id);
    const order = next.order[id];
    let miss = -1;
    order.forEach(function (idNow, n) {
      if (miss === -1 && idNow !== task.correct[n]) miss = n;
    });
    if (miss === -1) {
      next.ok[id] = true;
      delete next.choice["f" + id];
      return next;
    }
    next.ok[id] = false;
    const have = task.items.filter(function (item) { return item.id === order[miss]; })[0];
    const why = (task.why && task.why[have.id]) || task.hint || "That item does not belong in this slot yet.";
    next.choice["f" + id] = "Slot " + (miss + 1) + " is still “" + have.t + "”. " + why;
    return next;
  }

  function assignBin(state, trails, taskIndex, itemId, binId) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "classify") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const current = Object.assign({}, next.assign[id] || {});
    current[itemId] = binId;
    next.assign[id] = current;
    next.ok[id] = false;
    delete next.choice["f" + id];
    return next;
  }

  function checkClassify(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "classify") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const current = next.assign[id] || {};
    const problems = task.items.filter(function (item) { return current[item.id] !== item.bin; });
    if (!problems.length && task.items.every(function (item) { return current[item.id]; })) {
      next.ok[id] = true;
      delete next.choice["f" + id];
      return next;
    }
    next.ok[id] = false;
    const item = problems[0];
    const placed = current[item.id];
    if (!placed) {
      next.choice["f" + id] = "“" + item.t + "” is not sorted yet. " + (task.hint || "");
      return next;
    }
    const say = item.wrong && item.wrong[placed];
    next.choice["f" + id] = say || ("“" + item.t + "” does not belong in that group. " + (task.hint || ""));
    return next;
  }

  function setDraft(state, taskIndex, value, minWords) {
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const previous = next.drafts[id] || "";
    next.drafts[id] = String(value || "");
    if (previous !== next.drafts[id]) {
      const hadMarks = next.rubric[id] && Object.keys(next.rubric[id]).length;
      if (hadMarks) {
        next.rubric[id] = {};
        next.revealed[id] = false;
      }
    }
    if (next.ok[id] && !writingSolved(next, { minWords: minWords || 12, rubric: [] }, id)) next.ok[id] = false;
    return next;
  }

  function draftReady(state, task, id) {
    const text = state.drafts[id] || "";
    const min = task.minWords || 12;
    return wordCount(text) >= min && /[.?!]/.test(text);
  }

  function rubricComplete(state, task, id) {
    if (!draftReady(state, task, id)) return false;
    const marks = state.rubric[id] || {};
    const snaps = state.rubricSnap[id] || {};
    if (Object.keys(snaps).length) return false;
    return (task.rubric || []).every(function (_, index) { return marks[index] === "yes"; });
  }

  function setRubric(state, trails, taskIndex, itemIndex, value) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "write") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!draftReady(next, task, id)) {
      next.ok[id] = false;
      next.choice["f" + id] = "Write the draft first. A word count is only the system check that a draft exists. It is not the rubric.";
      return next;
    }
    const marks = Object.assign({}, next.rubric[id] || {});
    const snaps = Object.assign({}, next.rubricSnap[id] || {});
    const draft = next.drafts[id];
    if (value === "no") {
      snaps[itemIndex] = draft;
      marks[itemIndex] = "no";
      next.choice["f" + id] = "Not yet: " + task.rubric[itemIndex] + " Revise the draft, then check this line again.";
    } else if (snaps[itemIndex] && snaps[itemIndex] === draft) {
      next.choice["f" + id] = "This line was unmet. Change the draft before you mark it met. The old sentences are still on the page.";
      next.ok[id] = false;
      return next;
    } else {
      delete snaps[itemIndex];
      marks[itemIndex] = "yes";
      delete next.choice["f" + id];
    }
    next.rubric[id] = marks;
    next.rubricSnap[id] = snaps;
    next.revealed[id] = false;
    next.ok[id] = false;
    return next;
  }

  function revealReference(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "write") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!draftReady(next, task, id)) {
      next.ok[id] = false;
      next.choice["f" + id] = "Write at least " + (task.minWords || 12) + " words and finish a sentence. That only shows a draft exists.";
      return next;
    }
    if (!rubricComplete(next, task, id)) {
      next.ok[id] = false;
      next.choice["f" + id] = "Check each rubric line. If one is not met, revise and check it again. Opening the sample is not allowed until that self-check is done.";
      return next;
    }
    next.revealed[id] = true;
    delete next.choice["f" + id];
    return next;
  }

  function writingSolved(state, task, id) {
    return draftReady(state, task, id) && rubricComplete(state, task, id) && !!state.revealed[id];
  }

  function acceptDraft(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "write") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!writingSolved(next, task, id)) {
      next.ok[id] = false;
      next.choice["f" + id] = "A long enough draft is a system check that something was written. It does not pass the writing. Finish the self-check, revise anything you marked unmet, and look at the reference.";
      return next;
    }
    next.ok[id] = true;
    delete next.choice["f" + id];
    return next;
  }

  function logEntries(task) {
    if (task.entries && task.entries.length) return task.entries;
    return [{ id: "main", label: "Passage", passage: task.passage, wordCount: task.wordCount, questions: task.questions || [] }];
  }

  function entryRow(log, entryId) {
    if (entryId === "main" && log && log.seconds !== undefined && !log.entries) return log;
    return (log && log.entries && log.entries[entryId]) || { seconds: "", errors: "", picked: {} };
  }

  function setLogField(state, trails, taskIndex, field, value, entryId) {
    const task = currentStep(state, trails).tasks[taskIndex];
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const log = Object.assign({ entries: {} }, next.log[id] || {});
    const key = entryId || "main";
    if (!task || !task.entries) {
      const single = Object.assign({ seconds: "", errors: "", picked: {} }, next.log[id] || {});
      single[field] = value;
      next.log[id] = single;
      next.ok[id] = !!(task && task.kind === "log" && logSolved(task, single));
      return next;
    }
    const row = Object.assign({ seconds: "", errors: "", picked: {} }, log.entries[key] || {});
    row[field] = value;
    log.entries[key] = row;
    next.log[id] = log;
    next.ok[id] = !!(task && task.kind === "log" && logSolved(task, log));
    return next;
  }

  function answerLog(state, trails, taskIndex, questionIndex, optIndex, entryId) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "log") return clone(state);
    const entries = logEntries(task);
    const key = entryId || entries[0].id;
    const entry = entries.filter(function (item) { return item.id === key; })[0] || entries[0];
    const question = entry.questions[questionIndex];
    if (!question || !question.options[optIndex]) return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!task.entries) {
      const log = Object.assign({ seconds: "", errors: "", picked: {} }, next.log[id] || {});
      log.picked = Object.assign({}, log.picked);
      log.picked[questionIndex] = optIndex;
      next.log[id] = log;
      next.ok[id] = logSolved(task, log);
      return next;
    }
    const log = Object.assign({ entries: {} }, next.log[id] || {});
    log.entries = Object.assign({}, log.entries);
    const row = Object.assign({ seconds: "", errors: "", picked: {} }, log.entries[key] || {});
    row.picked = Object.assign({}, row.picked);
    row.picked[questionIndex] = optIndex;
    log.entries[key] = row;
    next.log[id] = log;
    next.ok[id] = logSolved(task, log);
    return next;
  }

  function validMissedWords(value, wordTotal) {
    const text = String(value == null ? "" : value).trim();
    if (!/^(0|[1-9]\d*)$/.test(text)) return false;
    const count = Number(text);
    const total = Number(wordTotal);
    if (!Number.isInteger(count) || count < 0) return false;
    if (!Number.isInteger(total) || total < 0) return false;
    return count <= total;
  }

  function rowSolved(entry, row) {
    const seconds = Number(row && row.seconds);
    if (!seconds || seconds < 1 || seconds > 3600) return false;
    if (!validMissedWords(row && row.errors, entry.wordCount)) return false;
    return entry.questions.every(function (question, index) {
      const pick = row.picked ? row.picked[index] : undefined;
      return pick !== undefined && !!question.options[pick].ok;
    });
  }

  function logSolved(task, log) {
    return logEntries(task).every(function (entry) {
      return rowSolved(entry, entryRow(log || {}, task.entries ? entry.id : "main"));
    });
  }

  function startOral(state, taskIndex) {
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const oral = Object.assign({ passes: [], startedAt: null, comp: undefined, limit: undefined }, next.oral[id] || {});
    oral.startedAt = Date.now();
    next.oral[id] = oral;
    next.ok[id] = false;
    return next;
  }

  function finishOral(state, trails, taskIndex, secondsOverride) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "oral") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const oral = Object.assign({ passes: [], startedAt: null }, next.oral[id] || {});
    let seconds = secondsOverride;
    if (seconds == null) {
      if (!oral.startedAt) {
        next.choice["f" + id] = "Start the timer, read the passage aloud, then stop. The page cannot hear you.";
        return next;
      }
      seconds = (Date.now() - oral.startedAt) / 1000;
    }
    const min = task.minSeconds || 8;
    if (Number(seconds) < min) {
      next.ok[id] = false;
      next.choice["f" + id] = "That timing is shorter than reading this passage aloud. Read it through, then stop the timer.";
      return next;
    }
    oral.passes = (oral.passes || []).concat([{ seconds: Math.round(Number(seconds)), checks: {}, transcript: "" }]);
    oral.startedAt = null;
    next.oral[id] = oral;
    delete next.choice["f" + id];
    next.ok[id] = oralSolved(task, oral);
    return next;
  }

  function setOralCheck(state, trails, taskIndex, passIndex, checkId, value) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "oral") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const oral = Object.assign({ passes: [] }, next.oral[id] || {});
    if (!oral.passes[passIndex]) return next;
    oral.passes = oral.passes.slice();
    const pass = Object.assign({}, oral.passes[passIndex]);
    pass.checks = Object.assign({}, pass.checks);
    pass.checks[checkId] = !!value;
    oral.passes[passIndex] = pass;
    next.oral[id] = oral;
    next.ok[id] = oralSolved(task, oral);
    return next;
  }

  function setOralTranscript(state, taskIndex, passIndex, text) {
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const oral = Object.assign({ passes: [] }, next.oral[id] || {});
    if (!oral.passes[passIndex]) return next;
    oral.passes = oral.passes.slice();
    const pass = Object.assign({}, oral.passes[passIndex]);
    pass.transcript = String(text || "");
    oral.passes[passIndex] = pass;
    next.oral[id] = oral;
    return next;
  }

  function answerOral(state, trails, taskIndex, which, optIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "oral") return clone(state);
    const bank = which === "limit" ? task.limit.options : task.question.options;
    if (!bank[optIndex]) return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const oral = Object.assign({ passes: [] }, next.oral[id] || {});
    oral[which === "limit" ? "limit" : "comp"] = optIndex;
    next.oral[id] = oral;
    next.ok[id] = oralSolved(task, oral);
    return next;
  }

  function oralSolved(task, oral) {
    const need = task.repeats || 2;
    const passes = (oral && oral.passes) || [];
    if (passes.length < need) return false;
    const min = task.minSeconds || 8;
    const checksOk = passes.slice(0, need).every(function (pass) {
      if (!(pass.seconds >= min)) return false;
      return (task.checks || []).every(function (check) { return typeof pass.checks[check.id] === "boolean"; });
    });
    if (!checksOk) return false;
    const comp = task.question.options[oral.comp];
    const limit = task.limit.options[oral.limit];
    return !!(comp && comp.ok && limit && limit.ok);
  }

  function setPairMode(state, taskIndex, mode) {
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const pair = Object.assign({ mode: "", a: "", b: "", pick: undefined, solo: undefined }, next.pair[id] || {});
    pair.mode = mode;
    next.pair[id] = pair;
    next.ok[id] = false;
    return next;
  }

  function setPairDraft(state, taskIndex, who, value) {
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const pair = Object.assign({ mode: "pair", a: "", b: "", pick: undefined }, next.pair[id] || {});
    pair.mode = "pair";
    pair[who] = String(value || "");
    next.pair[id] = pair;
    next.ok[id] = false;
    return next;
  }

  function answerPair(state, trails, taskIndex, optIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "pair") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const pair = Object.assign({ mode: "pair", a: "", b: "" }, next.pair[id] || {});
    if (pair.mode === "solo") {
      pair.solo = optIndex;
      next.pair[id] = pair;
      next.ok[id] = !!(task.solo.options[optIndex] && task.solo.options[optIndex].ok && pair.ack);
      return next;
    }
    pair.mode = "pair";
    pair.pick = optIndex;
    next.pair[id] = pair;
    next.ok[id] = pairSolved(task, pair);
    return next;
  }

  function ackSolo(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "pair") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const pair = Object.assign({ mode: "solo", ack: false }, next.pair[id] || {});
    pair.mode = "solo";
    pair.ack = true;
    next.pair[id] = pair;
    const opt = task.solo.options[pair.solo];
    next.ok[id] = !!(opt && opt.ok);
    return next;
  }

  function pairSolved(task, pair) {
    if (!pair || pair.mode === "solo") return false;
    const min = (task.pair && task.pair.minWords) || 8;
    if (wordCount(pair.a) < min || wordCount(pair.b) < min) return false;
    if (String(pair.a).trim().toLowerCase() === String(pair.b).trim().toLowerCase()) return false;
    const opt = task.pair.options[pair.pick];
    return !!(opt && opt.ok);
  }

  function wordsPerMinute(wordCountValue, seconds) {
    const s = Number(seconds);
    if (!s) return 0;
    return Math.round(Number(wordCountValue) / (s / 60));
  }

  function sameList(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    return a.every(function (item, index) { return item === b[index]; });
  }

  return {
    VERSION: VERSION,
    freshState: freshState,
    clone: clone,
    taskKey: taskKey,
    isSolved: isSolved,
    allSolved: allSolved,
    visibleCount: visibleCount,
    wordCount: wordCount,
    clearTrail: clearTrail,
    begin: begin,
    goHome: goHome,
    goNext: goNext,
    goBack: goBack,
    finish: finish,
    openNext: openNext,
    revisit: revisit,
    restart: restart,
    answerChoice: answerChoice,
    toggleMark: toggleMark,
    checkMark: checkMark,
    ensureOrder: ensureOrder,
    moveOrder: moveOrder,
    checkOrder: checkOrder,
    assignBin: assignBin,
    checkClassify: checkClassify,
    setDraft: setDraft,
    revealReference: revealReference,
    acceptDraft: acceptDraft,
    setRubric: setRubric,
    rubricComplete: rubricComplete,
    writingSolved: writingSolved,
    setLogField: setLogField,
    answerLog: answerLog,
    logSolved: logSolved,
    logEntries: logEntries,
    startOral: startOral,
    finishOral: finishOral,
    setOralCheck: setOralCheck,
    setOralTranscript: setOralTranscript,
    answerOral: answerOral,
    oralSolved: oralSolved,
    setPairMode: setPairMode,
    setPairDraft: setPairDraft,
    answerPair: answerPair,
    ackSolo: ackSolo,
    pairSolved: pairSolved,
    wordsPerMinute: wordsPerMinute,
    validMissedWords: validMissedWords,
    draftReady: draftReady,
    sameList: sameList
  };
});
