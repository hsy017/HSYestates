/* HSYestates User Profile page logic */

let currentUser = null;
let myListings = [];
let toastTimer = null;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-on");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 3200);
}

async function apiRequest(endpoint, options = {}) {
  if (window.location.protocol === "file:") {
    throw new Error("Start the server with `node server.js` and open http://127.0.0.1:3000.");
  }
  const response = await fetch(endpoint, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  let data = {};
  try {
    data = await response.json();
  } catch (e) {}
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

function renderAvatarInto(el, user) {
  if (!el) return;
  if (user?.avatarUrl) {
    el.innerHTML = `<img src="${escapeHtml(user.avatarUrl)}" alt="${escapeHtml(user.name || "Profile")}">`;
  } else {
    el.textContent = user?.initials || "HS";
  }
}

function renderDrawerAuth(user) {
  const guestEl = document.getElementById("auth-guest");
  const userEl = document.getElementById("auth-user");
  const logoutBtn = document.getElementById("nav-logout");
  const avatarEl = document.getElementById("user-avatar");
  const nameEl = document.getElementById("user-name");
  if (guestEl) guestEl.hidden = Boolean(user);
  if (userEl) userEl.hidden = !user;
  if (logoutBtn) logoutBtn.hidden = !user;
  if (user) {
    renderAvatarInto(avatarEl, user);
    if (nameEl) nameEl.textContent = user.name || "Profile";
  }
}

function renderProfileSummary(user) {
  const avatarPreview = document.getElementById("profile-avatar-preview");
  const removeBtn = document.getElementById("avatar-remove-btn");
  renderAvatarInto(avatarPreview, user);
  if (removeBtn) removeBtn.hidden = !user.avatarUrl;

  document.getElementById("profile-display-name").textContent = user.name || "HSYestates Member";
  document.getElementById("profile-display-email").textContent = user.email || "";

  const chips = [];
  if (user.profession) chips.push(user.profession);
  if (user.phone) chips.push(user.phone);
  if (user.gender) chips.push(user.gender);
  chips.push(`${myListings.length} listed ${myListings.length === 1 ? "property" : "properties"}`);

  document.getElementById("profile-meta-chips").innerHTML = chips
    .map((label) => `<span class="profile-chip">${escapeHtml(label)}</span>`)
    .join("");
}

function populateForm(user) {
  const form = document.getElementById("profile-form");
  if (!form) return;
  form.elements.name.value = user.name || "";
  form.elements.email.value = user.email || "";
  form.elements.phone.value = user.phone || "";
  form.elements.gender.value = user.gender || "";
  form.elements.profession.value = user.profession || "";
  form.elements.avatarUrl.value = user.avatarUrl || "";
  syncGenderSelect();
}

function renderMyListings() {
  const container = document.getElementById("my-listings-list");
  const countEl = document.getElementById("my-listings-count");
  if (countEl) countEl.textContent = String(myListings.length);
  if (!container) return;

  if (!myListings.length) {
    container.innerHTML = `
      <div class="empty">
        <h3>No listed properties yet</h3>
        <p>Publish a property from the main board and it will appear right here on your profile.</p>
        <a class="btn btn-primary" href="index.html#listings">Go to Listings</a>
      </div>
    `;
    return;
  }

  container.innerHTML = myListings.map((p) => {
    const priceText = `$${Number(p.price).toLocaleString("en-US")}${p.status === "rent" ? "/mo" : ""}`;
    const img = (p.images && p.images[0]) || "";
    return `
      <article class="profile-listing-row">
        <img src="${escapeHtml(img)}" alt="${escapeHtml(p.title)}">
        <div class="profile-listing-info">
          <div class="badges">
            <span class="badge badge-${escapeHtml(p.status)}">${p.status === "rent" ? "For Rent" : "For Sale"}</span>
            ${p.featured ? '<span class="badge badge-featured">Featured</span>' : ""}
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <span class="profile-listing-price">${escapeHtml(priceText)}</span>
          <span class="fine">${escapeHtml(p.address)}, ${escapeHtml(p.city)} · ${escapeHtml(p.beds)} bd · ${escapeHtml(p.baths)} ba · ${Number(p.sqft).toLocaleString("en-US")} Sq. Ft.</span>
        </div>
        <div class="profile-listing-actions">
          <a class="btn btn-ghost" href="index.html?property=${encodeURIComponent(p.id)}">View</a>
          <button type="button" class="btn btn-ghost text-btn-danger" data-delete-listing="${escapeHtml(p.id)}">Delete</button>
        </div>
      </article>
    `;
  }).join("");
}

function resizeImageFile(file, maxSize = 320) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => reject(new Error("Could not read image."));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Could not load file."));
    reader.readAsDataURL(file);
  });
}

function syncGenderSelect() {
  const select = document.getElementById("profile-gender");
  const wrap = select?._customWrap;
  if (!wrap) return;
  const opt = select.options[select.selectedIndex] || select.options[0];
  wrap.querySelector(".custom-select-value").textContent = opt ? opt.textContent : "";
  wrap.querySelectorAll(".custom-select-option").forEach((item) => {
    const active = item.dataset.value === select.value;
    item.classList.toggle("is-selected", active);
    item.setAttribute("aria-selected", String(active));
  });
}

