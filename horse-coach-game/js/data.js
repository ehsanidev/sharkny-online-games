const TRAINING_TYPES = {
  rest: { id: "rest", name: "استراحت", aerobicFitness: 0, speed: 0, recovery: 15 },
  walk: { id: "walk", name: "پیاده‌روی", aerobicFitness: 2, speed: 0, recovery: 5 },
  aerobic: { id: "aerobic", name: "تمرین هوازی", aerobicFitness: 6, speed: 0, recovery: -5 },
  interval: { id: "interval", name: "اینتروال شدید", aerobicFitness: 2, speed: 8, recovery: -15 },
};

const NUTRITION_OPTIONS = {
  lightHay: { id: "lightHay", name: "علوفه سبک", weight: -3, recovery: 5, temporarySpeed: 0 },
  balanced: { id: "balanced", name: "متعادل", weight: 0, recovery: 0, temporarySpeed: 0 },
  highGrain: { id: "highGrain", name: "غلات زیاد", weight: 5, recovery: -10, temporarySpeed: 3 },
};

const HORSE_COLORS = {
  brown: { id: "brown", name: "قهوه‌ای", emoji: "🐎" },
  white: { id: "white", name: "سفید", emoji: "🐴" },
  black: { id: "black", name: "مشکی", emoji: "🐎" },
};

const WEEK_DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function generateAIHorse(index) {
  return { id: `ai-${index + 1}`, name: `اسب رقیب ${index + 1}`, aerobicFitness: randomInt(40, 70), speed: randomInt(40, 70), recovery: randomInt(40, 70), weight: randomInt(40, 70), variance: randomInt(-10, 10) };
}

function generateAIHorses(count = 5) {
  return Array.from({ length: count }, (_, index) => generateAIHorse(index));
}

function createDefaultSchedule() {
  return ["walk", "walk", "walk", "walk", "walk", "rest", "rest"];
}
