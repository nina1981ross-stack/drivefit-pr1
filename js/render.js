const PER_PAGE = 6;
let visibleCount = PER_PAGE;
let currentList = [];
let sortMode = "default";
let activeFilter = { brand: "", model: "", category: "", maxPrice: Infinity, query: "" };

function categoryLabel(key) {
  return t(`cat.${key}`);
}

function modelLabel(product) {
  if (product.model === "—") return product.brand === "Universal" ? t("brand.universal") : product.brand;
  return `${product.brand} ${product.model}`;
}

function productCard(product) {
  const cart = getCart();
  const compared = getCompare().includes(product.id);
  const inCart = cart[product.id]
    ? `<button class="btn btn-sm btn-ghost" type="button" data-cart-remove="${product.id}">${t("card.remove")}</button>`
    : "";
  return `
    <article class="product-card">
      <a class="product-card__media" href="${product.url}">
        <img src="${product.img}" alt="${fieldText(product.alt)}" width="560" height="360" loading="lazy">
      </a>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="tag">${modelLabel(product)}</span>
          <span class="tag tag-muted">${categoryLabel(product.category)}</span>
        </div>
        <h3><a href="${product.url}">${fieldText(product.title)}</a></h3>
        <p class="price" data-price="${product.price}">${formatPrice(product.price)}</p>
        <div class="product-card__actions">
          <button class="btn btn-secondary btn-sm" type="button" data-add-to-cart="${product.id}">${t("card.add")}</button>
          <button class="btn btn-ghost btn-sm" type="button" data-compare-id="${product.id}">${compared ? t("card.compared") : t("card.compare")}</button>
          ${inCart}
        </div>
      </div>
    </article>`;
}

function renderGrid(list, container, limit) {
  if (!container) return;
  const slice = typeof limit === "number" ? list.slice(0, limit) : list;
  container.innerHTML = slice.map(productCard).join("");
}

function sortedCopy(list) {
  const copy = list.slice();
  if (sortMode === "price-asc") copy.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") copy.sort((a, b) => b.price - a.price);
  if (sortMode === "title") copy.sort((a, b) => fieldText(a.title).localeCompare(fieldText(b.title), getLang()));
  return copy;
}

function matchesFilter(product) {
  const query = activeFilter.query.trim().toLowerCase();
  const text = `${fieldText(product.title)} ${product.brand} ${product.model} ${fieldText(product.alt)}`.toLowerCase();
  const brandOk = !activeFilter.brand || product.brand === activeFilter.brand || product.brand === "Universal";
  const modelOk = !activeFilter.model || activeFilter.model === "—" || product.model === activeFilter.model || product.model === "—";
  const categoryOk = !activeFilter.category || product.category === activeFilter.category;
  const priceOk = product.price <= activeFilter.maxPrice;
  const queryOk = !query || text.includes(query);
  return brandOk && modelOk && categoryOk && priceOk && queryOk;
}

function paintFeatured() {
  const featured = document.getElementById("featured-grid");
  if (!featured) return;
  const picks = PRODUCTS.filter((product) => product.featured).slice(0, 6);
  renderGrid(picks.length ? picks : PRODUCTS, featured, 6);
}

function paintCatalog() {
  const catalog = document.getElementById("catalog-grid");
  if (!catalog) return;
  currentList = sortedCopy(PRODUCTS.filter(matchesFilter));
  const count = document.getElementById("found-count");
  if (count) count.textContent = `${t("catalog.found")}: ${currentList.length}`;
  if (!currentList.length) {
    catalog.innerHTML = `<p class="empty">${t("catalog.empty")}</p>`;
  } else {
    renderGrid(currentList, catalog, visibleCount);
  }
  const sentinel = document.getElementById("catalog-sentinel");
  if (!sentinel) return;
  const done = visibleCount >= currentList.length;
  sentinel.hidden = currentList.length === 0;
  sentinel.textContent = done ? t("catalog.allShown") : t("catalog.scrollHint");
  if (!done) {
    requestAnimationFrame(() => {
      const rect = sentinel.getBoundingClientRect();
      if (rect.top < window.innerHeight + 280 && visibleCount < currentList.length) {
        visibleCount += PER_PAGE;
        paintCatalog();
      }
    });
  }
}

