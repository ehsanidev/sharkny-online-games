(() => {
  const ARCHERY = {
    id: "archery", category: "Sports", name: "تیراندازی با کمان", icon: "🏹",
    description: "نشانه بگیر، کمان را بکش و شلیک کن. با ۵ کمان مختلف به هدف بزن.",
    age: "۷+ سال", tag: "Aim", accent: "#8b5a2b"
  };
  const ARCHERY_URL = "archery-game/index.html";

  function renderArcheryGame() {
    const gameArea = document.getElementById("gameArea");
    const title = document.getElementById("panelTitle");
    const badge = document.getElementById("panelBadge");
    if (!gameArea || !title || !badge) return;
    title.textContent = ARCHERY.name;
    badge.textContent = "ورزشی";
    gameArea.innerHTML = `<div class="archery-intro"><div class="archery-badge" aria-hidden="true">🏹</div><p>${ARCHERY.description}</p><div class="archery-actions"><button class="primary-btn" type="button" data-archery-start>شروع بازی تیراندازی با کمان</button><button class="secondary-btn" type="button" data-archery-new-tab>بازکردن در زبانه جدید</button></div><div class="status-line" id="archeryStatus" role="status">آماده‌ای؟ روش بازی را انتخاب کن.</div></div>`;
    gameArea.querySelector("[data-archery-start]").addEventListener("click", () => { window.location.href = ARCHERY_URL; });
    gameArea.querySelector("[data-archery-new-tab]").addEventListener("click", () => {
      const tab = window.open(ARCHERY_URL, "_blank", "noopener,noreferrer");
      const status = document.getElementById("archeryStatus");
      if (!tab && status) status.textContent = "مرورگر زبانه جدید را مسدود کرد. از دکمه شروع بازی استفاده کن.";
    });
  }

  const CATEGORY_LABELS = { All: "همه", Action: "اکشن", Puzzle: "پازل", Racing: "مسابقه", Sports: "ورزشی" };
  function getActiveCategory() {
    const activeFilter = document.querySelector(".filter-btn.active");
    if (activeFilter) return Object.keys(CATEGORY_LABELS).find(key => CATEGORY_LABELS[key] === activeFilter.textContent.trim()) || "All";
    return document.querySelector(".nav-item.active")?.dataset.category || "All";
  }
  function injectArcheryCard() {
    const grid = document.getElementById("gamesGrid");
    if (!grid) return;
    grid.querySelector("#archery-game-card")?.remove();
    const category = getActiveCategory();
    if (category !== "All" && category !== "Sports") {
      document.dispatchEvent(new CustomEvent("archery:ready", { detail: { visible: false } }));
      return;
    }
    const card = document.createElement("article");
    card.id = "archery-game-card";
    card.className = "game-card";
    card.innerHTML = `<div class="icon" style="background:${ARCHERY.accent}25;">${ARCHERY.icon}</div><h4>${ARCHERY.name}</h4><p>${ARCHERY.description}</p><div class="card-meta"><span>${ARCHERY.age}</span><span class="badge">${ARCHERY.tag}</span></div>`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "نمایش جزئیات تیراندازی با کمان");
    card.addEventListener("click", renderArcheryGame);
    card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); renderArcheryGame(); } });
    grid.appendChild(card);
    document.dispatchEvent(new CustomEvent("archery:ready", { detail: { visible: true, card } }));
  }
  function initialize() {
    requestAnimationFrame(() => {
      injectArcheryCard();
      document.addEventListener("click", event => {
        if (event.target.closest(".nav-item, .filter-btn")) queueMicrotask(injectArcheryCard);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
