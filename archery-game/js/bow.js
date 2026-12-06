const BOWS = {
  longbow:  { name: "کمان بلند",   power: 1.0, speed: 1.0,  color: "#8b5a2b" },
  recurve:  { name: "کمان ریکرو",      power: 1.1, speed: 1.1,  color: "#c0392b" },
  compound: { name: "کمان کامپوند",    power: 1.3, speed: 0.9,  color: "#2c3e50" },
  crossbow: { name: "کمان چلیپا",    power: 1.5, speed: 1.4,  color: "#555" },
  shortbow: { name: "کمان کوتاه", power: 0.8, speed: 1.2,  color: "#a0522d" }
};

class Arrow {
  constructor(x, y, angle, speed, power, windForce = 0) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed * power;
    this.vy = Math.sin(angle) * speed * power;
    this.gravity = 0.35;
    this.windForce = windForce;
    this.alive = true;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 10) this.trail.shift();
    this.vx += this.windForce * 0.012;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    if (this.y > 9999 || this.x < -100 || this.x > 9999) this.alive = false;
  }

  draw(ctx) {
    ctx.strokeStyle = "rgba(0,0,0,0.2)";
    ctx.beginPath();
    this.trail.forEach((p, i) => { i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); });
    ctx.stroke();
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(Math.atan2(this.vy, this.vx));
    ctx.fillStyle = "#5d4037";
    ctx.fillRect(-20, -2, 20, 4);
    ctx.fillStyle = "#333";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-8, -5);
    ctx.lineTo(-8, 5);
    ctx.fill();
    ctx.restore();
  }
}
