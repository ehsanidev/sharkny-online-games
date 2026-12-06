const app = document.getElementById("app");
const game = new Game();

function statRow(label, value, key) {
  return `<div class="stat-row"><span>${label}</span><div class="stat-track"><div class="stat-bar" style="width:${value}%" data-stat="${key}"></div></div><strong>${Math.round(value)}</strong></div>`;
}

function renderStats(horse) {
  return `<div class="stats-grid">
    ${statRow("آمادگی هوازی", horse.aerobicFitness, "aerobic")}
    ${statRow("سرعت", horse.speed, "speed")}
    ${statRow("ریکاوری", horse.recovery, "recovery")}
    ${statRow("وزن", horse.weight, "weight")}
  </div>`;
}

function renderSetup() {
  app.innerHTML = `<section class="screen setup-card">
    <h1>🐎 مربی اسب مسابقه</h1>
    <div class="setup-form">
      <div class="form-row"><label for="horse-name">نام اسب</label><input id="horse-name" type="text" maxlength="30" placeholder="مثلاً آذرخش" /></div>
      <div class="form-row"><span>رنگ اسب</span><div class="color-group">
        ${Object.values(HORSE_COLORS).map((color, index) => `<button type="button" class="option-btn color-option${index === 0 ? " active" : ""}" data-color="${color.id}">${color.name} ${color.emoji}</button>`).join("")}
      </div></div>
      <button type="button" id="start-game" class="primary-btn">شروع آمادگی چهار هفته‌ای</button>
    </div>
  </section>`;

  let selectedColor = "brown";
  document.querySelectorAll(".color-option").forEach((button) => button.addEventListener("click", () => {
    selectedColor = button.dataset.color;
    document.querySelectorAll(".color-option").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  }));

  document.getElementById("start-game").addEventListener("click", () => {
    const name = document.getElementById("horse-name").value;
    game.start({ name, color: selectedColor });
    renderWeek();
  });
}

function renderWeek() {
  const state = game.getState();
  app.innerHTML = `<section class="screen week-card">
    <div class="week-header"><h1>هفته ${state.week} از ۴</h1><span>🐎 ${state.horse.name}</span></div>
    ${renderStats(state.horse)}
    <h2>برنامه تمرینی هفتگی</h2>
    <div class="schedule-grid">
      ${WEEK_DAYS.map((day, dayIndex) => `<article class="day-slot"><h3>${day}</h3><div class="day-training">${renderTrainingButtons(dayIndex)}</div></article>`).join("")}
    </div>
    <div class="warning-box" id="overtraining-warning" hidden></div>
    <h2 style="margin-top:18px">تغذیه این هفته</h2>
    <div class="nutrition-options">${renderNutritionOptions()}</div>
    <button type="button" id="confirm-week" class="primary-btn">تأیید هفته</button>
  </section>`;

  bindTrainingButtons();
  bindNutritionButtons();

  document.getElementById("confirm-week").addEventListener("click", () => {
    const summary = game.confirmWeek();
    renderSummary(summary);
  });
}

function renderSummary(summary) {
  const after = summary.after;
  const before = summary.before;
  const difference = (key) => after[key] - before[key];
  const formatChange = (key) => {
    const value = difference(key);
    return `${value >= 0 ? "+" : ""}${value}`;
  };

  app.innerHTML = `<section class="screen summary-card">
    <h1>خلاصه هفته ${summary.week}</h1>
    ${summary.overtrainingDays.length ? `<div class="warning-box">⚠️ در روزهای ${summary.overtrainingDays.map((day) => WEEK_DAYS[day]).join("، ")} اینترال شدید پشت سر هم انتخاب شد؛ ۱۰ ریکاوری اضافی کم شد.</div>` : ""}
    <div class="summary-list">
      <div>آمادگی هوازی: <strong>${formatChange("aerobicFitness")}</strong></div>
      <div>سرعت: <strong>${formatChange("speed")}</strong></div>
      <div>ریکاوری: <strong>${formatChange("recovery")}</strong></div>
      <div>وزن: <strong>${formatChange("weight")}</strong></div>
    </div>
    ${renderStats(after)}
    <button type="button" id="continue-week" class="primary-btn">${summary.week < 4 ? "ادامه به هفته بعد" : "رفتن به مسابقه"}</button>
  </section>`;

  document.getElementById("continue-week").addEventListener("click", () => {
    const state = game.continueAfterSummary();
    if (state.phase === "week") renderWeek();
    else renderRace();
  });
}

function renderRace() {
  app.innerHTML = `<section class="screen race-card">
    <h1>🏁 مسابقه نهایی</h1>
    ${renderStats(game.horse.snapshot())}
    <div class="race-lanes" id="race-lanes"></div>
    <button type="button" id="start-race" class="primary-btn">آغاز مسابقه</button>
  </section>`;

  document.getElementById("start-race").addEventListener("click", () => {
    const results = game.runRace();
    animateRace(results);
  });
}

function animateRace(results) {
  const lanes = document.getElementById("race-lanes");
  document.getElementById("start-race").remove();
  lanes.innerHTML = results.standings.map((horse) => {
    const isPlayer = horse.id === "player";
    return `<div class="race-lane"><span>${isPlayer ? "🐎 شما — " : "🐴 "}${horse.name}</span><div class="race-track"><div class="race-fill${isPlayer ? " player" : ""}" data-score="${horse.score}"></div></div><strong>${Math.round(horse.score)}</strong></div>`;
  }).join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".race-fill").forEach((bar) => {
      bar.style.width = `${Math.max(4, bar.dataset.score)}%`;
    });
  });

  setTimeout(() => renderResult(results), 1400);
}

function renderResult(results) {
  const player = results.player;
  app.innerHTML = `<section class="screen result-card">
    <h1>نتیجه مسابقه</h1>
    ${renderStats(game.horse.snapshot())}
    <div class="result-score"><strong>${player.result}</strong><span>رتبه ${results.playerPlace} از ۶</span></div>
    <p>${results.analysis}</p>
    <div class="actions" style="margin-top:18px"><button type="button" id="play-again" class="primary-btn">بازی مجدد</button></div>
  </section>`;

  document.getElementById("play-again").addEventListener("click", () => {
    game.reset();
    renderSetup();
  });
}

document.addEventListener("DOMContentLoaded", renderSetup);