function initGenderSelect() {
  const select = document.getElementById("profile-gender");
  if (!select || select._customWrap) return;
  const wrap = document.createElement("div");
  wrap.className = "custom-select";
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  select.classList.add("native-select-hidden");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  select._customWrap = wrap;

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "custom-select-trigger";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = `
    <span class="custom-select-value"></span>
    <svg class="custom-select-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  `;

  const menu = document.createElement("ul");
  menu.className = "custom-select-menu";
  menu.setAttribute("role", "listbox");
  menu.innerHTML = Array.from(select.options).map((opt) => `
    <li class="custom-select-option" role="option" data-value="${escapeHtml(opt.value)}">
      <span>${escapeHtml(opt.textContent)}</span>
      <svg class="custom-select-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </li>
  `).join("");

  wrap.appendChild(trigger);
  wrap.appendChild(menu);
  syncGenderSelect();

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const open = !wrap.classList.contains("is-open");
    wrap.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  });

  menu.addEventListener("click", (e) => {
    const option = e.target.closest(".custom-select-option");
    if (!option) return;
    e.stopPropagation();
    select.value = option.dataset.value ?? "";
    syncGenderSelect();
    wrap.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-select")) {
      wrap.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

function setupDrawer() {
  const overlay = document.getElementById("nav-drawer-overlay");
  const openBtn = document.getElementById("nav-drawer-open");
  function openDrawer() {
    if (!overlay) return;
    overlay.removeAttribute("inert");
    overlay.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeDrawer() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("inert", "");
    document.body.classList.remove("is-locked");
  }
  openBtn?.addEventListener("click", openDrawer);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest("[data-close='navDrawer']") || e.target.closest("[data-close-drawer]")) {
      closeDrawer();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay?.classList.contains("is-open")) closeDrawer();
  });
}

function setupThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!button) return;
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0A0B" : "#FAFAF8");
    try { localStorage.setItem("hsy-theme", theme); } catch (e) {}
  }
  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
}

function setupPageTransitions() {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");
  });
  if (reduce) return;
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
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = url.toString();
    }, 650);
  });
}

async function initProfile() {
  setupPageTransitions();
  setupThemeToggle();
  setupDrawer();
  initGenderSelect();

  try {
    const [meRes, listingsRes] = await Promise.all([
      apiRequest("/api/auth/me", { method: "GET" }),
      apiRequest("/api/listings", { method: "GET" })
    ]);
    currentUser = meRes.user || null;
    const allProps = Array.isArray(listingsRes.properties) ? listingsRes.properties : [];
    myListings = currentUser ? allProps.filter((p) => p.isCustom && p.canManage) : [];
  } catch (err) {
    currentUser = null;
    myListings = [];
  }

  renderDrawerAuth(currentUser);
  const guestBox = document.getElementById("profile-guest");
  const contentBox = document.getElementById("profile-content");

  if (!currentUser) {
    if (guestBox) guestBox.hidden = false;
    if (contentBox) contentBox.hidden = true;
    return;
  }

  if (guestBox) guestBox.hidden = true;
  if (contentBox) contentBox.hidden = false;
  populateForm(currentUser);
  renderProfileSummary(currentUser);
  renderMyListings();

  document.getElementById("avatar-upload-btn")?.addEventListener("click", () => {
    document.getElementById("avatar-file-input")?.click();
  });

  document.getElementById("avatar-file-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      const form = document.getElementById("profile-form");
      form.elements.avatarUrl.value = dataUrl;
      renderAvatarInto(document.getElementById("profile-avatar-preview"), { ...currentUser, avatarUrl: dataUrl });
      document.getElementById("avatar-remove-btn").hidden = false;
      showToast("Photo ready — click Save Profile to keep it.");
    } catch (err) {
      showToast(err.message);
    }
    e.target.value = "";
  });

  document.getElementById("avatar-remove-btn")?.addEventListener("click", () => {
    const form = document.getElementById("profile-form");
    form.elements.avatarUrl.value = "";
    renderAvatarInto(document.getElementById("profile-avatar-preview"), { ...currentUser, avatarUrl: "" });
    document.getElementById("avatar-remove-btn").hidden = true;
    showToast("Photo removed — click Save Profile to confirm.");
  });

  document.getElementById("profile-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const saveBtn = document.getElementById("profile-save-btn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving…";
    try {
      const result = await apiRequest("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify({
          name: form.elements.name.value.trim(),
          email: form.elements.email.value.trim(),
          phone: form.elements.phone.value.trim(),
          gender: form.elements.gender.value,
          profession: form.elements.profession.value.trim(),
          avatarUrl: form.elements.avatarUrl.value.trim()
        })
      });
      currentUser = result.user;
      renderDrawerAuth(currentUser);
      renderProfileSummary(currentUser);
      populateForm(currentUser);
      showToast("Profile updated!");
    } catch (err) {
      showToast(err.message);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save Profile";
    }
  });

  document.getElementById("my-listings-list")?.addEventListener("click", async (e) => {
    const delBtn = e.target.closest("[data-delete-listing]");
    if (!delBtn) return;
    const id = delBtn.dataset.deleteListing;
    try {
      await apiRequest(`/api/listings/${encodeURIComponent(id)}`, { method: "DELETE" });
      myListings = myListings.filter((p) => p.id !== id);
      renderMyListings();
      renderProfileSummary(currentUser);
      showToast("Listing deleted.");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("nav-logout")?.addEventListener("click", async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
    } catch (e) {}
    window.location.href = "index.html";
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProfile);
} else {
  initProfile();
}