function paintProduct() {
  const root = document.querySelector("[data-product-slug]");
  if (!root) return;
  const product = PRODUCTS.find((item) => item.slug === root.dataset.productSlug);
  if (!product) return;
  const set = (field, value) => {
    root.querySelectorAll(`[data-field="${field}"]`).forEach((el) => {
      el.textContent = value;
    });
  };
  set("crumb", categoryLabel(product.category));
  set("title", fieldText(product.title));
  set("model", modelLabel(product));
  set("category", categoryLabel(product.category));
  set("price", formatPrice(product.price));
  set("description", fieldText(product.description));
  set("material", fieldText(product.material));
  set("fit", fieldText(product.fit));
  set("brand", product.brand === "Universal" ? t("brand.universal") : product.brand);
  set("modelName", product.model === "—" ? t("brand.universal") : product.model);
  set("warranty", `${product.warranty} ${t("spec.months")}`);
  const image = root.querySelector("[data-field-img]");
  if (image) image.alt = fieldText(product.alt);
  const add = root.querySelector("[data-add-to-cart]");
  if (add) add.textContent = t("card.add");
  const compare = root.querySelector("[data-compare-id]");
  if (compare) compare.textContent = getCompare().includes(product.id) ? t("card.compared") : t("card.compare");
  document.title = `${fieldText(product.title)} — DriveFit`;
}

function paintCompare() {
  const table = document.getElementById("compare-table");
  const empty = document.getElementById("compare-empty");
  if (!table || !empty) return;
  const items = getCompare()
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);
  if (items.length < 1) {
    empty.hidden = false;
    table.hidden = true;
    return;
  }
  empty.hidden = true;
  table.hidden = false;
  const head = items.map((product) => `
    <th scope="col">
      <a href="${product.url}">${fieldText(product.title)}</a>
      <button class="btn btn-ghost btn-sm" type="button" data-compare-remove="${product.id}">${t("compare.remove")}</button>
    </th>`).join("");
  const row = (label, value) => `<tr><th scope="row">${label}</th>${items.map((product) => `<td>${value(product)}</td>`).join("")}</tr>`;
  table.innerHTML = `
    <thead><tr><th scope="col">${t("compare.title")}</th>${head}</tr></thead>
    <tbody>
      ${row(t("spec.price"), (product) => formatPrice(product.price))}
      ${row(t("spec.brand"), (product) => (product.brand === "Universal" ? t("brand.universal") : product.brand))}
      ${row(t("spec.model"), (product) => (product.model === "—" ? t("brand.universal") : product.model))}
      ${row(t("spec.category"), (product) => categoryLabel(product.category))}
      ${row(t("spec.material"), (product) => fieldText(product.material))}
      ${row(t("spec.fit"), (product) => fieldText(product.fit))}
      ${row(t("spec.warranty"), (product) => `${product.warranty} ${t("spec.months")}`)}
      ${row(t("spec.sku"), (product) => product.sku)}
    </tbody>`;
}

function bindInfiniteScroll() {
  const sentinel = document.getElementById("catalog-sentinel");
  if (!sentinel || sentinel.dataset.bound) return;
  sentinel.dataset.bound = "1";
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    if (visibleCount >= currentList.length) return;
    visibleCount += PER_PAGE;
    paintCatalog();
  }, { rootMargin: "280px" });
  observer.observe(sentinel);
}

async function hydrateProducts() {
  if (location.protocol === "file:") return;
  try {
    const res = await fetch("/api/products");
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) return;
    PRODUCTS.splice(0, PRODUCTS.length, ...data);
  } catch {
  }
}

function refreshViews() {
  paintFeatured();
  paintCatalog();
  paintProduct();
  paintCompare();
  if (typeof renderCartPage === "function") renderCartPage();
}

document.addEventListener("DOMContentLoaded", async () => {
  await hydrateProducts();
  refreshViews();
  bindInfiniteScroll();
});

document.addEventListener("drivefit:lang", refreshViews);
document.addEventListener("drivefit:prices", refreshViews);
document.addEventListener("drivefit:compare", refreshViews);
