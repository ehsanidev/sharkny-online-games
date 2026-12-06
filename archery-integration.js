(() => {
  const ARCHERY = {
    id: "archery",
    category: "Sports",
    name: "Archery",
    icon: "🏹",
    description: "Aim, draw, and shoot. Hit the target with 5 different bows.",
    age: "Ages 7+",
    tag: "Aim",
    accent: "#8b5a2b"
  };
  const ARCHERY_URL = "archery-game/index.html";

  function renderArcheryGame() {
    const gameArea = document.getElementById("gameArea");
    const title = document.getElementById("panelTitle");
    const badge = document.getElementById("panelBadge");
    if (!gameArea || !title || !badge) return;

    title.textContent = "Archery";
    badge.textContent = "Sports";
    gameArea.innerHTML = `
      <div class="archery-intro">
        <div class="archery-badge" aria-hidden="true">🏹</div>
        <p>${ARCHERY.description}</p>
        <div class="archery-actions">
          <button class="primary-btn" type="button" data-archery-start>Start Archery Game</button>
          <button class="secondary-btn" type="button" data-archery-new-tab>Open in new tab</button>
        </div>
        <div class="status-line" id="archeryStatus" role="status">Ready when you are — choose how to play.</div>
      </div>
    `;

    gameArea.querySelector("[data-archery-start]").addEventListener("click", () => {
      window.location.href = ARCHERY_URL;
    });
    gameArea.querySelector("[data-archery-new-tab]").addEventListener("click", () => {
      const tab = window.open(ARCHERY_URL, "_blank", "noopener,noreferrer");
      const status = document.getElementById("archeryStatus");
      if (!tab && status) status.textContent = "Your browser blocked the new tab. Use Start Archery Game instead.";
    });
  }

  function getActiveCategory() {
    const activeFilter = document.querySelector(".filter-btn.active");
    if (activeFilter) return activeFilter.textContent.trim();
    const activeNav = document.querySelector(".nav-item.active");
    return activeNav?.dataset.category || "All";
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
    card.innerHTML = `
      <div class="icon" style="background:${ARCHERY.accent}25;">${ARCHERY.icon}</div>
      <h4>${ARCHERY.name}</h4>
      <p>${ARCHERY.description}</p>
      <div class="card-meta"><span>${ARCHERY.age}</span><span class="badge">${ARCHERY.tag}</span></div>
    `;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "Open Archery game details");
    card.addEventListener("click", renderArcheryGame);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderArcheryGame();
      }
    });
    grid.appendChild(card);
    document.dispatchEvent(new CustomEvent("archery:ready", { detail: { visible: true, card } }));
  }

  function scheduleInjection() {
    queueMicrotask(injectArcheryCard);
  }

  function initialize() {
    requestAnimationFrame(() => {
      injectArcheryCard();
      document.addEventListener("click", event => {
        if (event.target.closest(".nav-item, .filter-btn")) scheduleInjection();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
