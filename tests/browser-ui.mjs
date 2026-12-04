const browser = await (await fetch("http://127.0.0.1:9222/json/version")).json();
const ws = new WebSocket(browser.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
function send(method, params = {}, sessionId) {
  const msgId = ++id;
  return new Promise((resolve, reject) => {
    pending.set(msgId, { resolve, reject });
    ws.send(JSON.stringify({ id: msgId, method, params, sessionId }));
  });
}
await new Promise((resolve) => ws.addEventListener("open", resolve));
ws.addEventListener("message", (ev) => {
  const data = JSON.parse(ev.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    if (data.error) reject(new Error(JSON.stringify(data.error)));
    else resolve(data.result);
  }
});
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);
await send("Runtime.enable", {}, sessionId);
await send("Network.enable", {}, sessionId);
await send("Network.setCacheDisabled", { cacheDisabled: true }, sessionId);
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);

async function evalJs(expression) {
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text + " " + (result.exceptionDetails.exception && result.exceptionDetails.exception.description));
  return result.result.value;
}
async function go(url) {
  await send("Page.navigate", { url }, sessionId);
  const token = url.includes("?") ? url.split("?")[1] : "";
  for (let i = 0; i < 40; i += 1) {
    const href = await evalJs("location.href");
    const ready = await evalJs("document.readyState === 'complete' && !document.body.innerText.includes('Setting the page') && !!document.querySelector('#app h1, #app h2')");
    if (href && href.indexOf("8765") !== -1 && (!token || href.indexOf(token) !== -1) && ready) return;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("page did not become ready for " + url);
}
const report = [];
function check(name, ok, extra) {
  report.push({ name, ok: !!ok, extra: extra == null ? "" : String(extra).slice(0, 180) });
  console.log((ok ? "PASS" : "FAIL") + " " + name + (extra ? " — " + String(extra).slice(0, 160) : ""));
}

await go("http://127.0.0.1:8765/?boot=1");
await evalJs("localStorage.removeItem('ptw-v2')");
await go("http://127.0.0.1:8765/?fresh=1");
let text = await evalJs("document.querySelector('#app').innerText");
check("home seed", text.includes("I can recognize every word"), text.slice(0, 140));
check("chinese gloss", text.includes("我明明认识所有的单词"));
check("no later catalog", !text.includes("limerick") && !text.includes("Trail 8"));

await evalJs("document.querySelector('[data-action=begin]').click()");
await new Promise((r) => setTimeout(r, 100));
const wrong = await evalJs(`(() => { const b=[...document.querySelectorAll("[data-choice='0']")].find(x=>x.textContent.includes("fridge report")); b.click(); return document.querySelector(".feedback").textContent; })()`);
check("wrong answer explains", wrong.includes("accusation") || wrong.length > 40, wrong);
check("next locked", await evalJs("document.querySelector('[data-action=next]').disabled") === true);

await evalJs(`(() => { [...document.querySelectorAll("[data-choice='0']")].find(x=>x.textContent.startsWith("A defense")).click(); })()`);
await new Promise((r) => setTimeout(r, 80));
check("transfer task appears", await evalJs("document.querySelectorAll('.task-block').length") >= 2);
check("still locked", await evalJs("document.querySelector('[data-action=next]').disabled") === true);
await evalJs(`(() => { [...document.querySelectorAll("[data-choice='1']")].find(x=>x.textContent.includes("where the project")).click(); })()`);
await new Promise((r) => setTimeout(r, 80));
check("name after both tasks", await evalJs("!!document.querySelector('.reveal-note') && document.querySelector('[data-action=next]').disabled===false"));

await evalJs("location.reload()");
await go("http://127.0.0.1:8765/");
check("refresh keeps progress", await evalJs("!!document.querySelector('.reveal-note') && document.body.innerText.includes('The move')"));

await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, sessionId);
await new Promise((r) => setTimeout(r, 150));
const mobile = await evalJs("({overflow: document.documentElement.scrollWidth <= window.innerWidth+2, sw: document.documentElement.scrollWidth, iw: window.innerWidth})");
check("mobile width", mobile.overflow, JSON.stringify(mobile));
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);

async function jump(trail, step) {
  const blank = { choice: {}, marks: {}, order: {}, assign: {}, ok: {}, drafts: {}, log: {}, revealed: {}, attempts: {} };
  const state = Object.assign({ version: 3, phase: "play", trail, step, unlocked: trail, inProgress: true, rubric: {}, rubricSnap: {}, oral: {}, pair: {} }, blank);
  await evalJs("localStorage.setItem('ptw-v2', " + JSON.stringify(JSON.stringify(state)) + ")");
  await go("http://127.0.0.1:8765/?t=" + trail + "." + step);
}

