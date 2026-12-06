const games = [
  {
    id: "archery",
    category: "Sports",
    name: "تیراندازی با کمان",
    icon: "🏹",
    description: "نشانه بگیر، کمان را بکش و شلیک کن. با ۵ کمان مختلف به هدف بزن.",
    age: "۷+ سال",
    tag: "نشانه‌گیری",
    accent: "#8b5a2b",
  },
  {
    id: "horse-coach",
    category: "Sports",
    name: "مربی اسب مسابقه",
    icon: "🐎",
    description: "اسب خود را تمرین بده، تغذیه کن و به مسابقه بفرست.",
    age: "۸+ سال",
    tag: "مربیگری",
    accent: "#8b5a2b",
  }
];

const filters = ["All", "Action", "Puzzle", "Racing", "Sports"];
let selectedCategory = "All";
let activeGameId = null;

const filtersEl = document.getElementById("filters");
const gamesGridEl = document.getElementById("gamesGrid");
const gameAreaEl = document.getElementById("gameArea");
const panelTitleEl = document.getElementById("panelTitle");
const panelBadgeEl = document.getElementById("panelBadge");
const themeToggleBtn = document.getElementById("themeToggle");
const randomGameBtn = document.getElementById("randomGameBtn");
const startBtn = document.getElementById("startBtn");
const browseBtn = document.getElementById("browseBtn");
const navButtons = document.querySelectorAll(".nav-item");

function renderFilters() {
  filtersEl.innerHTML = "";
  filters.forEach((filter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${selectedCategory === filter ? "active" : ""}`;
    btn.textContent = filter;
    btn.addEventListener("click", () => {
      selectedCategory = filter;
      renderFilters();
      const filtered = games.filter((game) => filter === "All" ? true : game.category === filter);
      activeGameId = filtered[0]?.id ?? null;
      renderGames();
      if (filtered[0]) renderGamePanel(filtered[0]);
    });
    filtersEl.appendChild(btn);
  });
}

function renderGames() {
  const filteredGames = games.filter((game) => {
    if (selectedCategory === "All") return true;
    return game.category === selectedCategory;
  });

  gamesGridEl.innerHTML = "";

  if (!filteredGames.length) {
    gamesGridEl.innerHTML = '<div class="empty-state"><p>No games found in this category.</p></div>';
    return;
  }

  filteredGames.forEach((game) => {
    const card = document.createElement("div");
    card.className = `game-card ${game.id === activeGameId ? "playing" : ""}`;
    card.innerHTML = `
      <div class="icon" style="background:${game.accent}25;">${game.icon}</div>
      <h4>${game.name}</h4>
      <p>${game.description}</p>
      <div class="card-meta">
        <span>${game.age}</span>
        <span class="badge">${game.tag}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      activeGameId = game.id;
      renderGames();
      renderGamePanel(game);
    });
    gamesGridEl.appendChild(card);
  });
}

function renderGamePanel(game) {
  if (!game) return;
  panelTitleEl.textContent = game.name;
  panelBadgeEl.textContent = game.category;

  switch (game.id) {
    case "archery":
      renderArcheryGame();
      break;
    case "horse-coach":
      renderHorseCoachGame();
      break;
    default:
      renderArcheryGame();
  }
}

function setButtonStatus(element, message, color = "#bed0f0") {
  if (!element) return;
  element.textContent = message;
  element.style.color = color;
}

const ARCHERY_URL = "archery-game/index.html";

