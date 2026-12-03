(function () {
  const root = document.querySelector("[data-toy='note']");
  if (!root) return;

  const feedback = root.querySelector("[data-feedback]");
  const feedbackNext = root.querySelector("[data-feedback-next]");
  const next = root.querySelector("[data-next]");
  const picks = {};

  function say(el, text, kind) {
    el.textContent = text;
    el.className = "feedback " + (kind || "");
    if (text) el.scrollIntoView({ block: "nearest" });
  }

  root.querySelectorAll("[data-situation]").forEach(function (block) {
    block.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        picks[block.dataset.situation] = button.dataset.move;
        block.querySelectorAll("button").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        var local = block.querySelector("[data-local]");
        if (!local) {
          local = document.createElement("p");
          local.className = "feedback";
          local.setAttribute("data-local", "");
          local.setAttribute("aria-live", "polite");
          block.appendChild(local);
        }
        var hit = button.dataset.move === block.dataset.answer;
        local.textContent = notes[block.dataset.situation][button.dataset.move];
        local.className = "feedback " + (hit ? "hold" : "miss");
        next.hidden = true;
        say(feedback, "");
      });
    });
  });

  const notes = {
    asked: {
      locate: "The words did not change. Someone asked where the milk was. The note answers that, and only that.",
      defense: "A defense answers an accusation. Here nobody was accused. Someone asked a plain question.",
      care: "Care answers an absence. Here a person is still in the room, asking where the milk is."
    },
    fight: {
      defense: "Same words. The problem in the room is an accusation. The note answers that: I did not drink it. Look.",
      locate: "That move answers someone who asked where the milk is. Nobody asked. An accusation is still on the table.",
      care: "Nothing in this kitchen is a person looking after your breakfast. The note is answering a charge."
    },
    morning: {
      care: "Same words again. The problem is an empty morning. Someone already thought about your breakfast.",
      locate: "A location answer needs a person who asked. You woke up alone. Nobody was waiting for the answer.",
      defense: "A defense needs an accusation. The morning did not accuse anyone. It left you unfed."
    }
  };

  root.querySelector("[data-check-situations]").addEventListener("click", function () {
    const order = ["asked", "fight", "morning"];
    for (let i = 0; i < order.length; i++) {
      const id = order[i];
      if (!picks[id]) {
        next.hidden = true;
        say(feedback, "Each kitchen still needs a move. The words stay on the counter either way.", "miss");
        return;
      }
    }
    for (let i = 0; i < order.length; i++) {
      const id = order[i];
      const want = root.querySelector("[data-situation='" + id + "']").dataset.answer;
      if (picks[id] !== want) {
        next.hidden = true;
        say(feedback, notes[id][picks[id]], "miss");
        return;
      }
    }
    next.hidden = false;
    say(feedback, "Three kitchens, one note. Knowing the words finished none of them. The problem in the room did.", "hold");
  });

  root.querySelectorAll("[data-group]").forEach(function (group) {
    group.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        group.querySelectorAll("button").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        var hit = button.dataset.value === group.dataset.answer;
        var line = {
          plate: {
            refuse: "A plate is being offered. “I already ate” declines it. The words are doing that job.",
            broke: "A broken promise needs someone saying you were supposed to wait. A plate is an offer.",
            plain: "A flat lunch-log answers “did you ever eat?” A plate held out is an offer."
          },
          wait: {
            broke: "“You said you would wait” names the broken plan. The same words are now that move.",
            refuse: "Nobody is offering a plate. The next sentence is an accusation about waiting.",
            plain: "A neutral lunch-log does not answer “you said you would wait.”"
          },
          bound: {
            no: "The situation may choose only among moves these words can carry. Adoption is a different subject.",
            yes: "A feeling in the kitchen cannot make the milk note mean a subject the words never bear."
          }
        }[group.dataset.group][button.dataset.value];
        say(feedbackNext, line, hit ? "hold" : "miss");
      });
    });
  });

  function chosen(group) {
    const pressed = root.querySelector("[data-group='" + group + "'] button[aria-pressed='true']");
    return pressed ? pressed.dataset.value : null;
  }

  function gradeChoice(value, correct, rightText, wrongText) {
    if (!value) return { done: false };
    const hold = value === correct;
    return { done: true, hold: hold, text: hold ? rightText : wrongText };
  }

  root.querySelector("[data-check-next]").addEventListener("click", function () {
    const plate = gradeChoice(
      chosen("plate"),
      "refuse",
      "A plate is being offered. “I already ate” refuses it. The words are a move, not a food log.",
      "That move belongs to a different problem. A plate held out is an offer. The line turns the offer down."
    );
    if (!plate.done) {
      say(feedbackNext, "The plate is still held out. Pick the move the line is making.", "miss");
      return;
    }
    if (!plate.hold) {
      say(feedbackNext, plate.text, "miss");
      return;
    }
    const wait = gradeChoice(
      chosen("wait"),
      "broke",
      "Same five words. “You said you would wait” tells you the problem was a broken plan, not a plate.",
      "The next sentence changed the problem. This is no longer someone refusing a plate."
    );
    if (!wait.done) {
      say(feedbackNext, "One line changed the room. Read the second situation before you leave it.", "miss");
      return;
    }
    if (!wait.hold) {
      say(feedbackNext, wait.text, "miss");
      return;
    }
    const bound = gradeChoice(
      chosen("bound"),
      "no",
      "The situation may choose only among moves these words can bear. It cannot make them mean a different subject.",
      "A feeling in the kitchen is not a new meaning the words can carry. “The milk is in the fridge” still cannot adopt you."
    );
    if (!bound.done) {
      say(feedbackNext, "The last check is the boundary. Can these words carry a meaning they never mention?", "miss");
      return;
    }
    say(feedbackNext, bound.hold ? bound.text + " You can stop. The dictionary’s job was already finished." : bound.text, bound.hold ? "hold" : "miss");
  });
})();
