class Player {
  constructor(index, char, bowKey, isHuman = true) {
    this.index = index;          // 0 یا 1
    this.char = char;            // 'boy' | 'girl'
    this.bowKey = bowKey;
    this.bow = BOWS[bowKey];
    this.isHuman = isHuman;
    this.score = 0;
    this.arrowsLeft = 5;
    this.angle = -Math.PI / 4;   // زاویه شلیک
    this.power = 0.8;            // قدرت کشیدن (0..1)
    this.charging = false;
    this.chargeStart = 0;

    // موقعیت پایه بازیکن
    this.baseX = 0;
    this.baseY = 0;
  }

  draw(ctx) {
    const { baseX: x, baseY: y, char } = this;
    // بدن
    ctx.fillStyle = char === "boy" ? "#3498db" : "#e91e63";
    ctx.beginPath();
    ctx.arc(x, y - 60, 18, 0, Math.PI * 2);
    ctx.fill();
    // بدن
    ctx.fillRect(x - 12, y - 40, 24, 40);
    // پاها
    ctx.fillRect(x - 10, y, 8, 25);
    ctx.fillRect(x + 2, y, 8, 25);
    // کمان
    ctx.strokeStyle = this.bow.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + 20, y - 50, 22, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.lineWidth = 1;

    // نشانگر زاویه و قدرت
    ctx.strokeStyle = "rgba(255,0,0,0.6)";
    ctx.beginPath();
    ctx.moveTo(x + 20, y - 50);
    ctx.lineTo(
      x + 20 + Math.cos(this.angle) * 80,
      y - 50 + Math.sin(this.angle) * 80
    );
    ctx.stroke();
  }
}
