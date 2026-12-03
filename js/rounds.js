(function () {
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  document.querySelectorAll("[data-rounds]").forEach(function (root) {
    var raw = root.querySelector('script[type="application/json"]');
    if (!raw) return;
    var data;
    try {
      data = JSON.parse(raw.textContent);
    } catch (err) {
      return;
    }
    var activities = data.activities || [];
    var index = 0;
    var mount = el("div");
    var live = el("p", "feedback");
    live.setAttribute("aria-live", "polite");
    root.appendChild(mount);

    function say(text, kind) {
      live.textContent = text || "";
      live.className = "feedback" + (kind ? " " + kind : "");
      if (text) live.scrollIntoView({ block: "nearest" });
    }

    function advanceLabel() {
      return index === activities.length - 1 ? "Finish this page" : "Next";
    }

    function ensureAdvance() {
      if (mount.querySelector("[data-advance]")) return;
      var button = el("button", null, advanceLabel());
      button.type = "button";
      button.setAttribute("data-advance", "");
      button.addEventListener("click", function () {
        index += 1;
        if (index >= activities.length) {
          root.setAttribute("data-complete", "yes");
          say(data.done || "Held. The check on this page is done.", "hold");
          button.remove();
          return;
        }
        say("");
        render();
      });
      mount.appendChild(button);
    }

    function renderChoose(activity) {
      var stack = el("div", "stack");
      activity.options.forEach(function (opt) {
        var button = el("button", null, opt.t);
        button.type = "button";
        button.addEventListener("click", function () {
          var old = mount.querySelector("[data-advance]");
          if (old) old.remove();
          stack.querySelectorAll("button").forEach(function (other) {
            other.setAttribute("aria-pressed", other === button ? "true" : "false");
          });
          say(opt.say, opt.ok ? "hold" : "miss");
          if (opt.ok) ensureAdvance();
        });
        stack.appendChild(button);
      });
      mount.appendChild(stack);
    }

    function renderAssign(activity) {
      var picks = {};
      activity.items.forEach(function (item, itemIndex) {
        var block = el("div", "situation");
        block.appendChild(el("p", null, item.t));
        var bins = el("div", "options");
        activity.bins.forEach(function (bin) {
          var button = el("button", null, bin);
          button.type = "button";
          button.addEventListener("click", function () {
            picks[itemIndex] = bin;
            bins.querySelectorAll("button").forEach(function (other) {
              other.setAttribute("aria-pressed", other === button ? "true" : "false");
            });
            var old = mount.querySelector("[data-advance]");
            if (old) old.remove();
            var local = block.querySelector("[data-local]");
            if (!local) {
              local = el("p", "feedback");
              local.setAttribute("data-local", "");
              local.setAttribute("aria-live", "polite");
              block.appendChild(local);
            }
            var hit = bin === item.bin;
            local.className = "feedback " + (hit ? "hold" : "miss");
            local.textContent = hit
              ? item.why
              : "Not " + bin + ". " + item.why;
          });
          bins.appendChild(button);
        });
        block.appendChild(bins);
        mount.appendChild(block);
      });
      var check = el("button", null, "Check the sorting");
      check.type = "button";
      check.addEventListener("click", function () {
        var n;
        for (n = 0; n < activity.items.length; n += 1) {
          if (!picks[n]) {
            say("Each line still needs a place.", "miss");
            return;
          }
        }
        for (n = 0; n < activity.items.length; n += 1) {
          if (picks[n] !== activity.items[n].bin) {
            say(activity.items[n].why, "miss");
            return;
          }
        }
        say(activity.ok || "Each line is in the place the text can bear.", "hold");
        ensureAdvance();
      });
      mount.appendChild(check);
    }

    function renderOrder(activity) {
      var order = activity.items.map(function (item) { return item.id; });
      var list = el("div", "stack");

      function paint() {
        list.textContent = "";
        order.forEach(function (id, idx) {
          var item = activity.items.filter(function (candidate) { return candidate.id === id; })[0];
          var row = el("div", "order-row");
          row.appendChild(el("p", null, item.t));
          var pair = el("div", "pair");
          var up = el("button", null, "Up");
          var down = el("button", null, "Down");
          up.type = "button";
          down.type = "button";
          up.disabled = idx === 0;
          down.disabled = idx === order.length - 1;
          up.addEventListener("click", function () {
            var swap = order[idx - 1];
            order[idx - 1] = order[idx];
            order[idx] = swap;
            var old = mount.querySelector("[data-advance]");
            if (old) old.remove();
            say("");
            paint();
          });
          down.addEventListener("click", function () {
            var swap = order[idx + 1];
            order[idx + 1] = order[idx];
            order[idx] = swap;
            var old = mount.querySelector("[data-advance]");
            if (old) old.remove();
            say("");
            paint();
          });
          pair.appendChild(up);
          pair.appendChild(down);
          row.appendChild(pair);
          list.appendChild(row);
        });
      }

      paint();
      mount.appendChild(list);
      var check = el("button", null, "Check this order");
      check.type = "button";
      check.addEventListener("click", function () {
        var missAt = -1;
        order.forEach(function (id, idx) {
          if (missAt === -1 && id !== activity.correct[idx]) missAt = idx;
        });
        var good = missAt === -1;
        var detail = activity.bad || "That order answers a different question.";
        if (!good) {
          var have = activity.items.filter(function (candidate) { return candidate.id === order[missAt]; })[0];
          var need = activity.items.filter(function (candidate) { return candidate.id === activity.correct[missAt]; })[0];
          detail = "Slot " + (missAt + 1) + " is still “" + have.t + "”. That slot needs “" + need.t + "”. " + (activity.bad || "");
        }
        say(good ? activity.ok : detail, good ? "hold" : "miss");
        if (good) ensureAdvance();
      });
      mount.appendChild(check);
    }

    function render() {
      mount.textContent = "";
      var activity = activities[index];
      if (!activity) return;
      if (activity.kicker) mount.appendChild(el("p", "kicker", activity.kicker));
      if (activity.passage) mount.appendChild(el("blockquote", "line", activity.passage));
      if (activity.prompt) mount.appendChild(el("p", null, activity.prompt));
      if (activity.type === "assign") renderAssign(activity);
      else if (activity.type === "order") renderOrder(activity);
      else renderChoose(activity);
      mount.appendChild(live);
    }

    render();
  });
})();