function renderArcheryGame() {
  const gameArea = document.getElementById("gameArea");
  const title = document.getElementById("panelTitle");
  const badge = document.getElementById("panelBadge");
  if (!gameArea || !title || !badge) return;

  title.textContent = "تیراندازی با کمان";
  badge.textContent = "ورزشی";
  gameArea.innerHTML = `
    <div class="archery-intro">
      <div class="archery-badge" aria-hidden="true">🏹</div>
      <p>${games[0].description}</p>
      <div class="archery-actions">
        <button class="primary-btn" type="button" data-archery-start>شروع بازی تیراندازی با کمان</button>
        <button class="secondary-btn" type="button" data-archery-new-tab>بازکردن در زبانه جدید</button>
      </div>
      <div class="status-line" id="archeryStatus" role="status">آماده‌ای؟ روش بازی را انتخاب کن.</div>
    </div>
  `;

  gameArea.querySelector("[data-archery-start]").addEventListener("click", () => {
    window.location.href = ARCHERY_URL;
  });
  gameArea.querySelector("[data-archery-new-tab]").addEventListener("click", () => {
    const tab = window.open(ARCHERY_URL, "_blank", "noopener,noreferrer");
    const status = document.getElementById("archeryStatus");
    if (!tab && status) status.textContent = "مرورگر زبانه جدید را مسدود کرد. از دکمه شروع بازی استفاده کن.";
  });
}

function renderHorseCoachGame() {
  gameAreaEl.innerHTML = `
    <div class="game-box game-block">
      <div class="game-top">
        <div class="game-label">مربی اسب مسابقه</div>
      </div>
      <div class="archery-intro">
        <div class="archery-badge" style="background:linear-gradient(135deg,#8b5a2b,#5d3a1a);">🐎</div>
        <p>
          اسب خود را انتخاب کن، ۴ هفته تمرین بده، تغذیه کن و به مسابقه بفرست.
          نتیجه به کیفیت مربیگری تو بستگی دارد.
        </p>
      </div>
      <div class="archery-actions">
        <button type="button" id="openHorseCoachBtn" class="primary-btn">
          🏇 شروع بازی
        </button>
        <button type="button" id="openHorseCoachNewTab" class="secondary-btn">
          ↗ باز کردن در تب جدید
        </button>
      </div>
      <div class="status-line" id="horseCoachStatus">آماده برای مسابقه...</div>
    </div>
  `;

  const path = "horse-coach-game/index.html";
  document.getElementById("openHorseCoachBtn").addEventListener("click", () => {
    window.location.href = path;
  });
  document.getElementById("openHorseCoachNewTab").addEventListener("click", () => {
    window.open(path, "_blank", "noopener");
  });
}

function applyNavState() {
  navButtons.forEach((button) => {
    const isActive = button.dataset.category === selectedCategory;
    button.classList.toggle("active", isActive);
  });
}

function toggleTheme() {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggleBtn.textContent = isLight ? "☀️" : "🌙";
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextCategory = button.dataset.category || "All";
    selectedCategory = nextCategory;
    applyNavState();
    renderFilters();
    const filtered = games.filter((game) => nextCategory === "All" ? true : game.category === nextCategory);
    activeGameId = filtered[0]?.id ?? null;
    renderGames();
    if (filtered[0]) renderGamePanel(filtered[0]);
  });
});

themeToggleBtn.addEventListener("click", toggleTheme);

randomGameBtn.addEventListener("click", () => {
  const index = Math.floor(Math.random() * games.length);
  const selected = games[index];
  activeGameId = selected.id;
  selectedCategory = selected.category;
  applyNavState();
  renderFilters();
  renderGames();
  renderGamePanel(selected);
});

startBtn.addEventListener("click", () => {
  const firstGame = games[0];
  activeGameId = firstGame.id;
  selectedCategory = "All";
  applyNavState();
  renderFilters();
  renderGames();
  renderGamePanel(firstGame);
});

browseBtn.addEventListener("click", () => {
  const firstCategory = filters[1] || "Action";
  selectedCategory = firstCategory;
  applyNavState();
  renderFilters();
  const filtered = games.filter((game) => game.category === firstCategory);
  activeGameId = filtered[0]?.id ?? null;
  renderGames();
  if (filtered[0]) renderGamePanel(filtered[0]);
});

applyNavState();
renderFilters();
renderGames();

const initialGame = games[0];
activeGameId = initialGame.id;
renderGamePanel(initialGame);
