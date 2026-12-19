/* ==========================================================
   Rang Tamasha - js/app.js
   One file for all pages. Each function first checks that the
   element it needs exists, so it is safe to load on every page.
   ========================================================== */

// ---------- Data used by the whole site ----------
// slug = short name used in data-region attributes and in the URL
const REGIONS = [
  { slug: "punjab", name: "Punjab" },
  { slug: "sindh", name: "Sindh" },
  { slug: "kpk", name: "Khyber Pakhtunkhwa" },
  { slug: "balochistan", name: "Balochistan" },
  { slug: "gb", name: "Gilgit-Baltistan" },
  { slug: "ajk", name: "Azad Jammu & Kashmir" }
];
const CATEGORIES = ["Instrument", "Dance", "Festival", "Craft"];

// the current filter choices
const state = { search: "", region: "all", category: "all", favOnly: false };
let allItems = []; // filled after the JSON file is loaded

// ---------- Small helpers ----------
// localStorage can fail in private windows, so every use is wrapped in try/catch
const readStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
};
const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // storage not available: the site still works, it just forgets the choice
  }
};

// find the short slug for a region name, e.g. "Punjab" -> "punjab"
const getRegionSlug = (regionName) => {
  const found = REGIONS.find((region) => region.name === regionName);
  return found ? found.slug : "punjab";
};

// ---------- 1. Mobile menu (classList.toggle) ----------
function setupMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("site-nav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open"); // adds or removes the class
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// ---------- 2. Dark mode, remembered with localStorage ----------
function setupDarkMode() {
  const themeBtn = document.getElementById("theme-btn");
  if (!themeBtn) return;

  const showLabel = () => {
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  };

  // restore the saved choice when the page opens
  if (readStorage("rt-theme") === "dark") {
    document.body.classList.add("dark");
  }
  showLabel();

  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    writeStorage("rt-theme", isDark ? "dark" : "light");
    showLabel();
  });
}

// ---------- 3. Footer year and Back to top button (BOM) ----------
function setupFooterAndTopButton() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  const topBtn = document.getElementById("to-top");
  if (!topBtn) return;

  // show the button only after the visitor has scrolled down a bit
  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 300);
  });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------- 4. Favourites (hearts) saved in localStorage ----------
function getFavourites() {
  try {
    return JSON.parse(readStorage("rt-favourites")) || [];
  } catch (error) {
    return [];
  }
}

function toggleFavourite(id) {
  const favs = getFavourites();
  const updated = favs.includes(id) ? favs.filter((favId) => favId !== id) : [...favs, id];
  writeStorage("rt-favourites", JSON.stringify(updated));
  return updated.includes(id);
}

// ---------- 5. Gallery: build one card with the DOM ----------
function createCard(item, isFav) {
  const card = document.createElement("article");
  card.className = "card";
  card.setAttribute("data-region", getRegionSlug(item.region));

  // picture (with a coloured box if the file is missing)
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = `${item.name}, a ${item.category.toLowerCase()} from ${item.region}`;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    const placeholder = document.createElement("div");
    placeholder.className = "img-placeholder";
    placeholder.textContent = item.name;
    img.replaceWith(placeholder);
  });

  // heart button
  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "fav-btn";
  heart.textContent = isFav ? "\u2665" : "\u2661";
  heart.setAttribute("aria-pressed", String(isFav));
  heart.setAttribute("aria-label", `Save ${item.name} to favourites`);
  heart.addEventListener("click", () => {
    const nowFav = toggleFavourite(item.id);
    if (state.favOnly) {
      renderCards(); // the card may need to disappear from the favourites view
    } else {
      heart.textContent = nowFav ? "\u2665" : "\u2661";
      heart.setAttribute("aria-pressed", String(nowFav));
    }
  });

  // text part of the card
  const body = document.createElement("div");
  body.className = "card-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = item.category;

  const title = document.createElement("h3");
  title.textContent = item.name;

  const regionName = document.createElement("p");
  regionName.className = "card-region";
  regionName.textContent = item.region;

  const description = document.createElement("p");
  description.className = "card-text";
  description.textContent = item.description;

  body.append(tag, title, regionName, description);
  card.append(img, heart, body);
  return card;
}

