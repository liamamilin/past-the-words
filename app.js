const L = window.PTWLogic;
const trails = window.PTWTrails || [];
const app = document.querySelector("#app");

let state = L.freshState();

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>]/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch];
  });
}
function button(label, action, extra) {
  const disabled = extra && extra.disabled;
  const cls = extra && extra.cls ? extra.cls : "button";
  const focus = extra && extra.focus ? " data-focus=\"" + extra.focus + "\"" : "";
  const more = extra && extra.attrs ? " " + extra.attrs : "";
  return "<button class=\"" + cls + "\" data-action=\"" + action + "\"" + focus + more + (disabled ? " disabled" : "") + ">" + esc(label) + "</button>";
}
function save() {
  try { localStorage.setItem("ptw-v2", JSON.stringify(state)); } catch (err) { /* storage is optional */ }
}
function load() {
  try {
    const raw = localStorage.getItem("ptw-v2");
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || data.version !== L.VERSION) return;
    const next = L.freshState();
    Object.keys(next).forEach(function (name) {
      if (data[name] !== undefined) next[name] = data[name];
    });
    if (next.trail < 0 || next.trail >= trails.length) return;
    if (!trails[next.trail] || next.step < 0 || next.step >= trails[next.trail].steps.length) next.step = 0;
    if (next.unlocked < 0) next.unlocked = 0;
    if (next.unlocked > trails.length) next.unlocked = trails.length;
    state = next;
  } catch (err) { /* ignore a bad save */ }
}

function passagesHtml(task) {
  if (!task.passages && !task.lines && !task.quote) return "";
  let html = "";
  if (task.passages) {
    html += "<div class=\"passages\">" + task.passages.map(function (p) {
      return "<div class=\"passage\"><div class=\"task-label\">" + esc(p.h) + "</div><p>" + esc(p.t) + "</p></div>";
    }).join("") + "</div>";
  }
  if (task.lines) html += "<pre class=\"poem\">" + task.lines.map(esc).join("\n") + "</pre>";
  if (task.quote) html += "<div class=\"quote\">" + esc(task.quote) + "</div>";
  return html;
}
function feedbackHtml(text, bad) {
  return "<div class=\"feedback" + (bad ? " bad" : "") + "\" aria-live=\"polite\">" + esc(text) + "</div>";
}

function choiceHtml(task, index) {
  const id = L.taskKey(state, index);
  const picked = state.choice[id];
  const options = task.options.map(function (opt, n) {
    let cls = "choice";
    if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
    const pressed = picked === n ? "true" : "false";
    return "<button class=\"" + cls + "\" data-choice=\"" + index + "\" data-opt=\"" + n + "\" data-focus=\"c" + index + "-" + n + "\" aria-pressed=\"" + pressed + "\">" + esc(opt.t) + "</button>";
  }).join("");
  let feedback = "Choose one. The note you get is about that choice.";
  let bad = false;
  if (picked !== undefined && task.options[picked]) {
    feedback = task.options[picked].say;
    bad = !task.options[picked].ok;
  }
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Your move") + "</div>" +
    (task.prompt ? "<p class=\"task-prompt\">" + esc(task.prompt) + "</p>" : "") +
    passagesHtml(task) +
    "<div class=\"choice-list\" role=\"group\">" + options + "</div>" +
    feedbackHtml(feedback, bad) + "</div>";
}

function markHtml(task, index) {
  const id = L.taskKey(state, index);
  const selected = new Set(state.marks[id] || []);
  const chips = task.words.map(function (word, n) {
    const on = selected.has(n);
    return "<button class=\"word-chip" + (on ? " selected" : "") + "\" data-mark=\"" + index + "\" data-i=\"" + n + "\" data-focus=\"m" + index + "-" + n + "\" aria-pressed=\"" + (on ? "true" : "false") + "\">" + esc(word) + "</button>";
  }).join("");
  const feedback = state.ok[id] ? task.okSay : (state.choice["f" + id] || "Tap the word that does this job, then check. A wrong mark can be changed.");
  const bad = !state.ok[id] && !!state.choice["f" + id];
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Mark the text") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    passagesHtml(task) +
    "<div class=\"sentence-builder\">" + chips + "</div>" +
    button("Check this marking", "check-mark", { cls: "button secondary", focus: "cm" + index, attrs: "data-task=\"" + index + "\"" }) +
    feedbackHtml(feedback, bad) + "</div>";
}

