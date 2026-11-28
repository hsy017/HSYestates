/* HSYestates authentication page logic (connected to Node backend) */

const AUTH_KEYS = {
  theme: "hsy-theme"
};

const DEMO_CREDENTIALS = {
  email: "demo@hsyestates.com",
  password: "password123"
};

function showError(message) {
  const el = document.getElementById("auth-error");
  if (!el) return;
  if (!message) {
    el.hidden = true;
    el.textContent = "";
    return;
  }
  el.textContent = message;
  el.hidden = false;
}

function setMode(mode) {
  const isSignup = mode === "signup";
  const tabs = document.querySelector(".auth-tabs");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const heading = document.getElementById("auth-heading");

  if (tabs) tabs.classList.toggle("is-signup", isSignup);
  document.getElementById("tab-login").classList.toggle("is-active", !isSignup);
  document.getElementById("tab-login").setAttribute("aria-selected", String(!isSignup));
  document.getElementById("tab-signup").classList.toggle("is-active", isSignup);
  document.getElementById("tab-signup").setAttribute("aria-selected", String(isSignup));

  loginForm.classList.remove("is-entering-left", "is-entering-right");
  signupForm.classList.remove("is-entering-left", "is-entering-right");

  loginForm.hidden = isSignup;
  signupForm.hidden = !isSignup;

  const activeForm = isSignup ? signupForm : loginForm;
  void activeForm.offsetWidth;
  activeForm.classList.add(isSignup ? "is-entering-right" : "is-entering-left");

  if (heading) {
    heading.textContent = isSignup ? "Create your account" : "Welcome back";
    heading.classList.remove("is-switching");
    void heading.offsetWidth;
    heading.classList.add("is-switching");
  }
  showError("");
}

function navigateWithTransition(href) {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    window.location.href = href;
    return;
  }
  document.body.classList.add("is-leaving");
  window.setTimeout(() => {
    window.location.href = href;
  }, 650);
}

function redirectAfterAuth() {
  const params = new URLSearchParams(window.location.search);
  const propertyId = params.get("property");
  const intent = params.get("intent");
  const target = new URL("index.html", window.location.href);
  if (propertyId) target.searchParams.set("property", propertyId);
  if (intent) target.searchParams.set("intent", intent);
  target.searchParams.set("welcome", "1");
  navigateWithTransition(target.toString());
}

async function postAuth(endpoint, payload) {
  if (window.location.protocol === "file:") {
    throw new Error("Backend not reachable from file://. Start the server with `node server.js` and open http://127.0.0.1:3000.");
  }
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify(payload)
  });
  let data = {};
  try {
    data = await response.json();
  } catch (e) {}
  if (!response.ok) {
    if (!data.error && (response.status === 404 || response.status === 405)) {
      throw new Error("Backend server not reached. Run `node server.js` and open http://127.0.0.1:3000 (not Live Server).");
    }
    throw new Error(data.error || "Authentication failed. Please try again.");
  }
  return data;
}

function setupTheme() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!button) return;
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0A0B" : "#FAFAF8");
    try { localStorage.setItem(AUTH_KEYS.theme, theme); } catch (e) {}
  }
  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    apply(root.getAttribute("data-theme") === "light" ? "dark" : "light");
  });
}

function initAuth() {
  setupTheme();

  if (window.location.protocol === "file:") {
    showError("Start the backend server (`node server.js`) and open http://127.0.0.1:3000/auth.html to sign in.");
  }

  const params = new URLSearchParams(window.location.search);
  setMode(params.get("mode") === "signup" ? "signup" : "login");

  const propertyTitle = params.get("title");
  const intent = params.get("intent");
  const contextBox = document.getElementById("auth-context");
  if (contextBox && (propertyTitle || intent === "buy")) {
    contextBox.hidden = false;
    contextBox.textContent = propertyTitle
      ? `Sign in or create an account to continue with ${propertyTitle}.`
      : "Sign in or create an account to continue buying your selected property.";
  }

  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.authMode));
  });

  document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
    });
  });

  document.getElementById("demo-fill")?.addEventListener("click", () => {
    const form = document.getElementById("login-form");
    form.elements.email.value = DEMO_CREDENTIALS.email;
    form.elements.password.value = DEMO_CREDENTIALS.password;
    showError("");
  });

  document.getElementById("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const submitBtn = form.querySelector(".auth-submit");
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    const remember = Boolean(form.elements.remember.checked);

    showError("");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Logging in…";
    }
    try {
      await postAuth("/api/auth/login", { email, password, remember });
      redirectAfterAuth();
    } catch (err) {
      showError(err.message);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Log In";
      }
    }
  });

  document.getElementById("signup-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    const confirm = form.elements.confirmPassword.value;

    if (password !== confirm) {
      showError("Passwords do not match.");
      return;
    }

    const submitBtn = form.querySelector(".auth-submit");
    showError("");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Creating account…";
    }
    try {
      await postAuth("/api/auth/signup", { name, email, password, remember: true });
      redirectAfterAuth();
    } catch (err) {
      showError(err.message);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Create Account";
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAuth);
} else {
  initAuth();
}

window.addEventListener("pageshow", () => {
  document.body.classList.remove("is-leaving");
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const link = event.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || link.target === "_blank") return;
  let url;
  try {
    url = new URL(link.href, window.location.href);
  } catch (e) {
    return;
  }
  if (url.origin !== window.location.origin) return;
  if (url.pathname === window.location.pathname && url.search === window.location.search) return;
  event.preventDefault();
  navigateWithTransition(url.toString());
});
