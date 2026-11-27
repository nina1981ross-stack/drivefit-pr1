const COMPARE_KEY = "drivefit_compare";
const COMPARE_LIMIT = 3;

function getCompare() {
  try {
    const list = JSON.parse(localStorage.getItem(COMPARE_KEY)) || [];
    return list.map(Number).filter((id) => PRODUCTS.some((p) => p.id === id)).slice(0, COMPARE_LIMIT);
  } catch {
    return [];
  }
}

function saveCompare(ids) {
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids.slice(0, COMPARE_LIMIT)));
  updateCompareBadge();
  document.dispatchEvent(new CustomEvent("drivefit:compare"));
}

function updateCompareBadge() {
  const total = getCompare().length;
  document.querySelectorAll(".compare-count").forEach((badge) => {
    badge.textContent = total;
    badge.hidden = total === 0;
  });
}

document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-compare-id]");
  if (add) {
    const id = Number(add.dataset.compareId);
    const ids = getCompare();
    const note = document.getElementById("compare-note");
    if (ids.includes(id)) {
      saveCompare(ids.filter((item) => item !== id));
    } else if (ids.length >= COMPARE_LIMIT) {
      if (note) note.textContent = t("card.compareFull");
    } else {
      if (note) note.textContent = "";
      saveCompare(ids.concat(id));
    }
    return;
  }
  const remove = event.target.closest("[data-compare-remove]");
  if (remove) {
    const id = Number(remove.dataset.compareRemove);
    saveCompare(getCompare().filter((item) => item !== id));
  }
});

document.addEventListener("DOMContentLoaded", updateCompareBadge);
document.addEventListener("drivefit:lang", updateCompareBadge);
