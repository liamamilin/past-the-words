(function () {
  var root = document.querySelector("[data-toy='quiz']");
  if (!root) return;
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-step]"));
  var card = root.querySelector("[data-result]");
  var tags = [];
  var index = 0;
  var copy = {
    clean: ["You let the text keep its job.", "Size stayed size, the gap stayed a gap, the clock stayed a clock, and the fox stayed a fable."],
    cleanish: ["Almost. One line was given the wrong job.", "Three kept the job the text was doing. One did not."],
    overread: ["You brought a second novel.", "The text brought rice, rain, a key, and a fox. You arrived with an empire, a century, a repressed memory, and a legal system."],
    wordlist: ["You graded the fox in biology.", "The words were recognized. The job they were doing was not."],
    overreach: ["You let the page rewrite the clock.", "Wednesday was told first. The winter was earlier. The telling reached back."],
    nonsense: ["The rice ate the clock.", "Inventive. The line could not hold the job you gave it."],
    mixed: ["Half the lines kept their jobs.", "The rest were sent to do work the text never hired them for."]
  };

  function count(tag) {
    return tags.filter(function (item) { return item === tag; }).length;
  }

  function diagnose() {
    var grounded = count("grounded");
    if (grounded === 4) return "clean";
    if (grounded === 3) return "cleanish";
    var habits = ["overread", "wordlist", "nonsense", "overreach"].filter(function (tag) {
      return count(tag) >= 2 && count(tag) > grounded;
    });
    if (habits.length === 1) return habits[0];
    if (count("overreach") >= 2 && grounded === 0) return "overreach";
    return "mixed";
  }

  function showCard() {
    var id = diagnose();
    var pair = copy[id];
    var detail = pair[1];
    if (id === "cleanish") {
      var miss = tags.findIndex(function (tag) { return tag !== "grounded"; });
      detail = "Three kept the text’s job. Question " + (miss + 1) + " gave it another.";
    }
    var held = count("grounded");
    card.hidden = false;
    card.textContent = "";
    var kicker = document.createElement("p");
    kicker.className = "kicker";
    kicker.textContent = "Diagnosis";
    var title = document.createElement("h2");
    title.textContent = pair[0];
    var score = document.createElement("p");
    score.className = "score-line";
    score.textContent = held + " of 4 kept the text’s job";
    var body = document.createElement("p");
    body.textContent = detail;
    var foot = document.createElement("p");
    foot.className = "card-foot";
    foot.appendChild(document.createTextNode("Past the Words · "));
    var zh = document.createElement("span");
    zh.lang = "zh";
    zh.textContent = "「读过字以后」";
    foot.appendChild(zh);
    var actions = document.createElement("div");
    actions.className = "actions no-print";
    var copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy the line";
    var shareText = pair[0] + "\n" + detail + "\nPast the Words / 「读过字以后」\nhttps://liamamilin.github.io/past-the-words/quiz-2.html";
    copyButton.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(function () {
          copyButton.textContent = "Copied";
        }).catch(function () { copyButton.textContent = "Copy failed"; });
      }
    });
    var again = document.createElement("button");
    again.type = "button";
    again.textContent = "Read them again";
    again.addEventListener("click", function () {
      tags = [];
      index = 0;
      card.hidden = true;
      steps.forEach(function (step) {
        step.hidden = true;
        step.querySelectorAll("button").forEach(function (button) {
          button.setAttribute("aria-pressed", "false");
        });
        var box = step.querySelector("[data-feedback]");
        box.hidden = true;
        box.textContent = "";
      });
      steps[0].hidden = false;
    });
    actions.appendChild(copyButton);
    actions.appendChild(again);
    card.appendChild(kicker);
    card.appendChild(title);
    card.appendChild(score);
    card.appendChild(body);
    card.appendChild(foot);
    card.appendChild(actions);
    var home = document.createElement("a");
    home.className = "door";
    home.href = "index.html";
    home.textContent = "Back to the seed →";
    card.appendChild(home);
  }

  function show(i) {
    steps.forEach(function (step, n) { step.hidden = n !== i; });
  }

  steps.forEach(function (step, stepIndex) {
    var box = step.querySelector("[data-feedback]");
    step.querySelectorAll("[data-tag]").forEach(function (button) {
      button.addEventListener("click", function () {
        step.querySelectorAll("[data-tag]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        tags[stepIndex] = button.dataset.tag;
        box.hidden = false;
        box.textContent = button.dataset.say;
        box.className = "feedback " + (button.dataset.tag === "grounded" ? "hold" : "miss");
        step.querySelector("[data-next]").hidden = false;
      });
    });
    step.querySelector("[data-next]").addEventListener("click", function () {
      if (!tags[stepIndex]) return;
      if (index >= steps.length - 1) {
        steps[index].hidden = true;
        showCard();
        return;
      }
      index += 1;
      show(index);
    });
  });
  show(0);
})();