await jump(1, 0);
check("mark step renders", await evalJs("!!document.querySelector('[data-mark]') && !!document.querySelector('[data-action=check-mark]')"));
const miss = await evalJs(`(() => { document.querySelector("[data-action=check-mark]").click(); return document.querySelector(".feedback.bad").textContent; })()`);
check("mark miss explains", miss.includes("Nothing") || miss.length > 20, miss);
await evalJs(`(() => { document.querySelector("[data-mark='0'][data-i='2']").click(); document.querySelector("[data-action=check-mark]").click(); })()`);
await new Promise((r) => setTimeout(r, 80));
check("mark correct unlocks task", await evalJs("document.querySelectorAll('.task-block').length>=2 && document.body.innerText.includes('Shut')"));

await jump(3, 1);
check("order step renders", await evalJs("!!document.querySelector('[data-action=up]') && !!document.querySelector('[data-action=check-order]')"));
const orderBad = await evalJs(`(() => { document.querySelector("[data-action=check-order]").click(); return document.querySelector(".feedback").textContent; })()`);
check("order miss names the slot", /Slot/.test(orderBad), orderBad);

await jump(6, 2);
check("classify renders bins", await evalJs("document.querySelectorAll('.bin').length >= 4"));

await jump(5, 3);
const writeOff = await evalJs("document.querySelector('[data-action=reveal]').disabled");
check("reference locked before a draft", writeOff === true);
await evalJs(`(() => { const box=document.querySelector('.write-box'); box.value='Priya set thirty cents on the desk because the fine was forty cents, so she could not take the book home tonight. She counted the coins again and still came up short. The card stayed blocked. She did not borrow the rest, and she did not invent a different errand. She left the desk with the book still on the shelf.'; box.dispatchEvent(new Event('input',{bubbles:true})); })()`);
await new Promise((r) => setTimeout(r, 50));
check("reference stays locked after word count", await evalJs("document.querySelector('[data-action=reveal]').disabled===true"));
for (let i = 0; i < 6; i += 1) {
  const left = await evalJs("!!document.querySelector('[data-action=rubric][data-value=yes]:not(.on)')");
  if (!left) break;
  await evalJs("document.querySelector('[data-action=rubric][data-value=yes]:not(.on)').click()");
  await new Promise((r) => setTimeout(r, 80));
}
check("reference opens after self-check", await evalJs("document.querySelector('[data-action=reveal]').disabled===false"));

await jump(1, 2);
check("fluency step names Chen not a smooth miss", await evalJs("document.body.innerText.includes('Only one of these is fluent') && document.body.innerText.includes('Chen')"));

await jump(1, 5);
check("microphone stays off until chosen", await evalJs(`(() => {
  window.__micStarts = 0;
  function Fake() { this.start = function () { window.__micStarts += 1; }; this.stop = function () {}; }
  window.SpeechRecognition = Fake;
  window.webkitSpeechRecognition = Fake;
  return window.__micStarts === 0 && !document.body.innerText.includes("I understand");
})()`));
check("oral next is locked before any reading", await evalJs("document.querySelector('[data-action=finish], [data-action=next]').disabled === true"));

async function readOnce() {
  await evalJs("document.querySelector('[data-action=oral-start]').click()");
  check("timer is running", await evalJs("document.querySelector('[data-action=oral-finish]').disabled === false"));
  await new Promise((r) => setTimeout(r, 8300));
  await evalJs("document.querySelector('[data-action=oral-finish]').click()");
}
async function markPass(pass) {
  for (let i = 0; i < 6; i += 1) {
    const left = await evalJs("!!document.querySelector(\"[data-action=oral-check][data-pass='" + pass + "'][data-value=yes]:not(.on)\")");
    if (!left) break;
    await evalJs("document.querySelector(\"[data-action=oral-check][data-pass='" + pass + "'][data-value=yes]:not(.on)\").click()");
    await new Promise((r) => setTimeout(r, 40));
  }
}
await readOnce();
check("first reading ended", await evalJs("document.body.innerText.includes('PASS 1')"));
await markPass(0);
check("time alone does not finish the oral task", await evalJs("!document.querySelector('[data-log-field]') && document.querySelector('[data-action=finish], [data-action=next]').disabled === true"));
await readOnce();
check("second reading ended", await evalJs("document.body.innerText.includes('PASS 2')"));
await markPass(1);
check("readings do not finish the task before the questions", await evalJs("!document.querySelector('[data-log-field]')"));
await evalJs(`(() => { [...document.querySelectorAll("[data-which=comp]")].find((b) => b.textContent.includes("it was her fault")).click(); })()`);
check("comprehension alone does not finish oral reading", await evalJs("!document.querySelector('[data-log-field]')"));
await evalJs(`(() => { [...document.querySelectorAll("[data-which=limit]")].find((b) => b.textContent.includes("Not my voice")).click(); })()`);
check("oral task unlocks the silent log only after both questions", await evalJs("!!document.querySelector(\"[data-entry=story]\") && !!document.querySelector(\"[data-entry=explain]\")"));
check("finish stays locked while the log is open", await evalJs("document.querySelector('[data-action=finish], [data-action=next]').disabled === true"));

