import { escapeHtml } from "./lens-lab.js";

export function mountPaceLab(container, toy, onComplete) {
  let wpm = 145;
  let picked = null;
  let testedHigh = false;

  container.innerHTML = `
    <div class="toy-head">
      <span class="toy-badge">Live Pace vs. Meaning Lab</span>
      <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
    </div>
    <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>

    <div class="pace-controls">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.25rem;">
        <label for="wpm-slider"><strong>Reading Speed:</strong> <span class="wpm-num" id="wpm-num">${wpm} WPM</span></label>
        <span class="mission-pill" id="pace-mission">○ Slide past 220 WPM to watch small words vanish</span>
      </div>
      <input id="wpm-slider" type="range" min="80" max="360" step="10" value="${wpm}" style="width:100%;">
      <div class="pace-scale">
        <span>80 WPM (Choppy)</span>
        <span>150–200 WPM (Balanced)</span>
        <span>360 WPM (Rushed)</span>
      </div>
    </div>

    <div class="passage-box" id="pace-window">
      <div style="margin-bottom:0.55rem;"><span id="pace-badge" class="feedback info" style="display:inline-block;margin:0;padding:0.2rem 0.6rem;font-size:0.76rem;font-weight:700;"></span></div>
      <div class="pace-text" id="pace-text"></div>
      <p id="pace-explain" style="margin:0.65rem 0 0;font-family:var(--font-sans);font-size:0.87rem;color:var(--ink-soft);"></p>
    </div>

    <div id="pace-probe" style="margin-top:1rem;padding-top:0.9rem;border-top:1px dashed var(--line-strong);"></div>
  `;

  const slider = container.querySelector("#wpm-slider");
  const wpmNum = container.querySelector("#wpm-num");
  const missionEl = container.querySelector("#pace-mission");
  const badgeEl = container.querySelector("#pace-badge");
  const textEl = container.querySelector("#pace-text");
  const explainEl = container.querySelector("#pace-explain");
  const probeWrap = container.querySelector("#pace-probe");

  function tryComplete() {
    if (testedHigh && picked !== null && toy.probe.options[picked].ok) {
      onComplete();
    }
  }

  function updateDisplay() {
    const mode = wpm <= 120 ? "slow" : (wpm <= 210 ? "sweet" : "rush");
    if (mode === "rush") {
      testedHigh = true;
      missionEl.textContent = "✓ High-speed word drop observed";
      missionEl.classList.add("done");
    }

    wpmNum.textContent = `${wpm} WPM`;
    badgeEl.className = `feedback ${mode === "sweet" ? "ok" : (mode === "rush" ? "bad" : "info")}`;
    badgeEl.textContent =
      mode === "slow" ? "WORD-BY-WORD · CHOPPY PHRASING"
      : mode === "sweet" ? "FITTING RATE · ACCURACY + MEANING HOLD"
      : "TOO FAST · SMALL WORDS BLUR & DROP!";

    textEl.innerHTML = toy.words.map((w) => {
      if (mode === "rush" && w.fragile) {
        return `<span class="pace-drop" title="Skipped at high speed!">${escapeHtml(w.text)}</span>`;
      }
      if (mode === "slow") {
        return `<span class="pace-chop">${escapeHtml(w.text)}</span>`;
      }
      return w.groupEnd
        ? `<span>${escapeHtml(w.text)}</span><span class="pace-slash">/</span>`
        : `<span>${escapeHtml(w.text)}</span>`;
    }).join(" ");

    explainEl.textContent =
      mode === "slow" ? "Every word is accurate, yet pausing after every single word breaks meaningful phrases into a flat list."
      : mode === "sweet" ? "Sweet spot! Words arrive in natural meaning groups, and crucial small words like 'not' and 'only' stay crystal clear."
      : "Danger zone! Pushing past your usable rate causes tiny meaning-flipping words ('not', 'only') to vanish — high WPM with broken meaning is NOT progress.";

    tryComplete();
  }

  function renderProbe() {
    probeWrap.innerHTML = `
      <p style="margin:0 0 0.55rem;font-weight:600;font-size:0.93rem;">Check: ${escapeHtml(toy.probe.prompt)}</p>
      <div class="choice-list">
        ${toy.probe.options.map((opt, i) => {
          let cls = "choice-btn";
          if (picked === i) cls += opt.ok ? " right" : " wrong";
          return `<button type="button" class="${cls}" data-pick="${i}">${escapeHtml(opt.text)}</button>`;
        }).join("")}
      </div>
      ${picked !== null ? `<div class="feedback ${toy.probe.options[picked].ok ? "ok" : "bad"}">${escapeHtml(toy.probe.options[picked].why)}${toy.probe.options[picked].ok && !testedHigh ? " (Now slide past 220 WPM above to complete the lab!)" : ""}</div>` : ""}
    `;
    probeWrap.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        picked = Number(btn.getAttribute("data-pick"));
        renderProbe();
        tryComplete();
      });
    });
  }

  slider.addEventListener("input", (e) => {
    wpm = Number(e.target.value);
    updateDisplay();
  });

  updateDisplay();
  renderProbe();
}
