(function () {
  const root = document.querySelector("[data-toy='quiz']");
  if (!root) return;

  const steps = Array.prototype.slice.call(root.querySelectorAll("[data-step]"));
  const card = root.querySelector("[data-result]");
  const tags = [];
  let index = 0;

  const copy = {
    clean: {
      title: "You read past the words.",
      detail: "The move, the hinge, the wall, and a reading that can lose. Unromantic. Correct."
    },
    cleanish: {
      title: "Past the words, with one slip.",
      detail: "Three stayed with the text. One did not."
    },
    overread: {
      title: "You brought a lighthouse.",
      detail: "The text brought a note, a door, and a cup. You arrived with a symbol and a thesis."
    },
    wordlist: {
      title: "Milk located. Meaning not included.",
      detail: "Every word was recognized. The fight is still standing in the kitchen."
    },
    overreach: {
      title: "You stepped past the line.",
      detail: "A small word got a promotion, a wall became a window, or a beaten claim was allowed to stay."
    },
    nonsense: {
      title: "The door would like a word.",
      detail: "Inventive. The line could not hold it."
    },
    mixed: {
      title: "Half of you is still in the hall.",
      detail: "Some of the meaning was recovered. Some of it was carried in from outside."
    }
  };

  function count(tag) {
    return tags.filter(function (item) { return item === tag; }).length;
  }

  function diagnose() {
    const grounded = count("grounded");
    if (grounded === 4) return "clean";
    if (grounded === 3) return "cleanish";
    const habits = ["overread", "nonsense", "wordlist", "overreach"].filter(function (tag) {
      return count(tag) >= 2 && count(tag) > grounded;
    });
    if (habits.length === 1) return habits[0];
    const only = ["overread", "nonsense", "wordlist", "overreach"].filter(function (tag) {
      return count(tag) >= 2 && grounded === 0 && ["overread", "nonsense", "wordlist", "overreach"].filter(function (other) {
        return count(other) >= 2;
      }).length === 1;
    });
    if (only.length === 1) return only[0];
    return "mixed";
  }

  function overreachDetail() {
    const bits = [];
    if (tags[1] === "overreach") bits.push("“After” was promoted to “because.”");
    if (tags[2] === "overreach") bits.push("The hall voice was handed a feeling it could not know.");
    if (tags[3] === "overreach") bits.push("A claim stayed up after the sentence had already beaten it.");
    return bits.join(" ");
  }

  function showCard() {
    const id = diagnose();
    const result = copy[id];
    let detail = result.detail;
    if (id === "cleanish") {
      const miss = tags.findIndex(function (tag) { return tag !== "grounded"; });
      detail = "Three stayed with the text. Question " + (miss + 1) + " did not.";
    }
    if (id === "overreach") {
      const specific = overreachDetail();
      if (specific) detail = specific;
    }
    const held = count("grounded");
    card.hidden = false;
    card.innerHTML = "";

    const kicker = document.createElement("p");
    kicker.className = "kicker";
    kicker.textContent = "Diagnosis";

    const title = document.createElement("h2");
    title.textContent = result.title;

    const score = document.createElement("p");
    score.className = "score-line";
    score.textContent = held + " of 4 held to the text";

    const body = document.createElement("p");
    body.textContent = detail;

    const foot = document.createElement("p");
    foot.className = "card-foot";
    foot.appendChild(document.createTextNode("Past the Words · "));
    const zh = document.createElement("span");
    zh.lang = "zh";
    zh.textContent = "「读过字以后」";
    foot.appendChild(zh);

    const actions = document.createElement("div");
    actions.className = "actions no-print";

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy the line";
    const shareText = result.title + "\n" + detail + "\nPast the Words / 「读过字以后」\nhttps://liamamilin.github.io/past-the-words/quiz.html";
    copyButton.addEventListener("click", function () {
      const done = function () { copyButton.textContent = "Copied"; };
      const fail = function () { copyButton.textContent = "Copy failed"; };
      const fallback = function () {
        const area = document.createElement("textarea");
        area.value = shareText;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        try {
          if (document.execCommand("copy")) done();
          else fail();
        } catch (err) {
          fail();
        }
        area.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(done).catch(fallback);
      } else {
        fallback();
      }
    });

    const again = document.createElement("button");
    again.type = "button";
    again.textContent = "Read them again";
    again.addEventListener("click", function () {
      tags.length = 0;
      index = 0;
      card.hidden = true;
      steps.forEach(function (step) {
        step.hidden = true;
        step.querySelectorAll("button").forEach(function (button) {
          button.disabled = false;
          button.setAttribute("aria-pressed", "false");
        });
        const box = step.querySelector("[data-feedback]");
        box.hidden = true;
        box.textContent = "";
      });
      steps[0].hidden = false;
    });

    const onward = document.createElement("a");
    onward.className = "door";
    onward.href = "stage-5.html";
    onward.textContent = "When the ordinary job breaks →";

    actions.appendChild(copyButton);
    actions.appendChild(again);
    card.appendChild(kicker);
    card.appendChild(title);
    card.appendChild(score);
    card.appendChild(body);
    card.appendChild(foot);
    card.appendChild(actions);
    const note = document.createElement("p");
    note.className = "door-note";
    note.textContent = "One kind of sentence still breaks every check you just used.";
    card.appendChild(note);
    card.appendChild(onward);
    card.scrollIntoView({ block: "nearest" });
  }

  function show(i) {
    steps.forEach(function (step, n) {
      step.hidden = n !== i;
    });
  }

  steps.forEach(function (step, stepIndex) {
    const box = step.querySelector("[data-feedback]");
    step.querySelectorAll("[data-tag]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.disabled) return;
        step.querySelectorAll("[data-tag]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
          other.disabled = true;
        });
        tags[stepIndex] = button.dataset.tag;
        box.hidden = false;
        box.textContent = button.dataset.say;
        box.className = "feedback " + (button.dataset.tag === "grounded" ? "hold" : "miss");
        const next = step.querySelector("[data-next]");
        next.hidden = false;
      });
    });
    step.querySelector("[data-next]").addEventListener("click", function () {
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