function orderHtml(task, index) {
  const id = L.taskKey(state, index);
  L.ensureOrder(state, task, id);
  const order = state.order[id];
  const rows = order.map(function (itemId, n) {
    const item = task.items.filter(function (candidate) { return candidate.id === itemId; })[0];
    return "<div class=\"order-row\"><p>" + esc(item.t) + "</p><div class=\"pair\">" +
      "<button class=\"button secondary\" data-action=\"up\" data-task=\"" + index + "\" data-i=\"" + n + "\" data-focus=\"up" + index + "-" + n + "\"" + (n === 0 ? " disabled" : "") + " aria-label=\"Move up\">Up</button>" +
      "<button class=\"button secondary\" data-action=\"down\" data-task=\"" + index + "\" data-i=\"" + n + "\" data-focus=\"dn" + index + "-" + n + "\"" + (n === order.length - 1 ? " disabled" : "") + " aria-label=\"Move down\">Down</button>" +
      "</div></div>";
  }).join("");
  const feedback = state.ok[id] ? task.okSay : (state.choice["f" + id] || "Move the lines, then check. A wrong slot will be explained.");
  const bad = !state.ok[id] && !!state.choice["f" + id];
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Put them in order") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    passagesHtml(task) +
    "<div class=\"order-list\">" + rows + "</div>" +
    button("Check this order", "check-order", { cls: "button secondary", focus: "co" + index, attrs: "data-task=\"" + index + "\"" }) +
    feedbackHtml(feedback, bad) + "</div>";
}

function classifyHtml(task, index) {
  const id = L.taskKey(state, index);
  const current = state.assign[id] || {};
  const bins = task.bins.map(function (bin) { return bin.id; });
  const rows = task.items.map(function (item) {
    const placed = current[item.id] || "";
    const controls = task.bins.map(function (bin) {
      const on = placed === bin.id;
      return "<button class=\"bin" + (on ? " on" : "") + "\" data-assign=\"" + index + "\" data-item=\"" + esc(item.id) + "\" data-bin=\"" + esc(bin.id) + "\" data-focus=\"b" + index + "-" + item.id + "-" + bin.id + "\" aria-pressed=\"" + (on ? "true" : "false") + "\">" + esc(bin.label) + "</button>";
    }).join("");
    return "<div class=\"assign-row\"><p>" + esc(item.t) + "</p><div class=\"bin-row\" role=\"group\" aria-label=\"Sort this line\">" + controls + "</div></div>";
  }).join("");
  const feedback = state.ok[id] ? task.okSay : (state.choice["f" + id] || "Sort every line, then check. A mismatch will say why.");
  const bad = !state.ok[id] && !!state.choice["f" + id];
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Sort") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    passagesHtml(task) + rows +
    button("Check this sorting", "check-classify", { cls: "button secondary", focus: "cc" + index, attrs: "data-task=\"" + index + "\"" }) +
    feedbackHtml(feedback, bad) + "</div>";
}

function writeHtml(task, index) {
  const id = L.taskKey(state, index);
  const draft = state.drafts[id] || "";
  const words = L.wordCount(draft);
  const ready = L.draftReady(state, task, id);
  const open = !!state.revealed[id];
  const rubric = (task.rubric || []).map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("");
  const feedback = state.ok[id]
    ? (task.okSay || "The draft stays yours. The reference shows one way the job can be done. Use the list on your own sentences.")
    : (state.choice["f" + id] || "Write in your own words. The page will not pretend to grade the paragraph. It will ask you to compare it with a reference.");
  const bad = !state.ok[id] && !!state.choice["f" + id];
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Write") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    passagesHtml(task) +
    "<textarea class=\"write-box\" data-draft=\"" + index + "\" data-min=\"" + (task.minWords || 12) + "\" rows=\"6\" aria-label=\"Your draft\">" + esc(draft) + "</textarea>" +
    "<p class=\"muted\"><span data-count=\"" + index + "\">" + words + " words</span> · at least " + (task.minWords || 12) + ", and a finished sentence.</p>" +
    "<ul class=\"rubric\">" + rubric + "</ul>" +
    button(open ? "Reference open" : "Compare with the reference", "reveal", { cls: "button secondary", focus: "rv" + index, attrs: "data-task=\"" + index + "\"", disabled: open || !ready }) +
    (open ? "<div class=\"reference\"><div class=\"task-label\">Reference · one possible answer</div><p>" + esc(task.reference) + "</p><p class=\"muted\">Yours does not have to match these words. It has to do this job.</p></div>" : "") +
    button("Keep this draft", "accept-draft", { focus: "ad" + index, attrs: "data-task=\"" + index + "\"", disabled: !open || !ready || !!state.ok[id] }) +
    feedbackHtml(feedback, bad) + "</div>";
}

