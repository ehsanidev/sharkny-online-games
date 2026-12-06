(() => {
  const CATEGORY_LABELS = { All: "همه", Action: "اکشن", Puzzle: "پازل", Racing: "مسابقه", Sports: "ورزشی" };
  const translations = {
    "Sonic Run": "دوی سونیک", "Race through loop-de-loops and collect glowing rings.": "از حلقه‌ها عبور کن و حلقه‌های درخشان را جمع کن.", "Ages 7+": "۷+ سال",
    "Memory Merge": "ادغام حافظه", "Match neon cards and beat your high score.": "کارت‌های نئون را جفت کن و رکورد خودت را بشکن.", "Ages 8+": "۸+ سال",
    "Math Blast": "انفجار ریاضی", "Solve speed math and keep the combo alive.": "ریاضی سریع حل کن و کمبو را زنده نگه دار.", "Ages 6+": "۶+ سال",
    "Word Wave": "موج کلمات", "Unscramble the letters and build a word.": "حروف را مرتب کن و یک کلمه بساز.",
    "Racer Arcade": "مسابقه آرکید", "Choose the right route and win the race.": "مسیر درست را انتخاب کن و برنده شو.",
    "Color Burst": "انفجار رنگ", "Guess the correct color from each clue.": "از روی هر سرنخ، رنگ درست را حدس بزن.", "Ages 5+": "۵+ سال",
    "Maze Mission": "مأموریت هزارتو", "Follow the right path and escape the maze.": "مسیر درست را دنبال کن و از هزارتو خارج شو.",
    "Sky Fly": "پرواز آسمان", "Pick the right route to reach the finish line.": "مسیر درست را انتخاب کن تا به خط پایان برسی.",
    "Story Sprint": "دوی داستان", "Answer quick reading questions in a race.": "در یک مسابقه به سوالات خواندن سریع پاسخ بده.",
    "Reaction Blitz": "واکنش برق‌آسا", "Hit the green button when light turns on.": "وقتی چراغ سبز شد، دکمه سبز را بزن.",
    "Type answer": "پاسخ را بنویس", "Type the correct word": "کلمه درست را بنویس", "Type a color": "یک رنگ بنویس", "Type your answer": "پاسخت را بنویس",
    "Check": "بررسی", "Beat the ring challenge.": "چالش حلقه‌ها را شکست بده.", "Perfect run! Rings collected! 🏆": "دوی عالی! حلقه‌ها جمع شد! 🏆", "Not quite — try again!": "درست نبود — دوباره تلاش کن!",
    "Match all pairs.": "همه جفت‌ها را پیدا کن.", "Nice match! 🎉": "جفت عالی! 🎉", "No match — try again!": "جفت نبود — دوباره تلاش کن!", "You won! All pairs matched! 🏆": "بردی! همه جفت‌ها پیدا شد! 🏆",
    "Solve the challenge.": "چالش را حل کن.", "Correct! Combo streak! ✨": "درست! زنجیره کمبو! ✨", "Unscramble the letters.": "حروف را مرتب کن.", "You got it! ✅": "آفرین! ✅", "Not quite — try another word.": "درست نبود — کلمه دیگری امتحان کن.",
    "Choose the correct route.": "مسیر درست را انتخاب کن.", "Perfect route! 🏁": "مسیر عالی! 🏁", "Wrong route. Try again!": "مسیر اشتباه. دوباره تلاش کن!", "Guess the correct color.": "رنگ درست را حدس بزن.", "Correct! Great answer! 🌈": "درست! پاسخ عالی! 🌈", "Wrong answer. Try again!": "پاسخ اشتباه. دوباره تلاش کن!",
    "Choose the safest route.": "امن‌ترین مسیر را انتخاب کن.", "Correct path! 🧭": "مسیر درست! 🧭", "Oops! Try another route.": "اوه! مسیر دیگری امتحان کن.", "Choose the correct planet.": "سیاره درست را انتخاب کن.", "Correct! Nice one! 🚀": "درست! عالی بود! 🚀", "Choose the best answer.": "بهترین پاسخ را انتخاب کن.", "Correct! Great reading! 📚": "درست! خواندن عالی! 📚",
    "Wait for green...": "منتظر سبز باش...", "Click now!": "حالا کلیک کن!", "Too soon! Wait for green.": "زود بود! منتظر سبز باش.",
    "No games found in this category.": "بازی‌ای در این دسته پیدا نشد.", "Open Archery game details": "نمایش جزئیات تیراندازی با کمان"
  };
  const gameTranslations = [
    ["دوی سونیک", "از حلقه‌ها عبور کن و حلقه‌های درخشان را جمع کن.", "۷+ سال"],
    ["ادغام حافظه", "کارت‌های نئون را جفت کن و رکورد خودت را بشکن.", "۸+ سال"],
    ["انفجار ریاضی", "ریاضی سریع حل کن و کمبو را زنده نگه دار.", "۶+ سال"],
    ["موج کلمات", "حروف را مرتب کن و یک کلمه بساز.", "۷+ سال"],
    ["مسابقه آرکید", "مسیر درست را انتخاب کن و برنده شو.", "۷+ سال"],
    ["انفجار رنگ", "از روی هر سرنخ، رنگ درست را حدس بزن.", "۵+ سال"],
    ["مأموریت هزارتو", "مسیر درست را دنبال کن و از هزارتو خارج شو.", "۸+ سال"],
    ["پرواز آسمان", "مسیر درست را انتخاب کن تا به خط پایان برسی.", "۷+ سال"],
    ["دوی داستان", "در یک مسابقه به سوالات خواندن سریع پاسخ بده.", "۶+ سال"],
    ["واکنش برق‌آسا", "وقتی چراغ سبز شد، دکمه سبز را بزن.", "۸+ سال"]
  ];

  function translateDom(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const original = node.nodeValue.trim();
      if (translations[original]) node.nodeValue = node.nodeValue.replace(original, translations[original]);
      else {
        const reaction = original.match(/^Your reaction time: (\d+)ms$/);
        if (reaction) node.nodeValue = node.nodeValue.replace(original, `زمان واکنش تو: ${reaction[1]} میلی‌ثانیه`);
      }
    });
    root.querySelectorAll?.("input[placeholder]").forEach(input => {
      if (translations[input.placeholder]) input.placeholder = translations[input.placeholder];
    });
    root.querySelectorAll?.(".filter-btn").forEach((button, index) => {
      const key = window.arcadeFilters?.[index] || ["All", "Action", "Puzzle", "Racing", "Sports"][index];
      if (key && CATEGORY_LABELS[key]) button.textContent = CATEGORY_LABELS[key];
    });
  }

  function initialize() {
    if (typeof games !== "undefined") {
      games.forEach((game, index) => {
        if (game.id === "archery") {
          game.name = "تیراندازی با کمان";
          game.description = "نشانه بگیر، کمان را بکش و شلیک کن. با ۵ کمان مختلف به هدف بزن.";
          game.age = "۷+ سال";
        } else if (gameTranslations[index]) {
          [game.name, game.description, game.age] = gameTranslations[index];
        }
      });
    }

    if (typeof renderFilters === "function") {
      const originalRenderFilters = renderFilters;
      renderFilters = function () {
        originalRenderFilters();
        document.querySelectorAll(".filter-btn").forEach((button, index) => {
          button.dataset.category = ["All", "Action", "Puzzle", "Racing", "Sports"][index];
          button.textContent = CATEGORY_LABELS[button.dataset.category];
        });
      };
    }

    if (typeof renderGames === "function") renderGames();
    if (typeof renderGamePanel === "function" && typeof games !== "undefined" && games[0]) renderGamePanel(games[0]);
    translateDom();
    const observer = new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) translateDom(node); });
      if (record.type === "characterData") translateDom(record.target.parentElement || document.body);
    }));
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
