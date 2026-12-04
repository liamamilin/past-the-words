import { escapeHtml } from "./lens-lab.js";

export function mountEvidenceLab(container, toy, onComplete) {
  let caseIdx = 0;
  let picked = null;
  const solved = new Set();

  function cur() { return toy.cases[caseIdx]; }

  function nextUnsolved() {
    for (let i = 0; i < toy.cases.length; i++) {
      if (!solved.has(i)) return i;
    }
    return -1;
  }

  function render() {
    const item = cur();
    const res = picked !== null ? item.segments[picked] : null;
    const nextIdx = nextUnsolved();

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">${escapeHtml(toy.badge || "Textual Evidence Lab")}</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt"><strong>Case ${caseIdx + 1}/${toy.cases.length}:</strong> ${escapeHtml(item.prompt)}</p>
      <div class="ev-passage" role="group" aria-label="Clickable passage">
        ${item.segments.map((seg, i) => {
          let cls = "ev-seg";
          if (picked === i) cls += seg.ok ? " right" : " wrong";
          return `<button type="button" class="${cls}" data-seg="${i}">${escapeHtml(seg.text)}</button>`;
        }).join("")}
      </div>
      ${toy.cases.length > 1 ? `
        <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
          ${toy.cases.map((_, i) => `
            <button type="button" class="${i === caseIdx ? "btn-primary" : ""}" data-case="${i}">
              ${solved.has(i) ? "✓ " : ""}Case ${i + 1}
            </button>
          `).join("")}
        </div>
      ` : ""}
      ${res ? `
        <div class="feedback ${res.ok ? "ok" : "bad"}">${escapeHtml(res.why)}</div>
        ${res.ok && nextIdx !== -1 ? `<div style="margin-top:0.7rem;"><button type="button" class="btn-primary" data-next-case="${nextIdx}">Next Case (${nextIdx + 1}/${toy.cases.length}) →</button></div>` : ""}
      ` : ""}
    `;

    container.querySelectorAll("[data-seg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        picked = Number(btn.getAttribute("data-seg"));
        if (item.segments[picked].ok) {
          solved.add(caseIdx);
          if (solved.size === toy.cases.length) onComplete();
        }
        render();
      });
    });

    container.querySelectorAll("[data-case], [data-next-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        caseIdx = Number(btn.getAttribute("data-case") ?? btn.getAttribute("data-next-case"));
        picked = null;
        render();
      });
    });
  }

  render();
}
