const UIState = {
  mode: 1,
  p1Char: "boy",
  p2Char: "boy",
  bow: "longbow",
  target: "scarecrow",
  enableRoundTimer: false
};

function bindBtnGroup(selector, key, onPick) {
  const btns = document.querySelectorAll(selector);
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const val = btn.dataset[key];
      onPick(val);
    });
  });
}

function initUI() {
  // حالت بازی
  bindBtnGroup(".mode-btn", "mode", (val) => {
    UIState.mode = parseInt(val, 10);
    document.getElementById("p2-panel").classList.toggle("hidden", UIState.mode !== 2);
  });

  // کاراکتر بازیکن ۱
  bindBtnGroup("#p1-panel .char-btn", "char", (val) => UIState.p1Char = val);

  // کاراکتر بازیکن ۲
  bindBtnGroup("#p2-panel .char-btn", "char", (val) => UIState.p2Char = val);

  // کمان
  bindBtnGroup(".bow-btn", "bow", (val) => UIState.bow = val);

  // سیبل
  bindBtnGroup(".target-btn", "target", (val) => UIState.target = val);

  document.getElementById("enable-round-timer").addEventListener("change", (event) => {
    UIState.enableRoundTimer = event.target.checked;
  });

  // شروع
  document.getElementById("start-btn").addEventListener("click", () => {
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