// ---------- 6. Gallery: filter the items and redraw the cards ----------
function renderCards() {
  const grid = document.getElementById("card-grid");
  const countText = document.getElementById("result-count");
  const noResults = document.getElementById("no-results");
  if (!grid) return;

  const favs = getFavourites();

  // filter() keeps only the items that match every choice
  const shown = allItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(state.search);
    const matchesRegion = state.region === "all" || getRegionSlug(item.region) === state.region;
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesFav = !state.favOnly || favs.includes(item.id);
    return matchesSearch && matchesRegion && matchesCategory && matchesFav;
  });

  grid.replaceChildren(); // clear the old cards
  // map() turns every item into a card element
  grid.append(...shown.map((item) => createCard(item, favs.includes(item.id))));

  countText.textContent = `Showing ${shown.length} of ${allItems.length} items`;
  noResults.hidden = shown.length !== 0;
}

// make one filter button
function makeChip(label, group, value, regionSlug) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = label;
  chip.dataset.group = group; // "region" or "category"
  chip.dataset.value = value;
  if (regionSlug) chip.setAttribute("data-region", regionSlug); // gives it the region colours

  chip.addEventListener("click", () => {
    state[group] = value;
    updateChips();
    renderCards();
  });
  return chip;
}

// highlight the chips that are currently selected
function updateChips() {
  document.querySelectorAll(".chip[data-group]").forEach((chip) => {
    const isActive = state[chip.dataset.group] === chip.dataset.value;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
}

function setupFilters() {
  const regionRow = document.getElementById("region-filters");
  const categoryRow = document.getElementById("category-filters");
  const searchBox = document.getElementById("search-box");
  const favBtn = document.getElementById("fav-filter");
  if (!regionRow || !categoryRow || !searchBox || !favBtn) return;

  // region buttons
  regionRow.append(makeChip("All", "region", "all", null));
  REGIONS.forEach((region) => {
    regionRow.append(makeChip(region.name, "region", region.slug, region.slug));
  });

  // category buttons
  categoryRow.append(makeChip("All", "category", "all", null));
  CATEGORIES.forEach((category) => {
    categoryRow.append(makeChip(category, "category", category, null));
  });

  // pre-select a region if the link was gallery.html?region=punjab
  const wanted = new URLSearchParams(window.location.search).get("region");
  if (REGIONS.some((region) => region.slug === wanted)) {
    state.region = wanted;
  }
  updateChips();

  // search box: runs on every key press
  searchBox.addEventListener("input", () => {
    state.search = searchBox.value.trim().toLowerCase();
    renderCards();
  });

  // favourites-only button
  favBtn.addEventListener("click", () => {
    state.favOnly = !state.favOnly;
    favBtn.classList.toggle("active", state.favOnly);
    favBtn.setAttribute("aria-pressed", String(state.favOnly));
    renderCards();
  });
}

// load data/items.json with fetch and async/await
async function loadItems() {
  const grid = document.getElementById("card-grid");
  if (!grid) return; // not the gallery page

  setupFilters();
  try {
    const response = await fetch("data/items.json");
    if (!response.ok) {
      throw new Error(`Could not load the file (status ${response.status})`);
    }
    allItems = await response.json();
    renderCards();
  } catch (error) {
    grid.textContent = "Sorry, the gallery could not be loaded. Please open the site through a web server or the GitHub Pages link.";
  }
}

// ---------- 7. Contact form validation ----------
function setError(fieldId, message) {
  const errorBox = document.getElementById(`${fieldId}-error`);
  if (errorBox) errorBox.textContent = message; // textContent keeps it safe
}

function setupForm() {
  const form = document.getElementById("contact-form");
  const success = document.getElementById("form-success");
  if (!form || !success) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // we check everything ourselves first (nothing is sent anywhere)

    const fullname = form.elements["fullname"].value.trim();
    const email = form.elements["email"].value.trim();
    const region = form.elements["region"].value;
    const message = form.elements["message"].value.trim();
    let isValid = true;

    // clear old messages
    ["fullname", "email", "region", "message"].forEach((id) => setError(id, ""));
    success.hidden = true;

    if (fullname.length < 2) {
      setError("fullname", "Please enter your name (at least 2 letters).");
      isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email === "") {
      setError("email", "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setError("email", "That email does not look right. Try something like name@example.com.");
      isValid = false;
    }
    if (region === "") {
      setError("region", "Please choose a region.");
      isValid = false;
    }
    if (message.length < 10) {
      setError("message", "Please write at least 10 characters.");
      isValid = false;
    }

    if (isValid) {
      success.textContent = `Thank you, ${fullname}! Your suggestion has been noted.`;
      success.hidden = false;
      form.reset();
    }
  });
}

// ---------- Start everything ----------
setupMenu();
setupDarkMode();
setupFooterAndTopButton();
loadItems();
setupForm();
