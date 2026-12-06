const STORAGE_KEY = "archery-game-settings";

const DEFAULT_UI_STATE = {
  mode: 1,
  p1Char: "boy",
  p2Char: "boy",
  bow: "longbow",
  target: "scarecrow",
  enableRoundTimer: false
};

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...DEFAULT_UI_STATE, ...saved } : { ...DEFAULT_UI_STATE };
  } catch (error) {
    return { ...DEFAULT_UI_STATE };
  }
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(UIState));
  } catch (error) {
    console.warn("Could not save archery game settings.", error);
  }
}

const UIState = loadSettings();

function setActiveButton(selector, value, dataKey) {
  document.querySelectorAll(selector).forEach(button => {
    const active = button.dataset[dataKey] === String(value);
    button.classList.toggle("active", active);
  });
}

function bindBtnGroup(selector, key, onPick) {
  const btns = document.querySelectorAll(selector);
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const val = btn.dataset[key];
      onPick(val);
      saveSettings();
    });
  });
}

function initUI() {
  setActiveButton(".mode-btn", UIState.mode, "mode");
  setActiveButton("#p1-panel .char-btn", UIState.p1Char, "char");
  setActiveButton("#p2-panel .char-btn", UIState.p2Char, "char");
  setActiveButton(".bow-btn", UIState.bow, "bow");
  setActiveButton(".target-btn", UIState.target, "target");

  document.getElementById("p2-panel").classList.toggle("hidden", UIState.mode !== 2);

  const roundTimerCheckbox = document.getElementById("enable-round-timer");
  roundTimerCheckbox.checked = Boolean(UIState.enableRoundTimer);

  bindBtnGroup(".mode-btn", "mode", (val) => {
    UIState.mode = parseInt(val, 10);
    document.getElementById("p2-panel").classList.toggle("hidden", UIState.mode !== 2);
  });

  bindBtnGroup("#p1-panel .char-btn", "char", (val) => UIState.p1Char = val);
  bindBtnGroup("#p2-panel .char-btn", "char", (val) => UIState.p2Char = val);
  bindBtnGroup(".bow-btn", "bow", (val) => UIState.bow = val);
  bindBtnGroup(".target-btn", "target", (val) => UIState.target = val);

  roundTimerCheckbox.addEventListener("change", (event) => {
    UIState.enableRoundTimer = event.target.checked;
    saveSettings();
  });

  document.getElementById("start-btn").addEventListener("click", () => {
    saveSettings();
    document.getElementById("setup-screen").classList.remove("active");
    document.getElementById("game-screen").classList.add("active");

    const canvas = document.getElementById("game-canvas");
    new Game(canvas, {
      mode: UIState.mode,
      p1Char: UIState.p1Char,
      p2Char: UIState.p2Char,
      bow: UIState.bow,
      target: UIState.target,
      enableRoundTimer: UIState.enableRoundTimer
    });
  });
}