function logHtml(task, index) {
  const id = L.taskKey(state, index);
  const log = state.log[id] || { seconds: "", errors: "", picked: {} };
  const seconds = Number(log.seconds);
  const wpm = seconds > 0 ? L.wordsPerMinute(task.wordCount, seconds) : null;
  const questions = task.questions.map(function (question, q) {
    const picked = log.picked ? log.picked[q] : undefined;
    const options = question.options.map(function (opt, n) {
      let cls = "choice";
      if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
      return "<button class=\"" + cls + "\" data-log=\"" + index + "\" data-q=\"" + q + "\" data-opt=\"" + n + "\" data-focus=\"l" + index + "-" + q + "-" + n + "\">" + esc(opt.t) + "</button>";
    }).join("");
    let feedback = "Answer this about the passage, not about your speed.";
    let bad = false;
    if (picked !== undefined) {
      feedback = question.options[picked].say;
      bad = !question.options[picked].ok;
    }
    return "<div class=\"task-block inner\"><p class=\"task-prompt\">" + esc(question.prompt) + "</p><div class=\"choice-list\">" + options + "</div>" + feedbackHtml(feedback, bad) + "</div>";
  }).join("");
  const status = state.ok[id]
    ? task.okSay
    : "Record the seconds and the words you missed (write 0 if you missed none). Then answer the questions. The words-per-minute number is information. It is not a score by itself.";
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Reading log") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    "<div class=\"passage log-passage\"><p>" + esc(task.passage) + "</p><p class=\"muted\">" + task.wordCount + " words</p></div>" +
    "<div class=\"log-grid\">" +
    "<label>Seconds <input data-log-field=\"" + index + "\" data-field=\"seconds\" inputmode=\"numeric\" value=\"" + esc(log.seconds || "") + "\" aria-label=\"Seconds spent reading\"></label>" +
    "<label>Words missed <input data-log-field=\"" + index + "\" data-field=\"errors\" value=\"" + esc(log.errors || "") + "\" aria-label=\"Words you missed or were unsure about\"></label>" +
    "</div>" +
    (wpm !== null ? "<p class=\"muted\">About " + wpm + " words per minute. Keep this only if the meaning check holds.</p>" : "") +
    questions + feedbackHtml(status, false) + "</div>";
}

function pictureHtml(task, index) {
  const id = L.taskKey(state, index);
  const picked = state.choice[id];
  const scene = scenes[task.scene] || "";
  const options = task.options.map(function (opt, n) {
    let cls = "choice";
    if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
    return "<button class=\"" + cls + "\" data-choice=\"" + index + "\" data-opt=\"" + n + "\" data-focus=\"p" + index + "-" + n + "\">" + esc(opt.t) + "</button>";
  }).join("");
  let feedback = "Look at the picture, then choose. The note will be about that choice.";
  let bad = false;
  if (picked !== undefined && task.options[picked]) {
    feedback = task.options[picked].say;
    bad = !task.options[picked].ok;
  }
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "The picture") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    "<figure class=\"figure-card\">" + scene + "<figcaption>" + esc(task.caption || "") + "</figcaption></figure>" +
    "<div class=\"choice-list\">" + options + "</div>" + feedbackHtml(feedback, bad) + "</div>";
}

