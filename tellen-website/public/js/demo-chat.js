// Chat for the /demo page. Talks to /api/demo-chat, which the server binds
// to the sample HVAC client. Replies are rendered as text, never HTML.
(function () {
  "use strict";

  var log = document.getElementById("log");
  var form = document.getElementById("form");
  var input = document.getElementById("input");
  var send = document.getElementById("send");
  var busy = false;

  function newId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function getSessionId() {
    try {
      var id = window.sessionStorage.getItem("tellenDemoSession");
      if (!id) {
        id = newId();
        window.sessionStorage.setItem("tellenDemoSession", id);
      }
      return id;
    } catch (e) {
      if (!getSessionId.fallback) getSessionId.fallback = newId();
      return getSessionId.fallback;
    }
  }

  function add(text, cls) {
    var div = document.createElement("div");
    div.className = "msg " + cls;
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function setBusy(on) {
    busy = on;
    send.disabled = on;
    input.disabled = on;
    if (!on) input.focus();
  }

  function sendMessage(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    add(text, "user");
    input.value = "";
    setBusy(true);
    var typing = add("Typing…", "bot typing");

    fetch("/api/demo-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, sessionId: getSessionId() }),
    })
      .then(function (res) {
        return res.json().then(
          function (data) { return { ok: res.ok, data: data }; },
          function () { return { ok: false, data: {} }; }
        );
      })
      .then(function (r) {
        typing.remove();
        if (r.ok && r.data && typeof r.data.reply === "string" && r.data.reply.trim()) {
          add(r.data.reply, "bot");
        } else {
          add((r.data && r.data.error) || "Sorry, something went wrong. Please try again.", "err");
        }
      })
      .catch(function () {
        typing.remove();
        add("Couldn't reach the assistant. Check your connection and try again.", "err");
      })
      .then(function () { setBusy(false); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    sendMessage(input.value);
  });

  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (chip) {
    chip.addEventListener("click", function () { sendMessage(chip.textContent); });
  });
})();
