const TRIP_GOAL = 15800;

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

const openBudgetModalButton = document.getElementById("openBudgetModal");
const closeBudgetModalButton = document.getElementById("closeBudgetModal");
const cancelBudgetButton = document.getElementById("cancelBudget");
const saveBudgetButton = document.getElementById("saveBudget");

const budgetModal = document.getElementById("budgetModal");
const monthlyBudgetInput = document.getElementById("monthlyBudget");

const monthlyBudgetLabel = document.getElementById("monthlyBudgetLabel");
const tripGoalLabel = document.getElementById("tripGoalLabel");
const monthsBadge = document.getElementById("monthsBadge");

function formatBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  }).format(value);
}

function updateTripData(monthlyBudget) {
  const safeBudget = monthlyBudget > 0 ? monthlyBudget : 1;
  const monthsNeeded = Math.ceil(TRIP_GOAL / safeBudget);

  monthlyBudgetLabel.textContent = formatBRL(monthlyBudget);
  tripGoalLabel.textContent = formatBRL(TRIP_GOAL);
  monthsBadge.textContent = `Faltam ${monthsNeeded} meses`;
}

function getSavedBudget() {
  const savedValue = localStorage.getItem("mooveMonthlyBudget");
  if (!savedValue) return 350;

  const parsedValue = Number(savedValue);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : 350;
}

function openBudgetModal() {
  budgetModal.classList.add("active");
  monthlyBudgetInput.focus();
}

function closeBudgetModal() {
  budgetModal.classList.remove("active");
}

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  const isExpanded = mobileMenu.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(isExpanded));
});

openBudgetModalButton.addEventListener("click", openBudgetModal);
closeBudgetModalButton.addEventListener("click", closeBudgetModal);
cancelBudgetButton.addEventListener("click", closeBudgetModal);

budgetModal.addEventListener("click", (event) => {
  if (event.target === budgetModal) {
    closeBudgetModal();
  }
});

saveBudgetButton.addEventListener("click", () => {
  const budgetValue = Number(monthlyBudgetInput.value);

  if (!Number.isFinite(budgetValue) || budgetValue <= 0) {
    alert("Digite um valor válido para o orçamento mensal.");
    return;
  }

  localStorage.setItem("mooveMonthlyBudget", String(budgetValue));
  updateTripData(budgetValue);
  closeBudgetModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeBudgetModal();
  }
});

window.addEventListener("load", () => {
  const initialBudget = getSavedBudget();
  monthlyBudgetInput.value = initialBudget;
  updateTripData(initialBudget);
});
