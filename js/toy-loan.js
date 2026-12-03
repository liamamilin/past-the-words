(function () {
  const root = document.querySelector("[data-toy='loan']");
  if (!root) return;

  const feedback = root.querySelector("[data-feedback]");
  const rounds = Array.prototype.slice.call(root.querySelectorAll("[data-round]"));
  let index = 0;

  function say(text, kind) {
    feedback.textContent = text;
    feedback.className = "feedback " + (kind || "");
    if (text) feedback.scrollIntoView({ block: "nearest" });
  }

  function show(i) {
    rounds.forEach(function (round, n) {
      round.hidden = n !== i;
    });
    say("");
  }

  rounds.forEach(function (round) {
    round.querySelectorAll("[data-ok]").forEach(function (button) {
      button.addEventListener("click", function () {
        round.querySelectorAll("[data-ok]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        const hold = button.dataset.ok === "yes";
        say(button.dataset.say, hold ? "hold" : "miss");
        const next = round.querySelector("[data-advance]");
        if (next) next.hidden = !hold;
      });
    });
    const advance = round.querySelector("[data-advance]");
    if (advance) {
      advance.addEventListener("click", function () {
        index += 1;
        if (index < rounds.length) show(index);
      });
    }
  });

  show(0);
})();
