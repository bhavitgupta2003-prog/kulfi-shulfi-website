/* Kulfi Shulfi — chat assistant widget.
   Talks to the Cloudflare Worker at KS.config.chatEndpoint.
   While that is empty, it answers from a small built-in FAQ so you can preview it. */
(function () {
  "use strict";
  var KS = window.KS || { config: {}, stores: [] };
  var C = KS.config || {};
  var history = [];
  var busy = false;

  var root = document.createElement("div");
  root.className = "kc";
  root.innerHTML =
    '<button class="kc-fab" type="button" aria-label="Chat with Kulfi Shulfi" aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>' +
    '</button>' +
    '<section class="kc-panel" role="dialog" aria-label="Kulfi Shulfi chat" hidden>' +
      '<header class="kc-head"><div><strong>Kulfi Shulfi</strong><span>Ask us anything</span></div><button class="kc-close" type="button" aria-label="Close chat">&times;</button></header>' +
      '<div class="kc-log" aria-live="polite"></div>' +
      '<div class="kc-chips"></div>' +
      '<form class="kc-form"><input type="text" maxlength="300" placeholder="Type your question…" aria-label="Your question" autocomplete="off"><button type="submit" aria-label="Send">&#10148;</button></form>' +
    '</section>';
  document.body.appendChild(root);

  var fab = root.querySelector(".kc-fab"), panel = root.querySelector(".kc-panel"),
      log = root.querySelector(".kc-log"), form = root.querySelector(".kc-form"),
      input = form.querySelector("input"), chips = root.querySelector(".kc-chips");

  function add(role, text) {
    var d = document.createElement("div");
    d.className = "kc-msg kc-" + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  ["What flavours do you have?", "Where are your stores?", "Do you have sugar-free kulfi?", "Bulk or business orders"].forEach(function (q) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = q;
    b.onclick = function () { send(q); };
    chips.appendChild(b);
  });

  function open(on) {
    panel.hidden = !on;
    fab.setAttribute("aria-expanded", on ? "true" : "false");
    root.classList.toggle("kc-open", on);
    if (on) {
      if (!log.children.length) add("bot", "Hi! I'm the Kulfi Shulfi assistant. Ask me about our flavours, stores or bulk orders.");
      setTimeout(function () { input.focus(); }, 50);
    }
  }
  fab.onclick = function () { open(panel.hidden); };
  root.querySelector(".kc-close").onclick = function () { open(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) open(false); });

  var phones = [C.phone, C.phone2, C.phone3].filter(Boolean).join(" / ");
  function fallback(q) {
    q = q.toLowerCase();
    if (/sugar/.test(q)) return "Yes! We have Sugar-Free Malai and Sugar-Free Kesar Pista stick kulfis.";
    if (/flavo|menu|have|varie/.test(q)) return "We make 16 flavours, including Malai, Kesar Pista, Mango, Paan, Gulkand, Litchi, Chilli Guava and Death by Chocolate, as stick kulfis, slices and family packs. See them all on the Our Kulfis page.";
    if (/store|where|location|outlet|near|shop/.test(q)) return "We have outlets across Bengaluru, such as HSR, Indiranagar, JP Nagar, Whitefield and Marathahalli. The Store Locator page has every address with a map link.";
    if (/bulk|business|hotel|wholesale|partner|corporate/.test(q)) return "For bulk, hotel or retail orders, please use the Business Enquiries page or call " + phones + ".";
    if (/contact|phone|call|email|number/.test(q)) return "You can call " + phones + " or email " + (C.email || "us") + ".";
    return "I'm not sure about that one. Please call " + phones + " or email " + (C.email || "us") + " and the team will help.";
  }

  function send(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    chips.hidden = true;
    input.value = "";
    add("user", text);
    history.push({ role: "user", content: text });
    var wait = add("bot", "…");
    wait.classList.add("kc-wait");
    var done = function (reply) {
      wait.classList.remove("kc-wait");
      wait.textContent = reply;
      history.push({ role: "assistant", content: reply });
      log.scrollTop = log.scrollHeight;
      busy = false;
    };
    if (!C.chatEndpoint) { setTimeout(function () { done(fallback(text)); }, 500); return; }
    fetch(C.chatEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { done(d.reply || fallback(text)); })
      .catch(function () { done("Sorry, I can't reach the assistant right now. Please call " + phones + "."); });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
})();