const scenes = {
  kitchen: "<svg viewBox=\"0 0 360 200\" role=\"img\" aria-label=\"A kitchen with a dark lamp, two cups, a coat on a chair, and a closed door.\">" +
    "<rect width=\"360\" height=\"200\" rx=\"12\" fill=\"#f7f4ec\"/>" +
    "<rect x=\"16\" y=\"24\" width=\"210\" height=\"150\" fill=\"#e7e1d4\"/>" +
    "<rect x=\"250\" y=\"36\" width=\"78\" height=\"130\" fill=\"#c9b89a\" stroke=\"#243c2c\"/>" +
    "<circle cx=\"289\" cy=\"104\" r=\"4\" fill=\"#243c2c\"/>" +
    "<line x1=\"70\" y1=\"36\" x2=\"70\" y2=\"78\" stroke=\"#243c2c\"/>" +
    "<circle cx=\"70\" cy=\"90\" r=\"16\" fill=\"#243c2c\"/>" +
    "<rect x=\"40\" y=\"128\" width=\"70\" height=\"36\" rx=\"4\" fill=\"#fffdf8\" stroke=\"#243c2c\"/>" +
    "<circle cx=\"62\" cy=\"140\" r=\"8\" fill=\"#dce8b9\" stroke=\"#243c2c\"/>" +
    "<circle cx=\"86\" cy=\"140\" r=\"8\" fill=\"none\" stroke=\"#243c2c\"/>" +
    "<path d=\"M150 110 h34 v40 h-34 z\" fill=\"#3e6248\"/>" +
    "</svg>",
  plan: "<svg viewBox=\"0 0 360 200\" role=\"img\" aria-label=\"A simple floor plan: hall, kitchen, and a door to the yard.\">" +
    "<rect width=\"360\" height=\"200\" rx=\"12\" fill=\"#f7f4ec\"/>" +
    "<rect x=\"30\" y=\"30\" width=\"140\" height=\"140\" fill=\"none\" stroke=\"#243c2c\" stroke-width=\"2\"/>" +
    "<rect x=\"170\" y=\"30\" width=\"150\" height=\"140\" fill=\"none\" stroke=\"#243c2c\" stroke-width=\"2\"/>" +
    "<text x=\"78\" y=\"100\" font-size=\"14\" fill=\"#243c2c\">Hall</text>" +
    "<text x=\"214\" y=\"100\" font-size=\"14\" fill=\"#243c2c\">Kitchen</text>" +
    "<path d=\"M300 150 h30\" stroke=\"#c45c45\" stroke-width=\"3\"/>" +
    "<text x=\"250\" y=\"168\" font-size=\"11\" fill=\"#c45c45\">yard door</text>" +
    "<circle cx=\"100\" cy=\"70\" r=\"5\" fill=\"#c45c45\"/>" +
    "<text x=\"110\" y=\"74\" font-size=\"11\" fill=\"#c45c45\">start</text>" +
    "</svg>"
};

function taskHtml(task, index) {
  if (task.kind === "mark") return markHtml(task, index);
  if (task.kind === "order") return orderHtml(task, index);
  if (task.kind === "classify") return classifyHtml(task, index);
  if (task.kind === "write") return writeHtml(task, index);
  if (task.kind === "log") return logHtml(task, index);
  if (task.kind === "picture") return pictureHtml(task, index);
  return choiceHtml(task, index);
}

function playCard(step) {
  const count = L.visibleCount(state, step);
  let body = "<div class=\"play-card\"><div class=\"eyebrow\">" + esc(step.eyebrow) + "</div><h3>" + esc(step.playTitle) + "</h3><p>" + esc(step.playLead) + "</p>";
  for (let i = 0; i < count; i += 1) body += taskHtml(step.tasks[i], i);
  if (L.allSolved(state, step)) {
    body += "<div class=\"reveal-note\"><strong>" + esc(step.name.title) + "</strong><p>" + esc(step.name.body) + "</p>" +
      (step.exit ? "<p class=\"exit-line\">" + esc(step.exit) + "</p>" : "") + "</div>";
    if (step.share) {
      body += "<div class=\"share-card\"><div class=\"eyebrow\">" + esc(step.share.kicker) + "</div><h3>" + esc(step.share.title) + "</h3><p>" + esc(step.share.text) + "</p></div>" +
        "<div class=\"share-actions\">" + button("Copy this line", "share", { cls: "button secondary", focus: "share" }) + "</div>";
    }
  }
  const last = state.step === trails[state.trail].steps.length - 1;
  const solved = L.allSolved(state, step);
  body += "<div class=\"next-row\">" +
    (state.step > 0 ? button("Back", "back", { cls: "button secondary", focus: "back" }) : "<span class=\"muted\">" + esc(step.focus) + "</span>") +
    button(last ? "Finish this trail" : (step.next || "Continue"), last ? "finish" : "next", { disabled: !solved, focus: "next" }) +
    "</div></div>";
  return body;
}

