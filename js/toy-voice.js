(function () {
  const root = document.querySelector("[data-toy='voice']");
  if (!root) return;

  const feedback = root.querySelector("[data-feedback]");
  const feedbackTransfer = root.querySelector("[data-feedback-transfer]");
  const transfer = root.querySelector("[data-transfer]");

  function say(el, text, kind) {
    el.textContent = text;
    el.className = "feedback " + (kind || "");
    if (text) el.scrollIntoView({ block: "nearest" });
  }

  root.querySelectorAll(".row").forEach(function (row) {
    row.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        row.querySelectorAll("button").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
          other.classList.remove("is-wrong", "is-right");
        });
        var hit = button.dataset.pick === row.dataset.answer;
        button.classList.add(hit ? "is-right" : "is-wrong");
        var local = row.querySelector("[data-local]");
        if (!local) {
          local = document.createElement("p");
          local.className = "feedback";
          local.setAttribute("data-local", "");
          local.setAttribute("aria-live", "polite");
          row.appendChild(local);
        }
        local.textContent = hit
          ? row.dataset.why
          : "That side fails the wall. " + row.dataset.why;
        local.className = "feedback " + (hit ? "hold" : "miss");
      });
    });
  });

  function grade(scope) {
    const rows = scope.querySelectorAll(".row");
    const misses = [];
    let unanswered = false;
    rows.forEach(function (row) {
      const pressed = row.querySelector("button[aria-pressed='true']");
      row.querySelectorAll("button").forEach(function (button) {
        button.classList.remove("is-wrong", "is-right");
      });
      if (!pressed) {
        unanswered = true;
        return;
      }
      if (pressed.dataset.pick === row.dataset.answer) {
        pressed.classList.add("is-right");
      } else {
        pressed.classList.add("is-wrong");
        misses.push(row.dataset.why);
      }
    });
    return { unanswered: unanswered, misses: misses, total: rows.length };
  }

  root.querySelector("[data-check-hall]").addEventListener("click", function () {
    const hall = root.querySelector("[data-set='hall']");
    const result = grade(hall);
    if (result.unanswered) {
      transfer.hidden = true;
      say(feedback, "Every line needs a side. Knowing and guessing are not the same silence.", "miss");
      return;
    }
    if (result.misses.length) {
      transfer.hidden = true;
      say(feedback, result.misses[0], "miss");
      return;
    }
    transfer.hidden = false;
    say(feedback, "The wall held. What you can report from the hall is not what you can guess about the room.", "hold");
  });

  root.querySelector("[data-check-transfer]").addEventListener("click", function () {
    const result = grade(transfer);
    if (result.unanswered) {
      say(feedbackTransfer, "Three lines, including the one that feels obvious. Sort all three.", "miss");
      return;
    }
    if (result.misses.length) {
      say(feedbackTransfer, result.misses[0], "miss");
      return;
    }
    say(feedbackTransfer, "Same test, no door. The voice can know its own eyes and its own ears. It cannot know the other person’s feeling.", "hold");
  });
})();
