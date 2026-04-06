"use strict";

/* ── Session guard ─────────────────────────────────────────── */
(function () {
  try {
    if (!sessionStorage.getItem("cms_admin_session_v1")) {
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
    sessionStorage.removeItem("cms_admin_session_v1");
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

/* ── Modal helpers ─────────────────────────────────────────── */
window.openModal = function (id) {
  var el = document.getElementById(id);
  if (el) el.classList.add("open");
};
window.closeModal = function (id) {
  var el = document.getElementById(id);
  if (el) el.classList.remove("open");
};

/* Close modal on overlay click */
document.querySelectorAll(".modal-overlay").forEach(function (ov) {
  ov.addEventListener("click", function (e) {
    if (e.target === ov) ov.classList.remove("open");
  });
});

/* ── Slide panel helpers ───────────────────────────────────── */
window.openPanel = function (id) {
  var ov = document.getElementById("panel-overlay");
  var panel = document.getElementById(id);
  if (ov) ov.classList.add("open");
  if (panel) panel.classList.add("open");
};
window.closePanel = function (id) {
  var ov = document.getElementById("panel-overlay");
  var panel = document.getElementById(id);
  if (ov) ov.classList.remove("open");
  if (panel) panel.classList.remove("open");
};

/* Close panel on overlay click */
(function () {
  var ov = document.getElementById("panel-overlay");
  if (ov) ov.addEventListener("click", function () {
    ov.classList.remove("open");
    document.querySelectorAll(".slide-panel.open").forEach(function (p) { p.classList.remove("open"); });
  });
})();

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

/* ── Sortable table ────────────────────────────────────────── */
window.SortableTable = function (tbodyId, initialData) {
  var tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  var data = initialData.slice();
  var sortCol = null;
  var sortDir = 1;

  document.querySelectorAll("[data-sort]").forEach(function (th) {
    th.style.cursor = "pointer";
    th.addEventListener("click", function () {
      var col = th.dataset.sort;
      if (sortCol === col) {
        sortDir *= -1;
      } else {
        sortCol = col;
        sortDir = 1;
      }
      document.querySelectorAll("[data-sort]").forEach(function (h) {
        h.classList.remove("sort-asc", "sort-desc");
      });
      th.classList.add(sortDir === 1 ? "sort-asc" : "sort-desc");
      render();
    });
  });

  function render() {
    var sorted = data.slice().sort(function (a, b) {
      if (!sortCol) return 0;
      var av = a[sortCol] || "", bv = b[sortCol] || "";
      return av < bv ? -sortDir : av > bv ? sortDir : 0;
    });
    tbody.innerHTML = sorted.map(window._rowRenderer || function () { return ""; }).join("");
    attachRowActions();
  }

  function attachRowActions() {
    // override in page if needed
    if (typeof window._attachRowActions === "function") window._attachRowActions();
  }

  this.setData = function (d) { data = d.slice(); render(); };
  this.getData = function () { return data; };
  render();
  return this;
};

/* ── Live search filter ────────────────────────────────────── */
window.setupSearch = function (inputId, tableBodyId, cols) {
  var inp = document.getElementById(inputId);
  var tbody = document.getElementById(tableBodyId);
  if (!inp || !tbody) return;
  inp.addEventListener("input", function () {
    var q = inp.value.trim().toLowerCase();
    Array.from(tbody.rows).forEach(function (row) {
      var text = Array.from(row.cells).map(function (c) { return c.textContent.toLowerCase(); }).join(" ");
      row.hidden = q && text.indexOf(q) === -1;
    });
    updateCount(tableBodyId);
  });
};

function updateCount(tableBodyId) {
  var tbody = document.getElementById(tableBodyId);
  var counter = document.getElementById("row-count");
  if (!tbody || !counter) return;
  var visible = Array.from(tbody.rows).filter(function (r) { return !r.hidden; }).length;
  counter.textContent = visible + " record" + (visible !== 1 ? "s" : "");
}
