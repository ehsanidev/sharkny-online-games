function renderTrainingButtons(dayIndex) {
  return Object.values(TRAINING_TYPES).map((training) => {
    const active = game.schedule[dayIndex] === training.id ? " active" : "";
    return `<button type="button" class="training-btn${active}" data-day="${dayIndex}" data-training="${training.id}">${training.name}</button>`;
  }).join("");
}

function bindTrainingButtons() {
  document.querySelectorAll(".training-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const dayIndex = Number(button.dataset.day);
      game.setTraining(dayIndex, button.dataset.training);

      document.querySelectorAll(`.training-btn[data-day="${dayIndex}"]`).forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const consecutiveIntervals = isConsecutiveInterval(game.schedule, dayIndex);
      const warning = document.getElementById("overtraining-warning");
      if (warning) {
        warning.hidden = !consecutiveIntervals;
        warning.textContent = consecutiveIntervals ? "⚠️ هشدار: دو روز پیاپی اینترال شدید باعث آسیب است. جریمه‌ی اضافی ۱۰ ریکاوری اعمال می‌شود." : "";
      }
    });
  });
}

function isConsecutiveInterval(schedule, dayIndex) {
  if (schedule[dayIndex] !== "interval") return false;
  return (dayIndex > 0 && schedule[dayIndex - 1] === "interval") ||
    (dayIndex < schedule.length - 1 && schedule[dayIndex + 1] === "interval");
}
