(function () {
  const root = document.querySelector("[data-toy='hinge']");
  if (!root) return;

  const clauses = {
    sit: ["The dog sat down", "the dog sat down"],
    bell: ["The bell rang", "the bell rang"]
  };

  let left = "sit";
  let hinge = "because";
  let target = 1;

  const sentenceEl = root.querySelector("[data-sentence]");
  const orderEl = root.querySelector("[data-order]");
  const causeEl = root.querySelector("[data-cause]");
  const targetEl = root.querySelector("[data-target]");
  const feedback = root.querySelector("[data-feedback]");
  const rain = root.querySelector("[data-rain]");

  function other(id) {
    return id === "sit" ? "bell" : "sit";
  }

  function plain(id) {
    return id === "sit" ? "the dog sat down" : "the bell rang";
  }

  function analyze() {
    const right = other(left);
    if (hinge === "after") return { first: right, second: left, cause: null };
    if (hinge === "because") return { first: right, second: left, cause: right };
    return { first: left, second: right, cause: null };
  }

  function say(text, kind) {
    feedback.textContent = text;
    feedback.className = "feedback " + (kind || "");
    if (text) feedback.scrollIntoView({ block: "nearest" });
  }

  function render() {
    const right = other(left);
    sentenceEl.textContent = clauses[left][0] + " " + hinge + " " + clauses[right][1] + ".";
    const info = analyze();
    orderEl.textContent = "Order: " + plain(info.first) + ", then " + plain(info.second) + ".";
    causeEl.textContent = info.cause
      ? (info.cause === "bell"
        ? "Cause claimed: the bell is the reason the dog sat."
        : "Cause claimed: the sitting is the reason the bell rang.")
      : "Cause claimed: none. This hinge only puts the two events in an order.";
    root.querySelectorAll("[data-hinge]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.hinge === hinge ? "true" : "false");
    });
  }

  root.querySelector("[data-swap]").addEventListener("click", function () {
    left = other(left);
    say("");
    render();
  });

  root.querySelectorAll("[data-hinge]").forEach(function (button) {
    button.addEventListener("click", function () {
      hinge = button.dataset.hinge;
      say("");
      render();
    });
  });

  function matches(which) {
    const info = analyze();
    if (which === 1) return info.first === "bell" && info.second === "sit" && info.cause === null;
    return info.cause === "bell" && info.second === "sit";
  }

  root.querySelector("[data-check]").addEventListener("click", function () {
    const info = analyze();
    if (target === 1) {
      if (matches(1)) {
        target = 2;
        left = "sit";
        hinge = "after";
        targetEl.textContent = "Now build a sentence that claims the bell made the dog sit.";
        say("Held. The board is reset. The bell was first, the sitting was later, and no word claimed a cause.", "hold");
        render();
        return;
      }
      if (info.cause) {
        say("That hinge claims a cause. This build asked for an order only.", "miss");
      } else {
        say("No cause is claimed, and the order is the wrong way around. The bell has to happen first.", "miss");
      }
      return;
    }
    if (matches(2)) {
      say("Held. “Because” took the stronger job, and it runs from the bell to the sitting. One sentence is left, and it will not coach you.", "hold");
      rain.hidden = false;
      rain.scrollIntoView({ block: "nearest" });
      return;
    }
    if (info.cause === "sit") {
      say("A cause is claimed in the other direction. The sitting would be the reason the bell rang.", "miss");
    } else {
      say("An order, even the right order, does not say the bell made the dog sit. The hinge has to claim a reason.", "miss");
    }
  });

  root.querySelectorAll("[data-rain-choice]").forEach(function (button) {
    button.addEventListener("click", function () {
      const out = root.querySelector("[data-rain-feedback]");
      const hold = button.dataset.rainChoice === "order";
      root.querySelectorAll("[data-rain-choice]").forEach(function (otherButton) {
        otherButton.setAttribute("aria-pressed", otherButton === button ? "true" : "false");
      });
      out.textContent = hold
        ? "“After” did not become “because.” A cause would be plausible. Plausible is not the same as claimed."
        : "The shine comes after the rain. That is all the sentence claims. The cause was yours.";
      out.className = "feedback " + (hold ? "hold" : "miss");
    });
  });

  targetEl.textContent = "Build this: the bell rang first, the dog sat later, and the sentence claims no cause.";
  render();
})();
