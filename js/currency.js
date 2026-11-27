let usdRate = null;
let eurRate = null;
let showUsd = sessionStorage.getItem("drivefit_usd") === "1";

function money(amount, currency) {
  const locale = getLang() === "en" ? "en-US" : "ru-RU";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(amount);
}

function formatPrice(rub) {
  const value = Number(rub) || 0;
  if (showUsd && usdRate) return money(value / usdRate, "USD");
  return money(value, "RUB");
}

function paintRates(box) {
  if (!box) return;
  if (!usdRate) {
    box.innerHTML = `<p class="rates__error">${t("rates.error")}</p>`;
    return;
  }
  const date = box.dataset.rateDate || "";
  const line = t("rates.line")
    .replace("{date}", date)
    .replace("{usd}", usdRate.toFixed(2))
    .replace("{eur}", (eurRate || 0).toFixed(2));
  box.innerHTML = `
    <p><strong>${line}</strong></p>
    <label class="usd-toggle"><input type="checkbox" id="show-usd" ${showUsd ? "checked" : ""}> <span>${t("rates.usd")}</span></label>`;
  const input = document.getElementById("show-usd");
  input.addEventListener("change", () => {
    showUsd = input.checked;
    sessionStorage.setItem("drivefit_usd", showUsd ? "1" : "0");
    document.dispatchEvent(new CustomEvent("drivefit:prices"));
  });
}

async function loadCurrencyRates() {
  const box = document.getElementById("rates");
  if (!box) return;
  box.innerHTML = `<p class="rates__loading">${t("rates.loading")}</p>`;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch("https://www.cbr-xml-daily.ru/daily_json.js", { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    usdRate = Number(data.Valute.USD.Value);
    eurRate = Number(data.Valute.EUR.Value);
    box.dataset.rateDate = new Date(data.Date).toLocaleDateString(getLang() === "en" ? "en-GB" : "ru-RU");
    paintRates(box);
    document.dispatchEvent(new CustomEvent("drivefit:prices"));
  } catch (err) {
    usdRate = null;
    box.innerHTML = `<p class="rates__error">${t("rates.error")}</p>`;
    console.warn("Currency API error:", err.message);
  }
}

document.addEventListener("drivefit:lang", () => {
  const box = document.getElementById("rates");
  if (box && usdRate) paintRates(box);
});

document.addEventListener("DOMContentLoaded", loadCurrencyRates);