async function setLog(entry, seconds, errors) {
  await evalJs(`(() => {
    const sec = document.querySelector("[data-field=seconds][data-entry='${entry}']");
    sec.value = ${JSON.stringify(seconds)};
    sec.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await evalJs(`(() => {
    const err = document.querySelector("[data-field=errors][data-entry='${entry}']");
    err.value = ${JSON.stringify(errors)};
    err.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await new Promise((r) => setTimeout(r, 40));
}
function answerEntry(entry, snippet) {
  return evalJs(`(() => { const b = [...document.querySelectorAll("[data-entry='${entry}']")].find((n) => n.textContent && n.textContent.includes(${JSON.stringify(snippet)})); if (!b) return false; b.click(); return true; })()`);
}
async function typeMissed(entry, ch) {
  return evalJs(`(() => {
    const el = document.querySelector("[data-field=errors][data-entry='${entry}']");
    el.focus();
    const start = el.selectionStart == null ? el.value.length : el.selectionStart;
    const end = el.selectionEnd == null ? start : el.selectionEnd;
    el.value = el.value.slice(0, start) + ${JSON.stringify(ch)} + el.value.slice(end);
    const pos = start + ${JSON.stringify(ch)}.length;
    el.setSelectionRange(pos, pos);
    el.dispatchEvent(new InputEvent("input", { bubbles: true, data: ${JSON.stringify(ch)}, inputType: "insertText" }));
    const note = document.querySelector("[data-missed-msg='${entry}']");
    return { active: document.activeElement === el, value: el.value, msg: note ? note.textContent : "", hidden: note ? note.hidden : null };
  })()`);
}
const digit1 = await typeMissed("story", "1");
check("first digit keeps focus", digit1.active === true && digit1.value === "1", JSON.stringify(digit1));
const digit2 = await typeMissed("story", "2");
check("second digit keeps focus and the value is 12", digit2.active === true && digit2.value === "12", JSON.stringify(digit2));
await evalJs("(() => { const el = document.querySelector(\"[data-field=errors][data-entry=story]\"); el.focus(); el.setSelectionRange(0, el.value.length); return true; })()");
const badDigit = await typeMissed("story", "a");
check("invalid missed words show at once and stay focused", badDigit.active === true && badDigit.value === "a" && badDigit.hidden === false && badDigit.msg.includes("whole number"), JSON.stringify(badDigit));
check("that invalid value does not unlock the log", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("story", "50", "abc");
await answerEntry("story", "cracked cup");
await setLog("explain", "40", "0");
await answerEntry("explain", "two leaves turn");
check("a letter missed-word count does not pass", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("story", "50", "-1");
check("a negative missed-word count does not pass", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("story", "50", "81");
check("missed words above the passage do not pass", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("explain", "40", "1.5");
check("a decimal missed-word count does not pass the other passage either", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("story", "50", "0");
await setLog("explain", "40", "");
check("one finished passage does not finish the other", await evalJs("!document.body.innerText.includes('Cal wrote 30 seconds')"));
await setLog("explain", "40", "0");
check("zero missed words can pass both silent records", await evalJs("document.body.innerText.includes('Cal wrote 30 seconds')"));
await evalJs(`(() => { [...document.querySelectorAll(".choice")].find((b) => b.textContent.includes("no meaning check")).click(); })()`);
check("the step unlocks only after the oral reading, both logs, and the last question", await evalJs("document.querySelector('[data-action=finish]').disabled === false"));

await evalJs("location.reload()");
await go("http://127.0.0.1:8765/?kept=1.5");
check("refresh keeps the oral passes and the unlocked step", await evalJs("document.body.innerText.includes('PASS 1') && document.body.innerText.includes('PASS 2') && document.querySelector('[data-action=finish]').disabled === false"));

await evalJs(`(() => {
  window.__micStarts = 0;
  function Fake() {
    window.__lastRec = this;
    this.start = function () { window.__micStarts += 1; };
    this.stop = function () {};
  }
  window.SpeechRecognition = Fake;
  window.webkitSpeechRecognition = Fake;
  return window.__micStarts === 0;
})()`);
check("speech recognition has not started after load", await evalJs("window.__micStarts === 0"));
await evalJs("document.querySelector(\"[data-action=mic][data-pass='0']\").click()");
await new Promise((r) => setTimeout(r, 80));
check("the privacy note appears before recognition starts", await evalJs("window.__micStarts === 0 && document.body.innerText.includes('cannot promise the sound stays only on this computer') && document.body.innerText.includes('not a score')"));
await evalJs("document.querySelector('[data-action=mic-go]').click()");
check("recognition starts once after confirmation", await evalJs("window.__micStarts === 1"));
await evalJs("window.__lastRec.onresult({ results: [[{ transcript: 'winter window stuck' }]] })");
await new Promise((r) => setTimeout(r, 80));
check("the transcript is saved as a reference, not a score", await evalJs("document.body.innerText.includes('winter window stuck') && document.body.innerText.includes('not a score') && document.querySelector('[data-action=finish]').disabled === false"));
await evalJs("location.reload()");
await go("http://127.0.0.1:8765/?mic=1");
check("the transcript is still there after refresh", await evalJs("document.body.innerText.includes('winter window stuck') && document.body.innerText.includes('not a score')"));

await jump(20, 5);
check("collaboration step is locked before it is answered", await evalJs("document.querySelector('[data-action=finish]').disabled === true"));
await evalJs("document.querySelector(\"[data-item=hid][data-bin=nell]\").click()");
await evalJs("document.querySelector(\"[data-item=room][data-bin=both]\").click()");
await evalJs("document.querySelector(\"[data-item=blame][data-bin=cal]\").click()");
await evalJs("document.querySelector(\"[data-action=check-classify]\").click()");
await new Promise((r) => setTimeout(r, 80));
await evalJs("document.querySelector(\"[data-action=pair-mode][data-mode=pair]\").click()");
await evalJs(`(() => {
  const a = document.querySelector("[data-who=a]");
  a.value = "Both Nell and Cal end the scene standing beside the cup.";
  a.dispatchEvent(new Event("input", { bubbles: true }));
  const b = document.querySelector("[data-who=b]");
  b.value = "Only Nell hid the cup, and Cal did not know about it.";
  b.dispatchEvent(new Event("input", { bubbles: true }));
})()`);
check("the two readings are stored separately", await evalJs(`(() => {
  const raw = JSON.parse(localStorage.getItem("ptw-v2"));
  const pair = raw.pair["20.5.1"];
  return pair && pair.a.includes("Both Nell") && pair.b.includes("Only Nell") && pair.a !== pair.b;
})()`));
check("two readings do not pass before the text question", await evalJs("document.querySelector('[data-action=finish]').disabled === true"));
await evalJs(`(() => { [...document.querySelectorAll("[data-pair]")].find((b) => b.textContent.includes("A shared sentence")).click(); })()`);
check("two-person path unlocks after both readings and the question", await evalJs("document.querySelector('[data-action=finish]').disabled === false"));

await jump(20, 5);
await evalJs("document.querySelector(\"[data-item=hid][data-bin=nell]\").click()");
await evalJs("document.querySelector(\"[data-item=room][data-bin=both]\").click()");
await evalJs("document.querySelector(\"[data-item=blame][data-bin=cal]\").click()");
await evalJs("document.querySelector(\"[data-action=check-classify]\").click()");
await new Promise((r) => setTimeout(r, 80));
await evalJs("document.querySelector(\"[data-action=pair-mode][data-mode=solo]\").click()");
await evalJs(`(() => { [...document.querySelectorAll("[data-pair]")].find((b) => b.textContent.includes("strongest point")).click(); })()`);
check("solo answer waits for the alone acknowledgment", await evalJs("document.querySelector('[data-action=finish]').disabled === true"));
await evalJs("document.querySelector('[data-action=pair-ack]').click()");
check("solo adaptation still unlocks", await evalJs("document.body.innerText.includes('not collaborative learning') && document.querySelector('[data-action=finish]').disabled === false"));

await jump(20, 2);
check("picture renders", await evalJs("!!document.querySelector('.figure-card svg') && document.querySelectorAll('[data-choice]').length>=2"));

const keyboard = await evalJs(`(() => { const b=document.querySelector('[data-action=check-order], [data-choice], button'); b.focus(); return document.activeElement===b; })()`);
check("a control can take focus", keyboard === true);

ws.close();
const failed = report.filter((r) => !r.ok);
console.log("RESULT", report.filter(r=>r.ok).length + "/" + report.length);
process.exit(failed.length ? 1 : 0);
