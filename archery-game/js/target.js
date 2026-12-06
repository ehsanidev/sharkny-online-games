const TARGETS = {
  scarecrow: {
    name: "مترسک",
    draw(ctx, x, y) {
      // چوب
      ctx.fillStyle = "#8b5a2b";
      ctx.fillRect(x - 5, y - 100, 10, 200);
      // دست‌ها
      ctx.fillRect(x - 70, y - 60, 140, 8);
      // سر
      ctx.fillStyle = "#f1c40f";
      ctx.beginPath();
      ctx.arc(x, y - 120, 25, 0, Math.PI * 2);
      ctx.fill();
      // بدن
      ctx.fillStyle = "#e67e22";
      ctx.fillRect(x - 35, y - 90, 70, 90);
      // کلاه
      ctx.fillStyle = "#8e44ad";
      ctx.beginPath();
      ctx.moveTo(x - 40, y - 140);
      ctx.lineTo(x + 40, y - 140);
      ctx.lineTo(x, y - 175);
      ctx.fill();
    },
    hitTest(x, y, tx, ty) {
      // ناحیه امتیاز: بدن + سر
      return (x > tx - 40 && x < tx + 40 && y > ty - 180 && y < ty + 10);
    },
    score(x, y, tx, ty) {
      const dist = Math.hypot(x - tx, y - (ty - 120));
      return dist < 25 ? 10 : 5; // سر = ۱۰، بدن = ۵
    }
  },

  round: {
    name: "صفحه گرد راه‌راه",
    draw(ctx, x, y) {
      const r = 90;
      const rings = [
        { r: r,       color: "#e74c3c" },
        { r: r * 0.8, color: "#ecf0f1" },
        { r: r * 0.6, color: "#e74c3c" },
        { r: r * 0.4, color: "#ecf0f1" },
        { r: r * 0.2, color: "#f1c40f" }
      ];
      rings.forEach(ring => {
        ctx.fillStyle = ring.color;
        ctx.beginPath();
        ctx.arc(x, y, ring.r, 0, Math.PI * 2);
        ctx.fill();
      });
    },
    hitTest(x, y, tx, ty) {
      return Math.hypot(x - tx, y - ty) < 90;
    },
    score(x, y, tx, ty) {
      const d = Math.hypot(x - tx, y - ty);
      if (d < 18) return 10;
      if (d < 36) return 8;
      if (d < 54) return 6;
      if (d < 72) return 4;
      return 2;
    }
  }
};
