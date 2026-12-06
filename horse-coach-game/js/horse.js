class Horse {
  constructor(name, color = "brown", stats = {}) {
    this.name = name;
    this.color = color;
    this.aerobicFitness = stats.aerobicFitness ?? 50;
    this.speed = stats.speed ?? 50;
    this.recovery = stats.recovery ?? 50;
    this.weight = stats.weight ?? 50;
    this.temporarySpeed = 0;
  }

  applyTraining(trainingType) {
    const training = TRAINING_TYPES[trainingType];
    if (!training) throw new Error(`Unknown training type: ${trainingType}`);
    this.aerobicFitness = this.clamp(this.aerobicFitness + training.aerobicFitness);
    this.speed = this.clamp(this.speed + training.speed);
    this.recovery = this.clamp(this.recovery + training.recovery);
  }

  applyNutrition(nutritionType) {
    const nutrition = NUTRITION_OPTIONS[nutritionType];
    if (!nutrition) throw new Error(`Unknown nutrition type: ${nutritionType}`);
    this.weight = this.clamp(this.weight + nutrition.weight);
    this.recovery = this.clamp(this.recovery + nutrition.recovery);
    this.temporarySpeed = nutrition.temporarySpeed;
  }

  getRaceStats() { return { aerobicFitness: this.aerobicFitness, speed: this.speed + this.temporarySpeed, recovery: this.recovery, weight: this.weight }; }

  getPerformanceScore(variance = 0) {
    const score = this.aerobicFitness * 0.3 + (this.speed + this.temporarySpeed) * 0.3 + this.recovery * 0.2 + (100 - Math.abs(this.weight - 50)) * 0.2 + variance;
    return Math.max(0, Math.min(100, score - (this.weight < 30 || this.weight > 70 ? 20 : 0)));
  }

  getResultLabel(score) { if (score >= 75) return "برد"; if (score >= 60) return "دوم/سوم"; return "عملکرد ضعیف"; }

  snapshot() { return { name: this.name, color: this.color, aerobicFitness: this.aerobicFitness, speed: this.speed, recovery: this.recovery, weight: this.weight, temporarySpeed: this.temporarySpeed }; }

  clamp(value) { return Math.max(0, Math.min(100, value)); }
}
