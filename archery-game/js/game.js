class Game {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.config = config; // { mode, p1Char, p2Char, bow, target, enableRoundTimer }

    this.players = [];
    this.arrows = [];
    this.currentTurn = 0;
    this.turnId = 0;
    this.targetKey = config.target;
    this.target = TARGETS[config.target];
    this.targetX = 0;
    this.targetY = 0;
    this.windForce = this.randomWind();
    this.turnDuration = 20;
    this.roundDuration = 90;
    this.turnTimeLeft = this.turnDuration;
    this.roundTimeLeft = this.roundDuration;
    this.roundTimerEnabled = Boolean(config.enableRoundTimer);
    const now = performance.now();
    this.turnDeadline = now + this.turnDuration * 1000;
    this.roundDeadline = this.roundTimerEnabled ? now + this.roundDuration * 1000 : null;
    this.gameOver = false;

    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.setupInput();
    this.setupPlayers();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  randomWind() {
    return Math.random() * 2 - 1;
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
      if (this.gameOver || !p || p.arrowsLeft <= 0 || p.charging) return;
      p.charging = true;
      p.chargeStart = performance.now();
      this.updateAim(getPos(e));
    };

    const onMove = (e) => {
      const p = this.currentPlayer();
      if (!p || !p.charging) return;
      this.updateAim(getPos(e));
    };

    const onUp = () => {
      const p = this.currentPlayer();
      if (this.gameOver || !p || !p.charging) return;
      p.charging = false;
      this.shoot(p);
    };

    this.canvas.addEventListener("mousedown", onDown);
    this.canvas.addEventListener("mousemove", onMove);
    this.canvas.addEventListener("mouseup", onUp);
    this.canvas.addEventListener("mouseleave", onUp);
    this.canvas.addEventListener("touchstart", (e) => { e.preventDefault(); onDown(e); }, { passive: false });
    this.canvas.addEventListener("touchmove", (e) => { e.preventDefault(); onMove(e); }, { passive: false });
    this.canvas.addEventListener("touchend", onUp);
    this.canvas.addEventListener("touchcancel", onUp);
  }

  updateAim(pos) {
    const p = this.currentPlayer();
    if (!p) return;
    const dx = pos.x - (p.baseX + 20);
    const dy = pos.y - (p.baseY - 50);
    p.angle = Math.atan2(dy, dx);
    const held = (performance.now() - p.chargeStart) / 1200;
    p.power = Math.min(1, Math.max(0.2, held));
  }

  shoot(p) {
    if (this.gameOver || p.arrowsLeft <= 0) return;
    p.arrowsLeft--;

    const speed = 14 * p.bow.speed;
    const power = p.bow.power * (0.5 + p.power * 0.9);
    const arrow = new Arrow(
      p.baseX + 20,
      p.baseY - 50,
      p.angle,
      speed,
      power,
      this.windForce
    );
    arrow.shooter = p;
    arrow.turnId = this.turnId;
    this.arrows.push(arrow);
  }

  currentPlayer() {
    return this.players[this.currentTurn];
  }

  updateTimers(now) {
    this.turnTimeLeft = Math.max(0, (this.turnDeadline - now) / 1000);

    if (this.roundTimerEnabled) {
      this.roundTimeLeft = Math.max(0, (this.roundDeadline - now) / 1000);
      if (this.roundTimeLeft <= 0) {
        this.endGame(true);
        return false;
      }
    }

    if (this.turnTimeLeft <= 0) {
      this.handleTurnTimeout(now);
    }
    return !this.gameOver;
  }

  handleTurnTimeout(now) {
    const player = this.currentPlayer();
    if (player) {
      player.charging = false;
      if (player.arrowsLeft > 0) player.arrowsLeft--;
    }
    this.nextTurn(now);
  }

  nextTurn(now = performance.now()) {
    if (this.players.every(player => player.arrowsLeft <= 0)) {
      this.endGame();
      return;
    }

    if (this.players.length > 1) {
      this.currentTurn = (this.currentTurn + 1) % this.players.length;
      let guard = 0;
      while (this.currentPlayer().arrowsLeft <= 0 && guard++ < this.players.length) {
        this.currentTurn = (this.currentTurn + 1) % this.players.length;
      }
    } else if (this.currentPlayer().arrowsLeft <= 0) {
      this.endGame();
      return;
    }

    this.turnId++;
    this.turnDeadline = now + this.turnDuration * 1000;
    this.turnTimeLeft = this.turnDuration;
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

  endGame(roundExpired = false) {
    if (this.gameOver) return;
    this.gameOver = true;
    this.turnDeadline = null;
    this.roundDeadline = null;
    this.players.forEach(player => { player.charging = false; });

    const scores = this.players.map(player => `بازیکن ${player.index + 1}: ${player.score}`);
    let message = `پایان بازی!\n${scores.join("\n")}`;
    if (roundExpired) {
      const highScore = Math.max(...this.players.map(player => player.score));
      const winners = this.players.filter(player => player.score === highScore);
      const winnerText = winners.length > 1
        ? "مساوی!"
        : `برنده: بازیکن ${winners[0].index + 1}`;
      message += `\n${winnerText}`;
    }

    setTimeout(() => {
      alert(message);
      location.reload();
    }, 300);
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

  drawWindIndicator() {
    const ctx = this.ctx;
    const centerX = this.canvas.width - 90;
    const centerY = 42;
    const direction = Math.sign(this.windForce) || 1;
    const arrowLength = 18 + Math.abs(this.windForce) * 24;

    ctx.save();
    ctx.fillStyle = "rgba(15, 26, 36, 0.72)";
    ctx.fillRect(this.canvas.width - 175, 12, 160, 60);
    ctx.fillStyle = "#fff";
    ctx.font = "14px Tahoma, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`باد: ${Math.abs(this.windForce).toFixed(2)}`, centerX, 31);

    ctx.strokeStyle = "#f1c40f";
    ctx.fillStyle = "#f1c40f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX - direction * arrowLength / 2, centerY + 12);
    ctx.lineTo(centerX + direction * arrowLength / 2, centerY + 12);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + direction * arrowLength / 2, centerY + 12);
    ctx.lineTo(centerX + direction * (arrowLength / 2 - 8), centerY + 6);
    ctx.lineTo(centerX + direction * (arrowLength / 2 - 8), centerY + 18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawHUD() {
    const player = this.currentPlayer();
    const turnTimer = document.getElementById("turn-timer");
    const turnBar = document.getElementById("turn-bar");
    const turnProgress = Math.max(0, Math.min(1, this.turnTimeLeft / this.turnDuration));

    if (player) {
      document.getElementById("turn-label").textContent =
        `نوبت: بازیکن ${player.index + 1} (${player.char === "boy" ? "پسر" : "دختر"}) — تیر باقی‌مانده: ${player.arrowsLeft}`;
    }
    document.getElementById("score-label").textContent =
      `امتیاز: ${this.players.map(p => p.score).join(" - ")}`;
    turnTimer.textContent = Math.ceil(this.turnTimeLeft).toLocaleString("fa-IR");
    turnBar.style.width = `${turnProgress * 100}%`;
    turnBar.classList.toggle("urgent", this.turnTimeLeft < 5);
    turnBar.parentElement.setAttribute("aria-valuenow", String(Math.ceil(this.turnTimeLeft)));

    const roundWidget = document.getElementById("round-timer-widget");
    roundWidget.hidden = !this.roundTimerEnabled;
    if (this.roundTimerEnabled) {
      document.getElementById("round-timer").textContent =
        Math.ceil(this.roundTimeLeft).toLocaleString("fa-IR");
    }
  }

  loop(now = performance.now()) {
    if (this.gameOver) return;
    if (!this.updateTimers(now)) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawBackground();
    this.drawWindIndicator();
    this.target.draw(this.ctx, this.targetX, this.targetY);
    this.players.forEach(player => player.draw(this.ctx));

    const completedTurnIds = new Set();
    this.arrows.forEach(arrow => {
      arrow.update();
      if (arrow.alive) this.checkHit(arrow);
      if (arrow.alive) arrow.draw(this.ctx);
      else completedTurnIds.add(arrow.turnId);
    });
    this.arrows = this.arrows.filter(arrow => arrow.alive);

    // Only advance after the active turn's arrow(s) finish. Timed-out shots
    // can remain in flight without affecting the newly active player's timer.
    if (completedTurnIds.has(this.turnId) && !this.arrows.some(arrow => arrow.turnId === this.turnId)) {
      this.windForce = this.randomWind();
      this.nextTurn(now);
    }

    this.drawHUD();
    requestAnimationFrame(this.loop);
  }
}
