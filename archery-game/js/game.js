class Game {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.config = config;
    this.players = [];
    this.arrows = [];
    this.currentTurn = 0;
    this.targetKey = config.target;
    this.target = TARGETS[config.target];
    this.targetX = 0;
    this.targetY = 0;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.setupInput();
    this.setupPlayers();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight - 60;
    this.targetX = this.canvas.width * 0.8;
    this.targetY = this.canvas.height * 0.6;
  }

  setupPlayers() {
    const y = this.canvas.height - 60;
    this.players.push(new Player(0, this.config.p1Char, this.config.bow));
    this.players[0].baseX = this.canvas.width * 0.12;
    this.players[0].baseY = y;

    if (this.config.mode === 2) {
      this.players.push(new Player(1, this.config.p2Char, this.config.bow));
      this.players[1].baseX = this.canvas.width * 0.25;
      this.players[1].baseY = y;
    }
  }

  setupInput() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    };

    const onDown = (e) => {
      const p = this.currentPlayer();
      if (!p || p.arrowsLeft <= 0 || this.gameOver) return;
      p.charging = true;
      p.chargeStart = performance.now();
      this.updateAim(getPos(e));
    };

    const onMove = (e) => {
      const p = this.currentPlayer();
      if (!p || !p.charging || this.gameOver) return;
      this.updateAim(getPos(e));
    };

    const onUp = () => {
      const p = this.currentPlayer();
      if (!p || !p.charging || this.gameOver) return;
      p.charging = false;
      this.shoot(p);
    };

    this.canvas.addEventListener("mousedown", onDown);
    this.canvas.addEventListener("mousemove", onMove);
    this.canvas.addEventListener("mouseup", onUp);
    this.canvas.addEventListener("touchstart", (e) => { e.preventEventDefault(); onDown(e); }, { passive: false });
    this.canvas.addEventListener("touchmove", (e) => { e.preventEventDefault(); onMove(e); }, { passive: false });
    this.canvas.addEventListener("touchend", onUp);
  }

  updateAim(pos) {
    const p = this.currentPlayer();
    const dx = pos.x - (p.baseX + 20);
    const dy = pos.y - (p.baseY - 50);
    p.angle = Math.atan2(dy, dx);
    const held = (performance.now() - p.chargeStart) / 1200;
    p.power = Math.min(1, Math.max(0.2, held));
  }

  shoot(p) {
    if (p.arrowsLeft <= 0 || this.gameOver) return;
    p.arrowsLeft--;
    const speed = 14 * p.bow.speed;
    const power = p.bow.power * (0.5 + p.power * 0.9);
    const arrow = new Arrow(p.baseX + 20, p.baseY - 50, p.angle, speed, power);
    arrow.shooter = p;
    this.arrows.push(arrow);
    this.pendingShooter = p;
  }

  currentPlayer() { return this.players[this.currentTurn]; }

  nextTurn() {
    if (this.players.length === 1) {
      if (this.players[0].arrowsLeft <= 0) this.endGame();
      return;
    }

    this.currentTurn = (this.currentTurn + 1) % this.players.length;
    let guard = 0;
    while (this.currentPlayer().arrowsLeft <= 0 && guard++ < 10) {
      if (this.players.every(player => player.arrowsLeft <= 0)) {
        this.endGame();
        return;
      }
      this.currentTurn = (this.currentTurn + 1) % this.players.length;
    }
  }

  checkHit(arrow) {
    if (this.target.hitTest(arrow.x, arrow.y, this.targetX, this.targetY)) {
      const pts = this.target.score(arrow.x, arrow.y, this.targetX, this.targetY);
      if (arrow.shooter) arrow.shooter.score += pts;
      arrow.alive = false;
      return true;
    }
    return false;
  }

  endGame() {
    if (this.gameOver) return;
    this.gameOver = true;
    this.players.forEach(player => { player.charging = false; });

    const scores = this.players.map(player => `بازیکن ${player.index + 1}: ${player.score}`);
    const highScore = Math.max(...this.players.map(player => player.score));
    const winners = this.players.filter(player => player.score === highScore);

    document.getElementById("game-over-scores").textContent = scores.join(" | ");
    document.getElementById("game-over-winner").textContent =
      winners.length === 1 ? `برنده: بازیکن ${winners[0].index + 1}` : "نتیجه: مساوی";

    const gameOverScreen = document.getElementById("game-over-screen");
    gameOverScreen.classList.remove("hidden");
    document.getElementById("play-again-btn").focus();
  }

  drawBackground() {
    const g = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    g.addColorStop(0, "#87ceeb");
    g.addColorStop(1, "#e0f7ff");
    this.ctx.fillStyle = g;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = "#7cb342";
    this.ctx.fillRect(0, this.canvas.height - 60, this.canvas.width, 60);
  }

  drawHUD() {
    const p = this.currentPlayer();
    document.getElementById("turn-label").textContent =
      `نوبت: بازیکن ${p.index + 1} (${p.char === "boy" ? "پسر" : "دختر"}) — تیر باقی‌مانده: ${p.arrowsLeft}`;
    document.getElementById("score-label").textContent =
      `امتیاز: ${this.players.map(player => player.score).join(" - ")}`;
  }

  loop() {
    if (this.gameOver) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawBackground();
    this.target.draw(this.ctx, this.targetX, this.targetY);
    this.players.forEach(player => player.draw(this.ctx));

    this.arrows.forEach(arrow => {
      arrow.update();
      if (arrow.alive) this.checkHit(arrow);
      if (arrow.alive) arrow.draw(this.ctx);
    });

    const before = this.arrows.length;
    this.arrows = this.arrows.filter(arrow => arrow.alive);
    if (before > 0 && this.arrows.length === 0) {
      const p = this.pendingShooter;
      if (p) {
        this.pendingShooter = null;
        this.nextTurn();
      }
    }

    this.drawHUD();
    if (!this.gameOver) requestAnimationFrame(this.loop);
  }
}
