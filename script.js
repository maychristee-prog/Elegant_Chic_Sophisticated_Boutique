index.html
<head>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>

/* Elegant Chic and Sophisticated Boutique - client-side interactivity
   Products page: Favorites (click to save, list updates, remembered with localStorage)
   Contact page:  JavaScript form validation + saved draft (localStorage)
   Pages without these elements simply skip the related code. */
"use strict";

/* ---------- Data (objects and arrays) ---------- */

// Object: the localStorage keys used by the site
const STORAGE_KEYS = {
  favorites: "ecsb-favorites",
  draft: "ecsb-contact-draft"
};

// Object: validation rules, one entry per form field.
// Each check returns an error message, or "" when the value is acceptable.
const FIELD_RULES = {
  "full-name": function (value) {
    if (value.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    if (!/^\p{L}[\p{L}\s'.-]*$/u.test(value.trim())) {
      return "Your name can include letters, spaces, apostrophes, periods, and hyphens only.";
    }
    return "";
  },
  "email": function (value) {
    if (value.trim() === "") {
      return "Please enter your email address.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
      return "Please enter a valid email address, such as name@example.com.";
    }
    return "";
  },
  "phone": function (value) {
    if (value.trim() === "") {
      return ""; // optional field
    }
    if (!/^[0-9+().\s-]+$/.test(value.trim())) {
      return "Phone numbers can include digits, spaces, and + ( ) . - only.";
    }
    const digits = value.replace(/\D/g, "").length;
    if (digits < 7 || digits > 15) {
      return "Please enter a phone number with 7 to 15 digits, or leave this field blank.";
    }
    return "";
  },
  "topic": function (value) {
    return value === "" ? "Please choose a message topic." : "";
  },
  "message": function (value) {
    const length = value.trim().length;
    if (length < 10) {
      return "Please write at least 10 characters so we can help you (currently " + length + ").";
    }
    if (length > 1000) {
      return "Please keep your message to 1,000 characters or fewer.";
    }
    return "";
  }
};

// Array: ids of the fields in page order (used for validation order and focus)
const FIELD_IDS = Object.keys(FIELD_RULES);

// Array of objects: products read from the page (filled in by readProducts)
let products = [];

// Array of strings: ids of the favorites the user has saved
let favorites = [];

/* ---------- Safe storage helpers ---------- */

function readStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch (error) {
    return null; // storage blocked or data unreadable: continue without it
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // storage full or blocked: the page still works, it just will not remember
  }
}

function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    // ignore
  }
}

/* ---------- Products page: favorites ---------- */

function readProducts() {
  const cards = document.querySelectorAll("[data-product-id]");
  return Array.from(cards).map(function (card) {
    return { id: card.dataset.productId, name: card.dataset.productName, element: card };
  });
}

function loadFavorites() {
  const saved = readStorage(STORAGE_KEYS.favorites);
  const validIds = products.map(function (product) { return product.id; });
  if (!Array.isArray(saved)) {
    return [];
  }
  // keep only ids that still exist on the page
  return saved.filter(function (id) { return validIds.includes(id); });
}

function saveFavorites() {
  writeStorage(STORAGE_KEYS.favorites, favorites);
}

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter(function (savedId) { return savedId !== id; });
  } else {
    favorites.push(id);
  }
  saveFavorites();
  renderFavorites();
}

function removeFavorite(id) {
  favorites = favorites.filter(function (savedId) { return savedId !== id; });
  saveFavorites();
  renderFavorites();
}

function focusFavoritesHeading() {
  // keeps keyboard focus on the page when the button that was just used disappears
  const heading = document.getElementById("favorites-heading");
  heading.setAttribute("tabindex", "-1");
  heading.focus();
}

function clearFavorites() {
  favorites = [];
  saveFavorites();
  renderFavorites();
  focusFavoritesHeading();
}

function updateFavoriteButtons() {
  products.forEach(function (product) {
    const button = product.element.querySelector(".favorite-button");
    if (button) {
      button.setAttribute("aria-pressed", String(isFavorite(product.id)));
    }
  });
}

function renderFavorites() {
  const list = document.getElementById("favorites-list");
  const count = document.getElementById("favorites-count");
  const empty = document.getElementById("favorites-empty");
  const clearButton = document.getElementById("clear-favorites");

  list.innerHTML = "";
  favorites.forEach(function (id) {
    const product = products.find(function (item) { return item.id === id; });
    if (!product) { return; }

    const item = document.createElement("li");

    const link = document.createElement("a");
    link.href = "#" + product.id;
    link.textContent = product.name;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button-secondary";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + product.name + " from favorites");
    remove.addEventListener("click", function () {
      removeFavorite(product.id);
      focusFavoritesHeading();
    });

    item.append(link, remove);
    list.appendChild(item);
  });

  count.textContent = "(" + favorites.length + ")";
  empty.hidden = favorites.length > 0;
  clearButton.hidden = favorites.length === 0;
  updateFavoriteButtons();
}

