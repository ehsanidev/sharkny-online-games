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

    const bowX = x + 20;
    const bowY = y - 50;
    const directionX = Math.cos(this.angle);
    const directionY = Math.sin(this.angle);

    // کمان
    ctx.strokeStyle = this.bow.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(bowX, bowY, 22, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.lineWidth = 1;

    if (this.charging) {
      // قدرت را در طول شارژ به‌صورت پیوسته به‌روز می‌کنیم.
      const held = (performance.now() - this.chargeStart) / 1200;
      this.power = Math.min(1, Math.max(0.2, held));
      const pullback = 8 + this.power * 24;
      const nockX = bowX - directionX * pullback;
      const nockY = bowY - directionY * pullback;
      const tipX = nockX + directionX * 42;
      const tipY = nockY + directionY * 42;

      // زه کمان از دو سر آن تا محل کشش
      ctx.strokeStyle = "#f5f5f5";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bowX, bowY - 22);
      ctx.lineTo(nockX, nockY);
      ctx.lineTo(bowX, bowY + 22);
      ctx.stroke();

      // تیر همراه با نوک و پرها
      ctx.strokeStyle = "#5d4037";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(nockX, nockY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      ctx.fillStyle = "#333";
      ctx.beginPath();
      ctx.moveTo(tipX + directionX * 7, tipY + directionY * 7);
      ctx.lineTo(tipX - directionX * 3 - directionY * 4, tipY - directionY * 3 + directionX * 4);
      ctx.lineTo(tipX - directionX * 3 + directionY * 4, tipY - directionY * 3 - directionX * 4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#f1c40f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nockX, nockY);
      ctx.lineTo(nockX - directionX * 8 + directionY * 5, nockY - directionY * 8 - directionX * 5);
      ctx.moveTo(nockX, nockY);
      ctx.lineTo(nockX - directionX * 8 - directionY * 5, nockY - directionY * 8 + directionX * 5);
      ctx.stroke();
    } else {
      // نشانگر زاویه هنگام آماده‌سازی شلیک
      ctx.strokeStyle = "rgba(255,0,0,0.6)";
      ctx.beginPath();
      ctx.moveTo(bowX, bowY);
      ctx.lineTo(bowX + directionX * 80, bowY + directionY * 80);
      ctx.stroke();
    }
  }
}