function lesson() {
  const trail = trails[state.trail];
  const step = trail.steps[state.step];
  const dots = trail.steps.map(function (_, i) {
    return "<span class=\"" + (i <= state.step ? "on" : "") + "\"></span>";
  }).join("");
  const bridgeKicker = state.step === 0 ? "WHERE THIS STARTS" : "THE LIMIT YOU JUST HIT";
  return "<section class=\"chapter\"><div class=\"chapter-top\"><div><div class=\"step-kicker\">" + esc(step.tag) + "</div><h2>" + esc(step.title) + "</h2><p class=\"chapter-intro\">" + esc(step.intro) + "</p></div><div class=\"eyebrow\">" +
    String(state.step + 1).padStart(2, "0") + " / " + String(trail.steps.length).padStart(2, "0") + "</div></div>" +
    "<div class=\"progress\" aria-label=\"Steps in this trail\">" + dots + "</div><div class=\"lesson-grid\"><aside class=\"thought-card\"><div class=\"eyebrow\">" +
    bridgeKicker + "</div><h3>" + esc(step.bridgeTitle) + "</h3><p>" + esc(step.bridge) +
    "</p><div class=\"quote\">" + esc(step.anchor) + "</div><p class=\"muted\">The next step stays shut until this distinction holds.</p></aside>" +
    playCard(step) + "</div></section>";
}

function map() {
  const trail = trails[state.trail];
  const canOpen = state.trail + 1 === state.unlocked && state.unlocked < trails.length;
  const steps = trail.findings.map(function (row) {
    return "<div class=\"result-step\"><span>" + esc(row[0]) + "</span><div><strong>" + esc(row[1]) + "</strong><p>" + esc(row[2]) + "</p></div></div>";
  }).join("");
  return "<section class=\"chapter\"><div class=\"eyebrow\">THIS TRAIL IS CLOSED</div><h2>" + esc(trail.endTitle) + "</h2><p class=\"chapter-intro\">Each name showed up after a distinction you had already made.</p><div class=\"result-card\">" +
    steps + "</div><div class=\"next-seed\"><div class=\"eyebrow\">" + (canOpen ? "THE NEXT QUESTION" : "NOT OPENED FROM HERE") + "</div><h3>" + esc(canOpen ? trail.nextSeed : "Return to the question you are on.") + "</h3><p>" +
    (canOpen ? "The next trail opens on that question only. It does not preview the names." : "This trail is already behind you. The home page still asks only the question you have reached.") +
    "</p></div><div class=\"hero-actions\">" +
    (canOpen ? button("Open the next question", "open-next", { focus: "open" }) : button("Back to the current question", "home", { focus: "home2" })) +
    button("Walk this trail again", "restart", { cls: "button secondary", focus: "restart" }) +
    "</div></section>";
}

function home() {
  const done = state.unlocked >= trails.length;
  const trail = done ? trails[trails.length - 1] : trails[state.unlocked];
  const seed = done ? trail.nextSeed : trail.seed;
  const gloss = !done && trail.seedGloss ? trail.seedGloss : (done ? "这一页不再替你打开新问题。" : "");
  const lead = state.inProgress
    ? "You are in the middle of a trail. Continue. The next step stays locked until this distinction holds."
    : "One question at a time. You act on a line. The page answers that action. The name arrives after the distinction.";
  const chips = (trail.chips || ["The milk is in the fridge.", "after, or because?", "from this side of the door"]).map(function (chip) {
    return "<div class=\"chip-float\">" + esc(chip) + "</div>";
  }).join("");
  return "<section class=\"hero\"><div><div class=\"eyebrow\">PAST THE WORDS</div><h1>" + esc(seed) + "</h1>" +
    (gloss ? "<p class=\"subtitle\" lang=\"zh\">" + esc(gloss) + "</p>" : "") +
    "<p class=\"hero-copy\">" + esc(lead) + "</p><div class=\"hero-actions\">" +
    (done && !state.inProgress
      ? "<span class=\"muted\">The trails you opened are closed. A page nobody prepared is still yours to read.</span>"
      : button(state.inProgress ? "Continue this question" : "Begin this question", "begin", { focus: "begin" })) +
    (!state.inProgress && state.unlocked > 0 ? button("Revisit the trail you just closed", "revisit", { cls: "button secondary", focus: "revisit" }) : "") +
    "</div></div><div class=\"hero-art\" aria-hidden=\"true\">" + chips + "</div></section>" +
    "<section class=\"reflection\"><div class=\"eyebrow\">HOW A STEP WORKS</div><h3>Act. Hear what that action did. Only then take the name.</h3><p>The next question is hinted when you finish, and not taught early. Original lines only. This is not a guide to any commercial reader.</p></section>";
}