function addFavoriteButtons() {
  products.forEach(function (product) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "favorite-button";
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = 'Favorite<span class="visually-hidden"> ' + product.name + "</span>";
    button.addEventListener("click", function () { toggleFavorite(product.id); });
    product.element.appendChild(button);
  });
}

function initProducts() {
  products = readProducts();
  if (products.length === 0 || !document.getElementById("favorites-panel")) {
    return;
  }
  favorites = loadFavorites();
  addFavoriteButtons();
  document.getElementById("favorites-panel").hidden = false;
  document.getElementById("clear-favorites").addEventListener("click", clearFavorites);
  renderFavorites();
}

/* ---------- Contact page: validation ---------- */

function getFieldValue(field) {
  return field.value;
}

function showError(field, message) {
  const errorBox = document.getElementById(field.id + "-error");
  errorBox.textContent = "Error: " + message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const errorBox = document.getElementById(field.id + "-error");
  errorBox.textContent = "";
  field.removeAttribute("aria-invalid");
}

function validateField(field) {
  const message = FIELD_RULES[field.id](getFieldValue(field));
  if (message) {
    showError(field, message);
    return false;
  }
  clearError(field);
  return true;
}

function validateForm(form) {
  let firstInvalid = null;
  let invalidCount = 0;
  FIELD_IDS.forEach(function (id) {
    const field = form.elements[id];
    if (!validateField(field)) {
      invalidCount += 1;
      if (firstInvalid === null) { firstInvalid = field; }
    }
  });
  return { valid: invalidCount === 0, firstInvalid: firstInvalid, invalidCount: invalidCount };
}

function updateCounter(form) {
  const counter = document.getElementById("message-counter");
  counter.textContent = form.elements["message"].value.length + " / 1000";
}

function setStatus(message) {
  const status = document.getElementById("form-status");
  status.textContent = message;
  status.classList.toggle("is-visible", message !== "");
}

/* ---------- Contact page: saved draft ---------- */

function collectDraft(form) {
  const draft = {};
  FIELD_IDS.forEach(function (id) { draft[id] = form.elements[id].value; });
  return draft;
}

function saveDraft(form) {
  const draft = collectDraft(form);
  const hasContent = Object.values(draft).some(function (value) { return value.trim() !== ""; });
  if (hasContent) {
    writeStorage(STORAGE_KEYS.draft, draft);
  } else {
    removeStorage(STORAGE_KEYS.draft);
  }
}

function loadDraft(form) {
  const draft = readStorage(STORAGE_KEYS.draft);
  if (draft === null || typeof draft !== "object") { return false; }
  let restored = false;
  FIELD_IDS.forEach(function (id) {
    if (typeof draft[id] === "string" && draft[id] !== "") {
      form.elements[id].value = draft[id];
      restored = true;
    }
  });
  return restored;
}

function clearDraft(form) {
  removeStorage(STORAGE_KEYS.draft);
  FIELD_IDS.forEach(function (id) {
    form.elements[id].value = "";
    clearError(form.elements[id]);
  });
  updateCounter(form);
  document.getElementById("draft-note").hidden = true;
  setStatus("");
}

function handleSubmit(event, form) {
  event.preventDefault(); // always stop the page from reloading; this demo has no server
  const result = validateForm(form);

  if (!result.valid) {
    const word = result.invalidCount === 1 ? "field" : "fields";
    setStatus("Please correct the " + result.invalidCount + " " + word + " with error messages. Your entries were kept.");
    result.firstInvalid.focus();
    return;
  }

  const firstName = form.elements["full-name"].value.trim().split(/\s+/)[0];
  removeStorage(STORAGE_KEYS.draft);
  form.reset();
  FIELD_IDS.forEach(function (id) { clearError(form.elements[id]); });
  updateCounter(form);
  document.getElementById("draft-note").hidden = true;
  setStatus("Thank you, " + firstName + "! Your message passed every check. This student demo does not send email, so nothing was transmitted.");
  document.getElementById("form-status").focus();
}

function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) { return; }

  form.noValidate = true; // JavaScript shows the messages instead of the browser's pop-ups

  if (loadDraft(form)) {
    document.getElementById("draft-note").hidden = false;
  }
  updateCounter(form);

  FIELD_IDS.forEach(function (id) {
    const field = form.elements[id];
    field.addEventListener("blur", function () {
      if (field.value !== "" || field.hasAttribute("aria-invalid")) { validateField(field); }
    });
    field.addEventListener("input", function () {
      if (field.hasAttribute("aria-invalid")) { validateField(field); } // clears the error as soon as it is fixed
      if (id === "message") { updateCounter(form); }
      saveDraft(form);
      setStatus("");
    });
    field.addEventListener("change", function () { saveDraft(form); });
  });

  form.addEventListener("submit", function (event) { handleSubmit(event, form); });
  document.getElementById("clear-draft").addEventListener("click", function () { clearDraft(form); });
}

/* ---------- Start ---------- */

document.addEventListener("DOMContentLoaded", function () {
  initProducts();
  initContact();
});
