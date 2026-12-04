import { escapeHtml } from "./lens-lab.js";

const NODES = [
  { id: "intro", label: "1. Introduction", x: 58, y: 162 },
  { id: "rising", label: "2. Rising Action", x: 175, y: 105 },
  { id: "climax", label: "3. Climax", x: 280, y: 38 },
  { id: "falling", label: "4. Falling Action", x: 388, y: 105 },
  { id: "conclusion", label: "5. Conclusion", x: 498, y: 162 }
];

export function plotNodes() {
  return NODES;
}

export function mountPlotArchitect(container, toy, onComplete) {
  let pickedBeat = null;
  let placed = {}; // nodeId -> beatId
  let feedback = null;

  function beatById(id) {
    return toy.beats.find((b) => b.id === id) || null;
  }

  function render() {
    const usedIds = new Set(Object.values(placed));

    const svgNodes = NODES.map((n) => {
      const b = placed[n.id] ? beatById(placed[n.id]) : null;
      const cls = `plot-node${b ? " filled" : ""}${pickedBeat && !b ? " target" : ""}`;
      const short = b ? (b.short || b.text.slice(0, 16) + "…") : "Drop beat";
      return `
        <g>
          <circle class="${cls}" cx="${n.x}" cy="${n.y}" r="18" data-node="${n.id}" role="button" tabindex="0" aria-label="${escapeHtml(n.label)}" />
          <text class="plot-label" x="${n.x}" y="${n.y + 32}" text-anchor="middle">${escapeHtml(n.label)}</text>
          <text class="plot-beat" x="${n.x}" y="${n.y - 24}" text-anchor="middle">${escapeHtml(short)}</text>
        </g>
      `;
    }).join("");

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">Plot Mountain Architect</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      <div class="plot-wrap">
        <svg class="plot-svg" viewBox="0 0 560 212">
          <polyline class="plot-path" points="58,162 175,105 280,38 388,105 498,162" />
          ${svgNodes}
        </svg>
      </div>
      <div class="beat-bank">
        ${toy.beats.map((b) => `
          <button type="button" class="beat-btn${pickedBeat === b.id ? " picked" : ""}${usedIds.has(b.id) ? " used" : ""}" data-beat="${escapeHtml(b.id)}">
            ${escapeHtml(b.text)}
          </button>
        `).join("")}
      </div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
        <button type="button" class="btn-primary" data-check>Check Story Arc</button>
        <button type="button" data-clear>Clear</button>
      </div>
      ${feedback ? `<div class="feedback ${feedback.ok ? "ok" : "bad"}">${escapeHtml(feedback.text)}</div>` : ""}
    `;

    container.querySelectorAll("[data-beat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-beat");
        pickedBeat = pickedBeat === id ? null : id;
        render();
      });
    });

    container.querySelectorAll("[data-node]").forEach((el) => {
      const handle = () => {
        const nid = el.getAttribute("data-node");
        if (pickedBeat) {
          Object.keys(placed).forEach((k) => { if (placed[k] === pickedBeat) delete placed[k]; });
          placed[nid] = pickedBeat;
          pickedBeat = null;
          feedback = null;
        } else if (placed[nid]) {
          delete placed[nid];
          feedback = null;
        }
        render();
      };
      el.addEventListener("click", handle);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handle(); } });
    });

    container.querySelector("[data-clear]")?.addEventListener("click", () => {
      placed = {};
      pickedBeat = null;
      feedback = null;
      render();
    });

    container.querySelector("[data-check]")?.addEventListener("click", () => {
      for (const n of NODES) {
        const bid = placed[n.id];
        if (!bid) {
          feedback = { ok: false, text: `${n.label} is still empty. Pick a beat below, then click its circle.` };
          render();
          return;
        }
        const b = beatById(bid);
        if (b.slot !== n.id) {
          feedback = { ok: false, text: `"${b.short}" doesn't belong at ${n.label}. ${b.why}` };
          render();
          return;
        }
      }
      feedback = { ok: true, text: toy.okWhy };
      onComplete();
      render();
    });
  }

  render();
}