function render() {
  const keep = document.activeElement && app.contains(document.activeElement) ? document.activeElement.dataset.focus : null;
  save();
  if (!trails.length) {
    app.innerHTML = "<p class=\"loading-state\">The course did not load.</p>";
    return;
  }
  if (state.phase === "map") app.innerHTML = map();
  else if (state.phase === "play") app.innerHTML = lesson();
  else app.innerHTML = home();
  if (keep) {
    const back = app.querySelector("[data-focus=\"" + keep + "\"]");
    if (back) back.focus();
  }
}

function commit(next) {
  state = next;
  render();
}

document.addEventListener("click", function (event) {
  const go = event.target.closest("[data-go]");
  if (go && go.dataset.go === "home") {
    event.preventDefault();
    commit(L.goHome(state));
    return;
  }
  const target = event.target.closest("button");
  if (!target || !app.contains(target)) return;
  const action = target.dataset.action;
  if (action === "begin") { commit(L.begin(state, trails)); return; }
  if (action === "home") { commit(L.goHome(state)); return; }
  if (action === "next") { commit(L.goNext(state, trails)); window.scrollTo(0, 0); return; }
  if (action === "back") { commit(L.goBack(state)); window.scrollTo(0, 0); return; }
  if (action === "finish") { commit(L.finish(state, trails)); window.scrollTo(0, 0); return; }
  if (action === "open-next") { commit(L.openNext(state, trails)); window.scrollTo(0, 0); return; }
  if (action === "restart") { commit(L.restart(state)); window.scrollTo(0, 0); return; }
  if (action === "revisit") { commit(L.revisit(state)); window.scrollTo(0, 0); return; }
  if (target.dataset.choice !== undefined) {
    commit(L.answerChoice(state, trails, Number(target.dataset.choice), Number(target.dataset.opt)));
    return;
  }
  if (target.dataset.mark !== undefined) {
    commit(L.toggleMark(state, trails, Number(target.dataset.mark), Number(target.dataset.i)));
    return;
  }
  if (action === "check-mark") { commit(L.checkMark(state, trails, Number(target.dataset.task))); return; }
  if (action === "up" || action === "down") {
    commit(L.moveOrder(state, trails, Number(target.dataset.task), Number(target.dataset.i), action));
    return;
  }
  if (action === "check-order") { commit(L.checkOrder(state, trails, Number(target.dataset.task))); return; }
  if (target.dataset.assign !== undefined) {
    commit(L.assignBin(state, trails, Number(target.dataset.assign), target.dataset.item, target.dataset.bin));
    return;
  }
  if (action === "check-classify") { commit(L.checkClassify(state, trails, Number(target.dataset.task))); return; }
  if (action === "reveal") { commit(L.revealReference(state, trails, Number(target.dataset.task))); return; }
  if (action === "accept-draft") { commit(L.acceptDraft(state, trails, Number(target.dataset.task))); return; }
  if (target.dataset.log !== undefined) {
    commit(L.answerLog(state, trails, Number(target.dataset.log), Number(target.dataset.q), Number(target.dataset.opt)));
    return;
  }
  if (action === "share") {
    const card = trails[state.trail].steps[state.step].share;
    const text = card.title + "\n" + card.text + "\nPast the Words\nhttps://liamamilin.github.io/past-the-words/";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { target.textContent = "Copied"; }).catch(function () { target.textContent = "Copy failed"; });
    } else target.textContent = "Select the card and copy it";
  }
});

document.addEventListener("input", function (event) {
  const target = event.target;
  if (!app.contains(target)) return;
  if (target.dataset.draft !== undefined) {
    const index = Number(target.dataset.draft);
    const min = Number(target.dataset.min || 12);
    state = L.setDraft(state, index, target.value, min);
    save();
    const count = app.querySelector("[data-count=\"" + index + "\"]");
    if (count) count.textContent = L.wordCount(target.value) + " words";
    const step = trails[state.trail].steps[state.step];
    const task = step.tasks[index];
    const id = L.taskKey(state, index);
    const ready = L.draftReady(state, task, id);
    const reveal = app.querySelector("[data-action='reveal'][data-task='" + index + "']");
    if (reveal && !state.revealed[id]) reveal.disabled = !ready;
    return;
  }
  if (target.dataset.logField !== undefined) {
    const index = Number(target.dataset.logField);
    const id = L.taskKey(state, index);
    const before = !!state.ok[id];
    state = L.setLogField(state, trails, index, target.dataset.field, target.value);
    if (!!state.ok[id] !== before) render();
    else save();
  }
});

load();
render();
