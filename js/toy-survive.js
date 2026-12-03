(function () {
  const root = document.querySelector("[data-toy='survive']");
  if (!root) return;

  const feedback = root.querySelector("[data-feedback]");
  const feedbackTea = root.querySelector("[data-feedback-tea]");
  const breaker = root.querySelector("[data-breaker]");
  const transfer = root.querySelector("[data-transfer]");
  let claim = null;

  const pieces = {
    choice: {
      hold: ["empty", "wait", "yours", "when"],
      kill: [],
      weak: {
        set: "Two cups set out is where several stories could start. It does not yet leave the choice with him.",
        filled: "Filling one cup is compatible with a choice. It does not, by itself, hand him the next move."
      }
    },
    refusal: {
      hold: [],
      kill: {
        yours: "“Yours is there” gives him the cup. A refusal does not hand the thing over and name it as his.",
        when: "“When you want it” puts the next move on him. That is the opposite of a refusal.",
        empty: "An empty cup can sit inside a refusal. Her sentence decides, and the sentence offers the cup.",
        wait: "Not pouring yet can be a refusal. It can also be waiting. Her words are what decide, and they offer.",
        set: "Setting cups out does not refuse anyone a drink.",
        filled: "She filled a cup. That is not a refusal of the drink."
      },
      weak: {}
    },
    forgot: {
      hold: [],
      kill: {
        yours: "Someone who forgot the second cup does not look at it and call it yours.",
        when: "“When you want it” is a plan for the empty cup. Forgetting does not announce a plan.",
        empty: "The empty cup is what forgetting would have to explain. By itself it does not prove she forgot.",
        wait: "Waiting to pour can look like distraction. Then she speaks about the cup on purpose.",
        set: "Setting two cups out does not show that she forgot one of them.",
        filled: "Filling one cup is ordinary. It does not show a forgotten second cup."
      },
      weak: {}
    }
  };

  function say(text, kind) {
    feedback.textContent = text;
    feedback.className = "feedback " + (kind || "");
    if (text) feedback.scrollIntoView({ block: "nearest" });
  }

  root.querySelectorAll("[data-claim]").forEach(function (button) {
    button.addEventListener("click", function () {
      claim = button.dataset.claim;
      root.querySelectorAll("[data-claim]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      root.querySelectorAll(".piece").forEach(function (piece) {
        piece.setAttribute("aria-pressed", "false");
      });
      breaker.hidden = true;
      say("");
    });
  });

  root.querySelectorAll(".piece").forEach(function (piece) {
    piece.addEventListener("click", function () {
      root.querySelectorAll(".piece").forEach(function (other) {
        other.setAttribute("aria-pressed", other === piece ? "true" : "false");
      });
      if (!claim) {
        say("Pick the claim first. A phrase does nothing until you say what it is supposed to hold.", "miss");
        return;
      }
      const spec = pieces[claim];
      const id = piece.dataset.piece;
      if (spec.hold.indexOf(id) !== -1) {
        say("That piece can hold the claim. Now name a next line that would make the claim fail.", "hold");
        breaker.hidden = false;
        return;
      }
      breaker.hidden = true;
      if (spec.kill[id]) {
        say(spec.kill[id] + " This claim has already lost. Choose another claim, or point at a piece that could actually hold one.", "miss");
        return;
      }
      say(spec.weak[id] || "That piece does not carry this claim.", "miss");
    });
  });

  root.querySelectorAll("[data-break]").forEach(function (button) {
    button.addEventListener("click", function () {
      root.querySelectorAll("[data-break]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      const kind = button.dataset.break;
      if (kind === "kill") {
        say("Yes. That line takes the next move away from him. The choice reading would have to be given up.", "hold");
        transfer.hidden = false;
      } else {
        say("She is still leaving the cup with him. Your reading survives that line. Pick one that would kill it.", "miss");
      }
    });
  });

  root.querySelectorAll("[data-tea]").forEach(function (button) {
    button.addEventListener("click", function () {
      root.querySelectorAll("[data-tea]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      const hold = button.dataset.tea === "refusal";
      feedbackTea.textContent = hold
        ? "“Not tonight” is a no. She took the move herself. The choice reading needed her to leave it with him."
        : "The choice reading needed the next move left open. “Not tonight” closes it. Forgetting does not put the tin away and announce the evening.";
      feedbackTea.className = "feedback " + (hold ? "hold" : "miss");
      feedbackTea.scrollIntoView({ block: "nearest" });
    });
  });
})();
