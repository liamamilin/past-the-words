export function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlight(text, scene) {
  const escaped = escapeHtml(text);
  const list = scene.targets ? scene.targets : (scene.target ? [scene.target] : []);
  if (!list.length) return escaped;
  const sorted = [...list].sort((a, b) => b.length - a.length);
  const pat = sorted.map((t) => escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return escaped.replace(new RegExp(`(${pat})`, "g"), `<span class="hl">$1</span>`);
}

export function mountLensLab(container, toy, onComplete) {
  let idx = 0;
  const visited = new Set([0]);
  let probePick = null;

  function render() {
    const scene = toy.scenes[idx];
    const body = highlight(scene.passage, scene);

    const probeHtml = toy.probe ? `
      <div style="margin-top:1.1rem;padding-top:1rem;border-top:1px dashed var(--line-strong);">
        <p style="margin:0 0 0.55rem;font-weight:600;font-size:0.93rem;">Quick Check: ${escapeHtml(toy.probe.prompt)}</p>
        <div class="choice-list">
          ${toy.probe.options.map((opt, i) => {
            let cls = "choice-btn";
            if (probePick === i) cls += opt.ok ? " right" : " wrong";
            return `<button type="button" class="${cls}" data-probe="${i}">${escapeHtml(opt.text)}</button>`;
          }).join("")}
        </div>
        ${probePick !== null ? `<div class="feedback ${toy.probe.options[probePick].ok ? "ok" : "bad"}">${escapeHtml(toy.probe.options[probePick].why)}</div>` : ""}
      </div>
    ` : "";

    container.innerHTML = `
      <div class="toy-head">
        <span class="toy-badge">${escapeHtml(toy.badge || "Reading Lens Lab")}</span>
        <h3 class="toy-title">${escapeHtml(toy.title)}</h3>
      </div>
      <p class="toy-prompt">${escapeHtml(toy.prompt)}</p>
      <div class="lens-tabs" role="tablist">
        ${toy.scenes.map((s, i) => `
          <button type="button" class="lens-tab ${i === idx ? "active" : ""}" data-tab="${i}" role="tab" aria-selected="${i === idx}">
            ${escapeHtml(s.tab)}
          </button>
        `).join("")}
      </div>
      <div class="passage-box">${body}</div>
      <div class="lens-badge-row">
        <span class="lens-pill">${escapeHtml(scene.label)}</span>
        ${scene.zh ? `<span class="zh-mini">${escapeHtml(scene.zh)}</span>` : ""}
        <span style="font-size:0.9rem;color:var(--ink-soft);">${escapeHtml(scene.why)}</span>
      </div>
      ${probeHtml}
    `;

    container.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        idx = Number(btn.getAttribute("data-tab"));
        visited.add(idx);
        if (!toy.probe && visited.size >= Math.min(2, toy.scenes.length)) onComplete();
        render();
      });
    });

    container.querySelectorAll("[data-probe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        probePick = Number(btn.getAttribute("data-probe"));
        if (toy.probe.options[probePick].ok) onComplete();
        render();
      });
    });
  }

  render();
}
