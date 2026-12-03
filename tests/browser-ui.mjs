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
await evalJs(`(() => { document.querySelector("[data-mark='0'][data-i='0']").click(); document.querySelector("[data-action=check-mark]").click(); })()`);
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
await evalJs(`(() => { const box=document.querySelector('.write-box'); box.value='Priya set thirty cents on the desk because the fine was forty cents, so she could not take the book home tonight.'; box.dispatchEvent(new Event('input',{bubbles:true})); })()`);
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
check("oral reading is on the page", await evalJs("!!document.querySelector('[data-action=oral-start]') && document.body.innerText.includes('does not hear')"));

await jump(20, 2);
check("picture renders", await evalJs("!!document.querySelector('.figure-card svg') && document.querySelectorAll('[data-choice]').length>=2"));

const keyboard = await evalJs(`(() => { const b=document.querySelector('[data-action=check-order], [data-choice], button'); b.focus(); return document.activeElement===b; })()`);
check("a control can take focus", keyboard === true);

ws.close();
const failed = report.filter((r) => !r.ok);
console.log("RESULT", report.filter(r=>r.ok).length + "/" + report.length);
process.exit(failed.length ? 1 : 0);
