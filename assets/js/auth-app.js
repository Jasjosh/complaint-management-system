"use strict";

/* ─── Password toggle (auth pages) ──────────────────────────── */
document.querySelectorAll(".password-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var wrap = btn.closest(".input-password");
    var inp = wrap && wrap.querySelector("input");
    if (!inp) return;
    var show = inp.type === "password";
    inp.type = show ? "text" : "password";
    btn.textContent = show ? "Hide" : "Show";
    btn.setAttribute("aria-pressed", show);
  });
});

/* ─── Password strength (registration) ─────────────────────── */
(function () {
  var inp = document.getElementById("reg-password");
  var el  = document.getElementById("reg-password-strength");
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
})();

/* ─── Confirm password match (reset) ──────────────────────── */
(function () {
  var confirm = document.getElementById("reset-confirm");
  var newPwd  = document.getElementById("reset-new");
  if (!confirm || !newPwd) return;
  confirm.addEventListener("input", function () {
    if (confirm.value && confirm.value !== newPwd.value) {
      confirm.setCustomValidity("Passwords do not match.");
    } else {
      confirm.setCustomValidity("");
    }
  });
})();

/* ─── User Login ────────────────────────────────────────────── */
(function () {
  var form = document.getElementById("user-login-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("login-email").value.trim();
    var pwd   = document.getElementById("login-password").value;
    var alert = document.getElementById("login-alert");

    alert.hidden = true;

    if (!email || !pwd) {
      alert.textContent = "Please fill in all fields.";
      alert.hidden = false;
      return;
    }

    /* Demo credentials */
    if (email === "user@example.com" && pwd === "User123!") {
      try { sessionStorage.setItem("cms_user_session_v1", JSON.stringify({ name: "John Doe", email: email })); } catch(err){}
      window.location.href = "dashboard.html";
    } else {
      alert.textContent = "Invalid email or password. Try user@example.com / User123!";
      alert.hidden = false;
    }
  });
})();

/* ─── User Registration ─────────────────────────────────────── */
(function () {
  var form = document.getElementById("user-register-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name    = document.getElementById("reg-name").value.trim();
    var email   = document.getElementById("reg-email").value.trim();
    var pwd     = document.getElementById("reg-password").value;
    var contact = document.getElementById("reg-contact").value.trim();
    var alert   = document.getElementById("register-alert");

    alert.hidden = true;
    var errs = [];
    if (!name || name.length < 2)   errs.push("Full name must be at least 2 characters.");
    if (!email)                      errs.push("Email is required.");
    if (!pwd || pwd.length < 8)      errs.push("Password must be at least 8 characters.");
    if (!contact)                    errs.push("Contact number is required.");

    if (errs.length) {
      alert.textContent = errs[0];
      alert.hidden = false;
      return;
    }

    try { sessionStorage.setItem("cms_user_session_v1", JSON.stringify({ name: name, email: email })); } catch(err){}
    window.location.href = "dashboard.html";
  });
})();

/* ─── Reset Password ────────────────────────────────────────── */
(function () {
  var form = document.getElementById("user-reset-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email   = document.getElementById("reset-email").value.trim();
    var contact = document.getElementById("reset-contact").value.trim();
    var newPwd  = document.getElementById("reset-new").value;
    var confirm = document.getElementById("reset-confirm").value;
    var alert   = document.getElementById("reset-alert");

    alert.hidden = true;

    if (!email || !contact || !newPwd || !confirm) {
      alert.textContent = "All fields are required.";
      alert.hidden = false;
      return;
    }
    if (newPwd !== confirm) {
      alert.textContent = "Passwords do not match.";
      alert.hidden = false;
      return;
    }
    if (newPwd.length < 8) {
      alert.textContent = "Password must be at least 8 characters.";
      alert.hidden = false;
      return;
    }

    /* Show success then redirect */
    alert.className = "form-alert form-alert--success";
    alert.textContent = "Password updated successfully. Redirecting to sign in…";
    alert.hidden = false;
    setTimeout(function () { window.location.href = "index.html"; }, 2000);
  });
})();
