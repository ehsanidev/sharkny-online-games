class Game {
  constructor() { this.reset(); }

  reset() {
    this.phase = "setup";
    this.week = 1;
    this.horse = null;
    this.schedule = createDefaultSchedule();
    this.nutrition = "balanced";
    this.previousTraining = null;
    this.overtrainingDays = [];
    this.weekSummaries = [];
    this.raceResults = null;
  }

  start({ name, color }) {
    if (this.phase !== "setup") throw new Error("The game can only start from setup.");
    this.horse = new Horse(name.trim() || "اسب من", color);
    this.beginWeek();
    return this.getState();
  }

  beginWeek() {
    this.schedule = createDefaultSchedule();
    this.nutrition = "balanced";
    this.previousTraining = null;
    this.overtrainingDays = [];
    this.phase = "week";
  }

  setTraining(dayIndex, trainingType) {
    this.ensurePhase("week");
    if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= 7) throw new RangeError("Day index must be between 0 and 6.");
    if (!TRAINING_TYPES[trainingType]) throw new Error(`Unknown training type: ${trainingType}`);
    this.schedule[dayIndex] = trainingType;
    return this.getState();
  }

  setNutrition(nutritionType) {
    this.ensurePhase("week");
    if (!NUTRITION_OPTIONS[nutritionType]) throw new Error(`Unknown nutrition type: ${nutritionType}`);
    this.nutrition = nutritionType;
    return this.getState();
  }

  confirmWeek() {
    this.ensurePhase("week");
    const before = this.horse.snapshot();
    const overtrainingDays = [];

    this.schedule.forEach((trainingType, dayIndex) => {
      if (trainingType === "interval" && this.previousTraining === "interval") {
        this.horse.applyTraining(trainingType);
        this.horse.recovery = Math.max(0, this.horse.recovery - 10);
        overtrainingDays.push(dayIndex);
      } else {
        this.horse.applyTraining(trainingType);
      }
      this.previousTraining = trainingType;
    });

    this.horse.applyNutrition(this.nutrition);
    this.overtrainingDays = overtrainingDays;
    const summary = { week: this.week, before, after: this.horse.snapshot(), nutrition: this.nutrition, overtrainingDays: [...overtrainingDays] };
    this.weekSummaries.push(summary);
    this.phase = "summary";
    return summary;
  }

  continueAfterSummary() {
    this.ensurePhase("summary");
    if (this.week < 4) { this.week += 1; this.beginWeek(); return this.getState(); }
    this.phase = "race";
    return this.getState();
  }

  runRace() {
    this.ensurePhase("race");
    const playerVariance = randomInt(-10, 10);
    const playerScore = this.horse.getPerformanceScore(playerVariance);
    const opponents = generateAIHorses(5).map((opponent) => {
      const opponentHorse = new Horse(opponent.name, "brown", opponent);
      const score = opponentHorse.getPerformanceScore(opponent.variance);
      return { ...opponent, score, result: opponentHorse.getResultLabel(score) };
    });

    const player = { id: "player", name: this.horse.name, ...this.horse.getRaceStats(), variance: playerVariance, score: playerScore, result: this.horse.getResultLabel(playerScore) };
    const standings = [player, ...opponents].sort((a, b) => b.score - a.score).map((horse, index) => ({ ...horse, place: index + 1 }));

    this.raceResults = { player, opponents, standings, playerPlace: standings.find((horse) => horse.id === "player").place, analysis: this.getRaceAnalysis(player) };
    this.phase = "result";
    return this.raceResults;
  }

  getRaceAnalysis(player) {
    const stats = this.horse.getRaceStats();
    const strongest = [["آمادگی هوازی", stats.aerobicFitness], ["سرعت", stats.speed], ["ریکاوری", stats.recovery]].sort((a, b) => b[1] - a[1])[0][0];
    if (stats.weight < 30 || stats.weight > 70) return "وزن اسب خارج از محدوده مناسب بود و از امتیاز نهایی آن کم شد.";
    if (player.result === "برد") return `مدیریت خوبی داشتید؛ نقطه قوت اصلی اسب شما ${strongest} بود.`;
    if (player.result === "دوم/سوم") return `عملکرد اسب مناسب بود؛ ${strongest} نقطه قوت اصلی آن بود.`;
    return `برای مسابقه بعدی روی ${strongest} و روزهای استراحت بیشتر تمرکز کنید.`;
  }

  getState() { return { phase: this.phase, week: this.week, horse: this.horse?.snapshot() ?? null, schedule: [...this.schedule], nutrition: this.nutrition, overtrainingDays: [...this.overtrainingDays], raceResults: this.raceResults }; }
  ensurePhase(expectedPhase) { if (this.phase !== expectedPhase) throw new Error(`Action requires phase "${expectedPhase}", current phase is "${this.phase}".`); }
}
