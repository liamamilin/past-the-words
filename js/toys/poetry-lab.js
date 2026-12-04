import { escapeHtml } from "./lens-lab.js";

const LETTERS = ["", "A", "B", "C", "D"];

export function mountPoetryLab(container, toy, onComplete) {
  let poemIdx = 0;
  let labels = {};
  let beats = new Set();
  let feedback = null;
  const solved = new Set();

  function cur() { return toy.poems[poemIdx]; }

  function nextUnsolved() {
    for (let i = 0; i < toy.poems.length; i++) {
      if (!solved.has(i)) return i;
    }
    return -1;
  }

  function render() {
    const poem = cur();
    const isMeter = poem.mode === "meter";
    const nextIdx = nextUnsolved();

    const bodyHtml = isMeter ? `
      <div class="poem-box">
        <div class="meter-row">
          ${poem.syllables.map((syl, i) => `
            <button type="button" class="syl-btn ${beats.has(i) ? "stressed" : ""}" data-syl="${i}" aria-pressed="${beats.has(i)}">
              <span class="syl-mark">${beats.has(i) ? "´" : "˘"}</span>
              <span>${escapeHtml(syl)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : `
      <div class="poem-box">
        ${poem.lines.map((line, i) => {
          const val = labels[i] || "";
          return `
            <div class="poem-row">
              <span>${escapeHtml(line)}</span>
              <button type="button" class="rhyme-btn ${val ? "set" : ""}" data-line="${i}" aria-label="Rhyme letter for line ${i + 1}">${escapeHtml(val || "?")}</button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Poetry Sound, Rhyme & Meter Lab</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt"><strong>Lab ${poemIdx + 1}/${toy.poems.length}:</strong> ${escapeHtml(poem.prompt)}</p>
      ${bodyHtml}
      <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn-primary" data-check>${isMeter ? "Check Beat Pattern" : "Check Rhyme Scheme"}</button>
        <button type="button" data-reset>Reset</button>
        ${toy.poems.length > 1 ? `
          <div style="margin-left:auto;display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${toy.poems.map((p, i) => `<button type="button" class="${i === poemIdx ? "btn-primary" : ""}" data-poem="${i}">${solved.has(i) ? "✓ " : ""}${escapeHtml(p.tab)}</button>`).join("")}
          </div>
        ` : ""}
      </div>
      ${feedback ? `
        <div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>
        ${feedback.ok && nextIdx !== -1 ? `<div style="margin-top:0.7rem;"><button type="button" class="btn-primary" data-next-poem="${nextIdx}">Next Lab: ${escapeHtml(toy.poems[nextIdx].tab)} →</button></div>` : ""}
      ` : ""}
    `;

    container.querySelectorAll("[data-line]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-line"));
        const next = (LETTERS.indexOf(labels[i] || "") + 1) % LETTERS.length;
        labels[i] = LETTERS[next];
        feedback = null;
        render();
      });
    });

    container.querySelectorAll("[data-syl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-syl"));
        if (beats.has(i)) beats.delete(i);
        else beats.add(i);
        feedback = null;
        render();
      });
    });

    container.querySelector("[data-reset]")?.addEventListener("click", () => {
      labels = {};
      beats = new Set();
      feedback = null;
      render();
    });

    container.querySelectorAll("[data-poem], [data-next-poem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        poemIdx = Number(btn.getAttribute("data-poem") ?? btn.getAttribute("data-next-poem"));
        labels = {};
        beats = new Set();
        feedback = null;
        render();
      });
    });

    container.querySelector("[data-check]")?.addEventListener("click", () => {
      if (isMeter) {
        const want = new Set(poem.stressed);
        const ok = want.size === beats.size && [...want].every((i) => beats.has(i));
        if (ok) {
          solved.add(poemIdx);
          feedback = { ok: true, text: poem.okWhy };
          if (solved.size === toy.poems.length) onComplete();
        } else {
          feedback = { ok: false, text: poem.hint };
        }
      } else {
        const got = poem.lines.map((_, i) => labels[i] || "").join("");
        if (got === poem.scheme) {
          solved.add(poemIdx);
          feedback = { ok: true, text: poem.okWhy };
          if (solved.size === toy.poems.length) onComplete();
        } else {
          feedback = { ok: false, text: `You mapped "${got || "(empty)"}". ${poem.hint}` };
        }
      }
      render();
    });
  }

  render();
}
