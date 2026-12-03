(function () {
  var root = document.querySelector("[data-write]");
  if (!root) return;
  var structure = "cause";
  var box = root.querySelector("textarea");
  var live = root.querySelector("[data-feedback]");

  function say(text, kind) {
    live.textContent = text;
    live.className = "feedback " + (kind || "");
  }

  function assess(kind, text) {
    var t = text.trim();
    if (t.length < 40) {
      return { ok: false, say: "Not enough text to hold a job yet. Write two moves, then the check can see a hinge." };
    }
    if (kind === "cause") {
      if (/\bbecause\b/i.test(t)) {
        return { ok: true, say: "“Because” is claiming a cause. Read it aloud. If you only meant “later,” change it to after and watch this response change." };
      }
      if (/\b(after|before|then)\b/i.test(t)) {
        return { ok: false, say: "You have an order. A cause page has to claim a reason. Put because on the reason, then check again." };
      }
      return { ok: false, say: "No cause-hinge yet. Name the reason with because." };
    }
    if (kind === "sequence") {
      if (/\bbecause\b/i.test(t)) {
        return { ok: false, say: "“Because” promoted the sentence into a cause. This job asked for order only. Use after, before, or then." };
      }
      if (/\b(after|before|then)\b/i.test(t)) {
        return { ok: true, say: "The hinge keeps an order and does not claim a cause. If a reason sneaks in, the check will change." };
      }
      return { ok: false, say: "The events are a pile. Add after, before, or then so the order is claimed." };
    }
    if (kind === "compare") {
      if (/\b(while|whereas|unlike|than)\b/i.test(t)) {
        return { ok: true, say: "Two sides and a hinge. Check that both subjects are still in the sentence. Delete one and this job collapses." };
      }
      return { ok: false, say: "One subject is an explanation, not a comparison. Bring the second subject in with while, whereas, unlike, or than." };
    }
    if (/\b(so|until)\b/i.test(t) && /\b(problem|trouble|could not|would not|failed|cold|stuck)\b/i.test(t)) {
      return { ok: true, say: "A trouble and a response are both on the page. If the response fails, say so. Success is not required." };
    }
    return { ok: false, say: "Name the trouble, then what meets it, with so or until. A cause by itself (because) is not yet a response." };
  }

  function run() {
    var result = assess(structure, box.value);
    say(result.say, result.ok ? "hold" : "miss");
  }

  root.querySelectorAll("[data-structure]").forEach(function (button) {
    button.addEventListener("click", function () {
      structure = button.dataset.structure;
      root.querySelectorAll("[data-structure]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      run();
    });
  });
  box.addEventListener("input", run);
  root.querySelector("[data-structure='cause']").setAttribute("aria-pressed", "true");
})();
