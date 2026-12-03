const L = window.PTWLogic;
const trails = window.PTWTrails || [];
const app = document.querySelector("#app");
let micAllowed = false;
let micPrompt = null;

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

function proseHtml(text) {
  return String(text || "").split(/\n\n+/).map(function (para) {
    return "<p>" + esc(para).replace(/\n/g, "<br>") + "</p>";
  }).join("");
}

function passagesHtml(task) {
  if (!task.passages && !task.lines && !task.quote) return "";
  let html = "";
  if (task.passages) {
    html += "<div class=\"passages\">" + task.passages.map(function (p) {
      return "<div class=\"passage\">" + (p.h ? "<div class=\"task-label\">" + esc(p.h) + "</div>" : "") + proseHtml(p.t) + "</div>";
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
  const marks = state.rubric[id] || {};
  const selfDone = L.rubricComplete(state, task, id);
  const rubric = (task.rubric || []).map(function (line, n) {
    const mark = marks[n];
    return "<li class=\"rubric-line\"><span>" + esc(line) + "</span><span class=\"pair\">" +
      "<button class=\"bin" + (mark === "yes" ? " on" : "") + "\" data-action=\"rubric\" data-task=\"" + index + "\" data-item=\"" + n + "\" data-value=\"yes\">This draft does this</button>" +
      "<button class=\"bin" + (mark === "no" ? " on" : "") + "\" data-action=\"rubric\" data-task=\"" + index + "\" data-item=\"" + n + "\" data-value=\"no\">Not yet</button>" +
      "</span></li>";
  }).join("");
  const feedback = state.ok[id]
    ? "System check: a draft exists, every rubric line is marked met, and the reference was opened. Self-check: those marks are yours. This page has not graded the writing, and neither has another person."
    : (state.choice["f" + id] || "Write the draft. Then check each rubric line. If a line is not met, revise and check it again. Word count only shows that a draft exists.");
  const bad = !state.ok[id] && !!state.choice["f" + id];
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Write") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    passagesHtml(task) +
    "<textarea class=\"write-box\" data-draft=\"" + index + "\" data-min=\"" + (task.minWords || 12) + "\" rows=\"6\" aria-label=\"Your draft\">" + esc(draft) + "</textarea>" +
    "<p class=\"muted\"><span data-count=\"" + index + "\">" + words + " words</span> · at least " + (task.minWords || 12) + ", and a finished sentence. This number is not a writing grade.</p>" +
    "<ul class=\"rubric\">" + rubric + "</ul>" +
    "<p class=\"limit-note\">System check so far: " + (ready ? "a draft exists." : "no finished draft yet.") + " Self-check: " + (selfDone ? "every line is marked met." : "not finished.") + " Outside validation: none.</p>" +
    button(open ? "Reference open" : "Compare with the reference", "reveal", { cls: "button secondary", focus: "rv" + index, attrs: "data-task=\"" + index + "\"", disabled: open || !selfDone }) +
    (open ? "<div class=\"reference\"><div class=\"task-label\">Reference · one possible answer</div><p>" + esc(task.reference) + "</p><p class=\"muted\">Yours does not have to match these words. It has to do this job. Matching the sample is not an outside grade.</p></div>" : "") +
    button("Keep this draft", "accept-draft", { focus: "ad" + index, attrs: "data-task=\"" + index + "\"", disabled: !open || !selfDone || !!state.ok[id] }) +
    feedbackHtml(feedback, bad) + "</div>";
}

function logEntryHtml(task, index, entry, row) {
  const seconds = Number(row.seconds);
  const wpm = seconds > 0 ? L.wordsPerMinute(entry.wordCount, seconds) : null;
  const questions = (entry.questions || []).map(function (question, q) {
    const picked = row.picked ? row.picked[q] : undefined;
    const options = question.options.map(function (opt, n) {
      let cls = "choice";
      if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
      return "<button class=\"" + cls + "\" data-log=\"" + index + "\" data-entry=\"" + esc(entry.id) + "\" data-q=\"" + q + "\" data-opt=\"" + n + "\">" + esc(opt.t) + "</button>";
    }).join("");
    let feedback = "Answer this about the passage, not about your speed.";
    let bad = false;
    if (picked !== undefined) {
      feedback = question.options[picked].say;
      bad = !question.options[picked].ok;
    }
    return "<div class=\"task-block inner\"><p class=\"task-prompt\">" + esc(question.prompt) + "</p><div class=\"choice-list\">" + options + "</div>" + feedbackHtml(feedback, bad) + "</div>";
  }).join("");
  return "<div class=\"passage log-passage\"><div class=\"task-label\">" + esc(entry.label || "Passage") + "</div>" + proseHtml(entry.passage) + "<p class=\"muted\">" + entry.wordCount + " words</p></div>" +
    "<div class=\"log-grid\">" +
    "<label>Seconds <input data-log-field=\"" + index + "\" data-entry=\"" + esc(entry.id) + "\" data-field=\"seconds\" inputmode=\"numeric\" value=\"" + esc(row.seconds || "") + "\" aria-label=\"Seconds for " + esc(entry.label || "passage") + "\"></label>" +
    "<label>Words missed <input data-log-field=\"" + index + "\" data-entry=\"" + esc(entry.id) + "\" data-field=\"errors\" value=\"" + esc(row.errors || "") + "\" aria-label=\"Words missed in " + esc(entry.label || "passage") + "\"></label>" +
    "</div>" +
    (wpm !== null ? "<p class=\"muted\">Passage rate: about " + wpm + " words per minute. This uses every word in the passage divided by the time. It does not subtract missed words, so it is not a correct-word rate.</p>" : "") +
    "<p class=\"feedback bad\" data-missed-msg=\"" + esc(entry.id) + "\"" + (String(row.errors || "").trim() && !L.validMissedWords(row.errors, entry.wordCount) ? "" : " hidden") + ">" +
    (String(row.errors || "").trim() && !L.validMissedWords(row.errors, entry.wordCount) ? "Missed words must be a whole number from 0 through " + entry.wordCount + ", the number of words in this passage." : "") + "</p>" +
    questions;
}

function logHtml(task, index) {
  const id = L.taskKey(state, index);
  const log = state.log[id] || {};
  const entries = L.logEntries(task);
  const blocks = entries.map(function (entry) {
    const row = task.entries ? ((log.entries && log.entries[entry.id]) || { seconds: "", errors: "", picked: {} }) : (log.seconds !== undefined ? log : { seconds: "", errors: "", picked: {} });
    return logEntryHtml(task, index, entry, row);
  }).join("");
  const status = state.ok[id]
    ? task.okSay
    : "Record seconds and missed words for every passage (write 0 if you missed none). Then answer. The page stores the entries. It does not decide your best rate for the year.";
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Reading log") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    blocks + feedbackHtml(status, false) + "</div>";
}

function oralHtml(task, index) {
  const id = L.taskKey(state, index);
  const oral = state.oral[id] || { passes: [] };
  const passes = (oral.passes || []).map(function (pass, p) {
    const checks = (task.checks || []).map(function (check) {
      const value = pass.checks ? pass.checks[check.id] : undefined;
      return "<div class=\"rubric-line\"><span>" + esc(check.prompt) + "</span><span class=\"pair\">" +
        "<button class=\"bin" + (value === true ? " on" : "") + "\" data-action=\"oral-check\" data-task=\"" + index + "\" data-pass=\"" + p + "\" data-check=\"" + esc(check.id) + "\" data-value=\"yes\">Yes</button>" +
        "<button class=\"bin" + (value === false ? " on" : "") + "\" data-action=\"oral-check\" data-task=\"" + index + "\" data-pass=\"" + p + "\" data-check=\"" + esc(check.id) + "\" data-value=\"no\">No</button>" +
        "</span></div>";
    }).join("");
    const heard = pass.transcript ? "<p class=\"muted\">Recognized text saved in this browser, not a score: " + esc(pass.transcript) + "</p>" : "";
    const asking = micPrompt === index + ":" + p && !micAllowed;
    const notice = asking
      ? "<div class=\"limit-note\"><p>Speech recognition is optional. This page does not turn the microphone on by itself, and you can finish this reading without it.</p><p>If you continue, this browser’s speech recognition may send what you say to the browser maker or to the service that recognizes speech. This page cannot promise the sound stays only on this computer.</p><p>The recognized words are saved in this browser’s course progress as a rough mirror. They are not a score for accuracy, fluency, or expression.</p>" +
        button("I understand — start recognition", "mic-go", { attrs: "data-task=\"" + index + "\" data-pass=\"" + p + "\"" }) + "</div>"
      : "<button class=\"button secondary\" data-action=\"mic\" data-task=\"" + index + "\" data-pass=\"" + p + "\">Use speech recognition</button>";
    return "<div class=\"passage\"><div class=\"task-label\">Pass " + (p + 1) + " · " + pass.seconds + " seconds</div>" + checks + heard + notice + "</div>";
  }).join("");
  function bank(which, spec) {
    const picked = oral[which];
    const options = spec.options.map(function (opt, n) {
      let cls = "choice";
      if (picked === n) cls += opt.ok ? " is-correct" : " is-wrong";
      return "<button class=\"" + cls + "\" data-oral=\"" + index + "\" data-which=\"" + which + "\" data-opt=\"" + n + "\">" + esc(opt.t) + "</button>";
    }).join("");
    let feedback = "This question is graded by the page.";
    let bad = false;
    if (picked !== undefined) {
      feedback = spec.options[picked].say;
      bad = !spec.options[picked].ok;
    }
    return "<div class=\"task-block inner\"><p class=\"task-prompt\">" + esc(spec.prompt) + "</p><div class=\"choice-list\">" + options + "</div>" + feedbackHtml(feedback, bad) + "</div>";
  }
  const running = !!oral.startedAt;
  const status = state.ok[id]
    ? task.okSay
    : (state.choice["f" + id] || "The timer shows that time passed. Your yes/no marks are yours. Only the meaning question is graded.");
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Read aloud") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    "<div class=\"passage log-passage\">" + proseHtml(task.passage) + "</div>" +
    "<div class=\"hero-actions\">" +
    button(running ? "Timer running" : "Start reading aloud", "oral-start", { focus: "os" + index, attrs: "data-task=\"" + index + "\"", disabled: running }) +
    button("I finished this reading", "oral-finish", { cls: "button secondary", focus: "of" + index, attrs: "data-task=\"" + index + "\"", disabled: !running }) +
    "</div><p class=\"limit-note\">Passes recorded: " + (oral.passes || []).length + " of " + (task.repeats || 2) + ". The page does not hear you. A microphone, if the browser has one, is a rough mirror.</p>" +
    passes + bank("comp", task.question) + bank("limit", task.limit) + feedbackHtml(status, !state.ok[id] && !!state.choice["f" + id]) + "</div>";
}

function pairHtml(task, index) {
  const id = L.taskKey(state, index);
  const pair = state.pair[id] || { mode: "", a: "", b: "" };
  const soloOpts = task.solo.options.map(function (opt, n) {
    let cls = "choice";
    if (pair.mode === "solo" && pair.solo === n) cls += opt.ok ? " is-correct" : " is-wrong";
    return "<button class=\"" + cls + "\" data-pair=\"" + index + "\" data-opt=\"" + n + "\">" + esc(opt.t) + "</button>";
  }).join("");
  let soloFeedback = "This path is a solo adaptation. Say that you are alone, then answer from the text.";
  let soloBad = false;
  if (pair.mode === "solo" && pair.solo !== undefined) {
    soloFeedback = task.solo.options[pair.solo].say;
    soloBad = !task.solo.options[pair.solo].ok;
  }
  const pairOpts = task.pair.options.map(function (opt, n) {
    let cls = "choice";
    if (pair.mode === "pair" && pair.pick === n) cls += opt.ok ? " is-correct" : " is-wrong";
    return "<button class=\"" + cls + "\" data-pair=\"" + index + "\" data-opt=\"" + n + "\">" + esc(opt.t) + "</button>";
  }).join("");
  let pairFeedback = "Each person writes. The two sentences have to be different. Then choose what the text allows.";
  let pairBad = false;
  if (pair.mode === "pair" && pair.pick !== undefined) {
    pairFeedback = task.pair.options[pair.pick].say;
    pairBad = !task.pair.options[pair.pick].ok;
  }
  const status = state.ok[id]
    ? (pair.mode === "solo"
      ? "Solo adaptation completed. This was not collaborative learning."
      : "Two different readings are on the page. The page did not grade their quality.")
    : (state.choice["f" + id] || "Pick a path. Alone is allowed, and it is labeled as an adaptation.");
  return "<div class=\"task-block\"><div class=\"task-label\">" + esc(task.label || "Two readers") + "</div><p class=\"task-prompt\">" + esc(task.prompt) + "</p>" +
    "<div class=\"hero-actions\">" +
    button("I am alone", "pair-mode", { cls: "button secondary", attrs: "data-task=\"" + index + "\" data-mode=\"solo\"" }) +
    button("Two of us are here", "pair-mode", { cls: "button secondary", attrs: "data-task=\"" + index + "\" data-mode=\"pair\"" }) +
    "</div>" +
    (pair.mode === "solo" ? "<div class=\"task-block inner\"><p class=\"task-prompt\">" + esc(task.solo.prompt) + "</p><div class=\"choice-list\">" + soloOpts + "</div>" +
      button(pair.ack ? "Marked: I am doing this alone" : "Mark: I am doing this alone", "pair-ack", { attrs: "data-task=\"" + index + "\"", disabled: !!pair.ack }) +
      feedbackHtml(soloFeedback, soloBad) + "</div>" : "") +
    (pair.mode === "pair" ? "<div class=\"task-block inner\"><label class=\"task-prompt\">" + esc(task.pair.promptA) + "</label><textarea class=\"write-box\" data-pair-draft=\"" + index + "\" data-who=\"a\" rows=\"3\">" + esc(pair.a || "") + "</textarea><label class=\"task-prompt\">" + esc(task.pair.promptB) + "</label><textarea class=\"write-box\" data-pair-draft=\"" + index + "\" data-who=\"b\" rows=\"3\">" + esc(pair.b || "") + "</textarea><div class=\"choice-list\">" + pairOpts + "</div>" + feedbackHtml(pairFeedback, pairBad) + "</div>" : "") +
    feedbackHtml(status, false) + "</div>";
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
  if (task.kind === "oral") return oralHtml(task, index);
  if (task.kind === "pair") return pairHtml(task, index);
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
  if (action === "rubric") {
    commit(L.setRubric(state, trails, Number(target.dataset.task), Number(target.dataset.item), target.dataset.value));
    return;
  }
  if (action === "oral-start") { commit(L.startOral(state, Number(target.dataset.task))); return; }
  if (action === "oral-finish") { commit(L.finishOral(state, trails, Number(target.dataset.task))); return; }
  if (action === "oral-check") {
    commit(L.setOralCheck(state, trails, Number(target.dataset.task), Number(target.dataset.pass), target.dataset.check, target.dataset.value === "yes"));
    return;
  }
  if (action === "mic") {
    if (!micAllowed) {
      micPrompt = target.dataset.task + ":" + target.dataset.pass;
      render();
      return;
    }
    startMic(Number(target.dataset.task), Number(target.dataset.pass), target);
    return;
  }
  if (action === "mic-go") {
    const taskIndex = Number(target.dataset.task);
    const passIndex = Number(target.dataset.pass);
    micAllowed = true;
    micPrompt = null;
    render();
    const btn = app.querySelector("[data-action=mic][data-task='" + taskIndex + "'][data-pass='" + passIndex + "']");
    if (btn) startMic(taskIndex, passIndex, btn);
    return;
  }
  if (target.dataset.oral !== undefined) {
    commit(L.answerOral(state, trails, Number(target.dataset.oral), target.dataset.which, Number(target.dataset.opt)));
    return;
  }
  if (action === "pair-mode") { commit(L.setPairMode(state, Number(target.dataset.task), target.dataset.mode)); return; }
  if (action === "pair-ack") { commit(L.ackSolo(state, trails, Number(target.dataset.task))); return; }
  if (target.dataset.pair !== undefined && target.dataset.opt !== undefined) {
    commit(L.answerPair(state, trails, Number(target.dataset.pair), Number(target.dataset.opt)));
    return;
  }
  if (target.dataset.log !== undefined) {
    commit(L.answerLog(state, trails, Number(target.dataset.log), Number(target.dataset.q), Number(target.dataset.opt), target.dataset.entry));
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
    const idBefore = L.taskKey(state, index);
    const hadMarks = state.rubric[idBefore] && Object.keys(state.rubric[idBefore]).length;
    state = L.setDraft(state, index, target.value, min);
    save();
    if (hadMarks) {
      render();
      const box = app.querySelector("[data-draft='" + index + "']");
      if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
      return;
    }
    const count = app.querySelector("[data-count=\"" + index + "\"]");
    if (count) count.textContent = L.wordCount(target.value) + " words";
    const step = trails[state.trail].steps[state.step];
    const task = step.tasks[index];
    const id = L.taskKey(state, index);
    const reveal = app.querySelector("[data-action='reveal'][data-task='" + index + "']");
    if (reveal && !state.revealed[id]) reveal.disabled = !L.rubricComplete(state, task, id);
    return;
  }
  if (target.dataset.pairDraft !== undefined) {
    state = L.setPairDraft(state, Number(target.dataset.pairDraft), target.dataset.who, target.value);
    save();
    return;
  }
  if (target.dataset.logField !== undefined) {
    const index = Number(target.dataset.logField);
    const id = L.taskKey(state, index);
    const before = !!state.ok[id];
    const caret = target.selectionStart;
    state = L.setLogField(state, trails, index, target.dataset.field, target.value, target.dataset.entry);
    const flipped = !!state.ok[id] !== before;
    if (target.dataset.field === "errors") syncMissedNote(index, target.dataset.entry, target.value);
    if (flipped) {
      render();
      const again = app.querySelector("[data-log-field='" + index + "'][data-entry='" + target.dataset.entry + "'][data-field='" + target.dataset.field + "']");
      if (again) {
        again.focus();
        const pos = Math.min(caret == null ? again.value.length : caret, again.value.length);
        again.setSelectionRange(pos, pos);
      }
    } else save();
  }
});

function syncMissedNote(taskIndex, entryId, value) {
  const step = trails[state.trail].steps[state.step];
  const task = step.tasks[taskIndex];
  const entries = L.logEntries(task);
  const entry = entries.filter(function (item) { return item.id === entryId; })[0] || entries[0];
  const note = app.querySelector("[data-missed-msg='" + entryId + "']");
  if (!note || !entry) return;
  const bad = String(value || "").trim() && !L.validMissedWords(value, entry.wordCount);
  note.hidden = !bad;
  note.textContent = bad ? "Missed words must be a whole number from 0 through " + entry.wordCount + ", the number of words in this passage." : "";
}

function startMic(taskIndex, passIndex, buttonEl) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    buttonEl.textContent = "Speech recognition unavailable";
    return;
  }
  const rec = new SR();
  rec.lang = "en-US";
  rec.onresult = function (event) {
    const text = event.results && event.results[0] && event.results[0][0] ? event.results[0][0].transcript : "";
    commit(L.setOralTranscript(state, taskIndex, passIndex, text));
  };
  rec.onerror = function () { buttonEl.textContent = "Recognition failed"; };
  try { rec.start(); buttonEl.textContent = "Listening…"; } catch (err) { buttonEl.textContent = "Recognition failed"; }
}

load();
render();
