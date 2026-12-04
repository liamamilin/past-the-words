import { escapeHtml } from "./lens-lab.js";

export function mountVennLab(container, toy, onComplete) {
  let caseIdx = 0;
  let itemIdx = 0;
  let score = 0;
  let feedback = null;
  let locked = false;
  const placed = { left: [], both: [], right: [] };
  const solvedCases = new Set();

  function cur() { return toy.cases[caseIdx]; }

  function nextUnsolved() {
    for (let i = 0; i < toy.cases.length; i++) {
      if (!solvedCases.has(i)) return i;
    }
    return -1;
  }

  function resetCase() {
    itemIdx = 0;
    score = 0;
    feedback = null;
    locked = false;
    placed.left = [];
    placed.both = [];
    placed.right = [];
  }

  function render() {
    const c = cur();
    const done = itemIdx >= c.items.length;
    if (done) {
      solvedCases.add(caseIdx);
      if (solvedCases.size === toy.cases.length) onComplete();
    }
    const nextIdx = nextUnsolved();
    const activeItem = !done ? c.items[itemIdx] : null;

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Interactive Venn Comparator</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt"><strong>Comparison ${caseIdx + 1}/${toy.cases.length}:</strong> ${escapeHtml(c.prompt)}</p>

      <div class="venn-excerpts">
        <div class="venn-excerpt">
          <strong>A · ${escapeHtml(c.leftLabel)}</strong>
          <p>${escapeHtml(c.leftText)}</p>
        </div>
        <div class="venn-excerpt">
          <strong>B · ${escapeHtml(c.rightLabel)}</strong>
          <p>${escapeHtml(c.rightText)}</p>
        </div>
      </div>

      <div class="venn-board">
        <div class="venn-col left">
          <div class="venn-col-head">Only A (${escapeHtml(c.leftLabel)})</div>
          <ul>${placed.left.map((t) => `<li>${escapeHtml(t)}</li>`).join("") || `<li class="empty">—</li>`}</ul>
        </div>
        <div class="venn-col both">
          <div class="venn-col-head">Both (Overlap)</div>
          <ul>${placed.both.map((t) => `<li>${escapeHtml(t)}</li>`).join("") || `<li class="empty">—</li>`}</ul>
        </div>
        <div class="venn-col right">
          <div class="venn-col-head">Only B (${escapeHtml(c.rightLabel)})</div>
          <ul>${placed.right.map((t) => `<li>${escapeHtml(t)}</li>`).join("") || `<li class="empty">—</li>`}</ul>
        </div>
      </div>

      ${!done ? `
        <div class="sorter-deck" style="margin-top:0.85rem;">
          <div class="sorter-progress">Trait ${itemIdx + 1} of ${c.items.length}</div>
          <p class="sorter-item-text">${escapeHtml(activeItem.text)}</p>
        </div>
        <div class="sorter-bins" style="grid-template-columns:repeat(3,1fr);">
          <button type="button" class="bin-btn" data-zone="left"><strong>Only A</strong><small>${escapeHtml(c.leftLabel)}</small></button>
          <button type="button" class="bin-btn" data-zone="both"><strong>Both</strong><small>Shared overlap</small></button>
          <button type="button" class="bin-btn" data-zone="right"><strong>Only B</strong><small>${escapeHtml(c.rightLabel)}</small></button>
        </div>
        ${feedback ? `
          <div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>
          ${feedback.ok ? `<div style="margin-top:0.65rem;"><button type="button" class="btn-primary" data-next>Next Trait →</button></div>` : ""}
        ` : ""}
      ` : `
        <div class="feedback ok"><strong>Venn Diagram Complete (${score}/${c.items.length} first-try)!</strong> You mapped the exact differences and shared overlap.</div>
        ${nextIdx !== -1 ? `<div style="margin-top:0.7rem;"><button type="button" class="btn-primary" data-next-case="${nextIdx}">Next Comparison: ${escapeHtml(toy.cases[nextIdx].tab)} →</button></div>` : ""}
      `}

      ${toy.cases.length > 1 ? `
        <div style="margin-top:0.85rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
          ${toy.cases.map((cs, i) => `
            <button type="button" class="${i === caseIdx ? "btn-primary" : ""}" data-case="${i}">
              ${solvedCases.has(i) ? "✓ " : ""}${escapeHtml(cs.tab)}
            </button>
          `).join("")}
        </div>
      ` : ""}
    `;

    container.querySelectorAll("[data-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked || !activeItem) return;
        const zone = btn.getAttribute("data-zone");
        const ok = zone === activeItem.zone;
        if (ok) {
          if (!feedback) score += 1;
          locked = true;
          placed[zone].push(activeItem.text);
          feedback = { ok: true, text: activeItem.why };
        } else {
          feedback = { ok: false, text: activeItem.miss || "Re-check both excerpts above — does this trait hold for A, B, or both?" };
        }
        render();
      });
    });

    container.querySelector("[data-next]")?.addEventListener("click", () => {
      itemIdx += 1;
      feedback = null;
      locked = false;
      render();
    });

    container.querySelectorAll("[data-case], [data-next-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        caseIdx = Number(btn.getAttribute("data-case") ?? btn.getAttribute("data-next-case"));
        resetCase();
        render();
      });
    });
  }

  render();
}
