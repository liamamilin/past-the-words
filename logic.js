/* Pure course logic. No DOM. Used by app.js and by tests. */
(function (root, factory) {
  const api = factory();
  root.PTWLogic = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const VERSION = 2;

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
      attempts: {}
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
    ["choice", "marks", "order", "assign", "ok", "drafts", "log", "revealed", "attempts"].forEach(function (bucket) {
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
    next.drafts[id] = String(value || "");
    if (next.ok[id] && !draftReady(next, { minWords: minWords || 12 }, id)) next.ok[id] = false;
    return next;
  }

  function draftReady(state, task, id) {
    const text = state.drafts[id] || "";
    const min = task.minWords || 12;
    return wordCount(text) >= min && /[.?!]/.test(text);
  }

  function revealReference(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "write") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!draftReady(next, task, id)) {
      next.ok[id] = false;
      next.choice["f" + id] = "Write at least " + (task.minWords || 12) + " words and finish a sentence before you open the reference. The reference is for comparison, not for copying in place of a draft.";
      return next;
    }
    next.revealed[id] = true;
    delete next.choice["f" + id];
    return next;
  }

  function acceptDraft(state, trails, taskIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "write") return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    if (!draftReady(next, task, id) || !next.revealed[id]) {
      next.ok[id] = false;
      next.choice["f" + id] = "Write your draft, then open the reference and check it against the list. The page does not grade the prose. It does require a real draft and a look at the reference.";
      return next;
    }
    next.ok[id] = true;
    delete next.choice["f" + id];
    return next;
  }

  function setLogField(state, trails, taskIndex, field, value) {
    const task = currentStep(state, trails).tasks[taskIndex];
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const log = Object.assign({ seconds: "", errors: "", picked: {} }, next.log[id] || {});
    log[field] = value;
    next.log[id] = log;
    next.ok[id] = !!(task && task.kind === "log" && logSolved(task, log));
    return next;
  }

  function answerLog(state, trails, taskIndex, questionIndex, optIndex) {
    const task = currentStep(state, trails).tasks[taskIndex];
    if (!task || task.kind !== "log") return clone(state);
    const question = task.questions[questionIndex];
    if (!question || !question.options[optIndex]) return clone(state);
    const next = clone(state);
    const id = taskKey(state, taskIndex);
    const log = Object.assign({ seconds: "", errors: "", picked: {} }, next.log[id] || {});
    log.picked = Object.assign({}, log.picked);
    log.picked[questionIndex] = optIndex;
    next.log[id] = log;
    next.ok[id] = logSolved(task, log);
    return next;
  }

  function logSolved(task, log) {
    const seconds = Number(log.seconds);
    if (!seconds || seconds < 1 || seconds > 3600) return false;
    if (!String(log.errors || "").trim()) return false;
    return task.questions.every(function (question, index) {
      const pick = log.picked[index];
      return pick !== undefined && !!question.options[pick].ok;
    });
  }

  function wordsPerMinute(wordCountValue, seconds) {
    const s = Number(seconds);
    if (!s) return 0;
    return Math.round(wordCountValue / (s / 60));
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
    setLogField: setLogField,
    answerLog: answerLog,
    logSolved: logSolved,
    wordsPerMinute: wordsPerMinute,
    draftReady: draftReady,
    sameList: sameList
  };
});
