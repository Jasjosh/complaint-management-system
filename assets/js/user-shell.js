"use strict";

/* ── Session guard ─────────────────────────────────────────── */
(function () {
  try {
    if (!sessionStorage.getItem("cms_user_session_v1")) {
      window.location.replace("index.html");
    }
  } catch (e) { /* ignore */ }
})();

/* ── Sidebar active link ───────────────────────────────────── */
(function () {
  var links = document.querySelectorAll(".sidebar__link");
  var current = location.pathname.split("/").pop() || "dashboard.html";
  links.forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href === current) a.classList.add("active");
  });
})();

/* ── Sign out ──────────────────────────────────────────────── */
(function () {
  var btn = document.getElementById("signout-btn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    sessionStorage.removeItem("cms_user_session_v1");
    window.location.href = "index.html";
  });
})();

/* ── Toast ─────────────────────────────────────────────────── */
window.showToast = function (msg, type) {
  type = type || "success";
  var stack = document.getElementById("toast-stack");
  if (!stack) return;
  var t = document.createElement("div");
  t.className = "toast toast--" + type;
  t.textContent = msg;
  stack.appendChild(t);
  setTimeout(function () { t.style.transition = "opacity 0.4s"; t.style.opacity = "0"; }, 2400);
  setTimeout(function () { t.remove(); }, 2900);
};

/* ── Password show/hide ────────────────────────────────────── */
document.querySelectorAll(".password-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var inp = btn.closest(".input-password").querySelector("input");
    var show = inp.type === "password";
    inp.type = show ? "text" : "password";
    btn.textContent = show ? "Hide" : "Show";
    btn.setAttribute("aria-pressed", show);
  });
});

/* ── Password strength ─────────────────────────────────────── */
window.initPasswordStrength = function (inputId, strengthId) {
  var inp = document.getElementById(inputId);
  var el  = document.getElementById(strengthId);
  if (!inp || !el) return;
  var labels = ["", "Weak", "Fair", "Good", "Strong"];
  inp.addEventListener("input", function () {
    var v = inp.value, score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    el.dataset.level = v.length ? score : 0;
    var lbl = el.querySelector(".password-strength__label");
    if (lbl) lbl.textContent = v.length ? labels[score] : "";
  });
};

/* ── Character counter ─────────────────────────────────────── */
window.initCharCounter = function (textareaId, counterId, max) {
  var ta = document.getElementById(textareaId);
  var ct = document.getElementById(counterId);
  if (!ta || !ct) return;
  function update() {
    var rem = max - ta.value.length;
    ct.textContent = rem + " characters remaining";
    ct.className = "char-counter" + (rem < 100 ? " warn" : "") + (rem < 20 ? " danger" : "");
  }
  ta.addEventListener("input", update);
  update();
};

/* ── Live search filter ────────────────────────────────────── */
window.setupSearch = function (inputId, tableBodyId) {
  var inp = document.getElementById(inputId);
  var tbody = document.getElementById(tableBodyId);
  if (!inp || !tbody) return;
  inp.addEventListener("input", function () {
    var q = inp.value.trim().toLowerCase();
    Array.from(tbody.rows).forEach(function (row) {
      var text = Array.from(row.cells).map(function (c) { return c.textContent.toLowerCase(); }).join(" ");
      row.hidden = q && text.indexOf(q) === -1;
    });
  });
};

/* ── File input label ──────────────────────────────────────── */
(function () {
  var fileInputs = document.querySelectorAll("input[type='file']");
  fileInputs.forEach(function (inp) {
    var display = inp.closest(".file-input-wrap") && inp.closest(".file-input-wrap").querySelector(".file-name-display");
    if (!display) return;
    inp.addEventListener("change", function () {
      display.textContent = inp.files[0] ? inp.files[0].name : "No file chosen";
    });
  });
})();
