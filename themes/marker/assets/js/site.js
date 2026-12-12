// Marker theme: hover marker, theme toggle and email reveal. No library.
(function () {
  "use strict";

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  function effectiveTheme() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var toggle = document.getElementById("theme-toggle");
  function label() {
    if (toggle) toggle.textContent = effectiveTheme() === "dark" ? "Light mode" : "Dark mode";
  }
  if (toggle) {
    toggle.hidden = false;
    label();
    toggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode: keep for this page only */ }
      label();
    });
  }

  /* ---------- email reveal ---------- */
  // The address is stored as two reversed parts and only joined after a click.
  document.querySelectorAll(".email-reveal").forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var rev = function (s) { return s.split("").reverse().join(""); };
      var addr = rev(btn.getAttribute("data-u")) + "@" + rev(btn.getAttribute("data-d"));
      var a = document.createElement("a");
      a.href = "mailto:" + addr;
      a.textContent = addr;
      btn.replaceWith(a);
      a.focus();
    });
  });

  /* ---------- hover marker ---------- */
  // Marks the full sentence under the pointer, across wrapped rows.
  var main = document.getElementById("main");
  if (!main || main.getAttribute("data-marker") === "off") return;

  var BLOCKS = "p, li, h1, h2, h3, h4, dt, dd, .when";
  var SKIP = "pre, code, script, style, svg, button, .meta, [data-marker='off']";

  // 1. split text into word and space tokens
  var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      var el = n.parentElement;
      if (!el || el.closest(SKIP) || !el.closest(BLOCKS)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  var blocks = [];
  nodes.forEach(function (n) {
    var blk = n.parentElement.closest(BLOCKS);
    if (blocks.indexOf(blk) < 0) blocks.push(blk);
    var frag = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach(function (part) {
      if (!part) return;
      var span = document.createElement("span");
      span.className = /^\s+$/.test(part) ? "t sp" : "t w";
      span.textContent = part;
      frag.appendChild(span);
    });
    n.parentNode.replaceChild(frag, n);
  });

  // 2. number the sentences inside each block; a space after a full stop stays with the sentence before it
  blocks.forEach(function (blk, b) {
    var s = 0, ended = false;
    blk.querySelectorAll(".t").forEach(function (t) {
      if (t.parentElement.closest(BLOCKS) !== blk) return;
      if (ended && t.classList.contains("w")) { s++; ended = false; }
      t.setAttribute("data-s", b + ":" + s);
      if (t.classList.contains("w") && /[.!?]["')\]]?$/.test(t.textContent)) ended = true;
    });
  });

  // 3. mark and clear
  var current = [];
  function clear() {
    current.forEach(function (t) { t.style.transitionDelay = "0ms"; t.classList.remove("on"); });
    current = [];
  }
  function mark(list) {
    if (!list.length) { clear(); return; }
    if (current.length === list.length && current[0] === list[0]) return;
    clear();
    list.forEach(function (t, i) {
      t.style.transitionDelay = Math.min(i * 10, 260) + "ms";
      t.classList.add("on");
    });
    current = list;
  }
  function sentenceOf(target) {
    var tok = target.closest && target.closest(".t[data-s]");
    if (!tok) return null;
    return Array.prototype.slice.call(main.querySelectorAll('.t[data-s="' + tok.getAttribute("data-s") + '"]'));
  }

  main.addEventListener("pointerover", function (e) {
    if (e.pointerType === "touch") return;
    var list = sentenceOf(e.target);
    if (list) mark(list);
  });
  main.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") clear(); });
  // touch: a tap marks the tapped sentence until the next tap
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "touch") return;
    var list = main.contains(e.target) ? sentenceOf(e.target) : null;
    if (list) mark(list); else clear();
  });
  // keyboard: focusing a link marks the link text
  main.addEventListener("focusin", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (a) mark(Array.prototype.slice.call(a.querySelectorAll(".t")));
  });
  main.addEventListener("focusout", clear);
})();
