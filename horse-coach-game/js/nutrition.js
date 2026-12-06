function renderNutritionOptions() {
  return Object.values(NUTRITION_OPTIONS).map((nutrition) => {
    const active = game.nutrition === nutrition.id ? " active" : "";
    return `<button type="button" class="option-btn nutrition-option${active}" data-nutrition="${nutrition.id}">${nutrition.name}</button>`;
  }).join("");
}

function bindNutritionButtons() {
  document.querySelectorAll(".nutrition-option").forEach((button) => {
    button.addEventListener("click", () => {
      game.setNutrition(button.dataset.nutrition);
      document.querySelectorAll(".nutrition-option").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
}
