const CART_KEY = "drivefit_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
  document.dispatchEvent(new CustomEvent("drivefit:cart"));
}

function updateCartBadge() {
  const cart = getCart();
  const total = Object.values(cart).reduce((sum, n) => sum + Number(n), 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = total;
    badge.hidden = total === 0;
  });
}

function cartItems() {
  return Object.entries(getCart())
    .map(([id, qty]) => {
      const product = PRODUCTS.find((item) => item.id === Number(id));
      if (!product) return null;
      return { product, qty: Number(qty) };
    })
    .filter(Boolean);
}

document.addEventListener("click", (event) => {
  const cart = getCart();
  const addBtn = event.target.closest("[data-add-to-cart]");
  if (addBtn) {
    const id = String(addBtn.dataset.addToCart);
    cart[id] = (Number(cart[id]) || 0) + 1;
    saveCart(cart);
    const previous = addBtn.textContent;
    addBtn.textContent = t("card.added");
    setTimeout(() => {
      addBtn.textContent = addBtn.dataset.label || previous;
    }, 900);
    return;
  }

  const minusBtn = event.target.closest("[data-cart-minus]");
  if (minusBtn) {
    const id = minusBtn.dataset.cartMinus;
    if (cart[id] > 1) cart[id] -= 1;
    else delete cart[id];
    saveCart(cart);
    return;
  }

  const plusBtn = event.target.closest("[data-cart-plus]");
  if (plusBtn) {
    const id = plusBtn.dataset.cartPlus;
    cart[id] = (Number(cart[id]) || 0) + 1;
    saveCart(cart);
    return;
  }

  const removeBtn = event.target.closest("[data-cart-remove]");
  if (removeBtn) {
    delete cart[removeBtn.dataset.cartRemove];
    saveCart(cart);
    return;
  }

  if (event.target.closest("[data-cart-clear]")) {
    saveCart({});
  }
});

function renderCartPage() {
  const emptyBlock = document.getElementById("cart-empty");
  const contentBlock = document.getElementById("cart-content");
  const list = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-price");
  if (!emptyBlock || !contentBlock || !list || !totalEl) return;

  const items = cartItems();
  if (!items.length) {
    emptyBlock.hidden = false;
    contentBlock.hidden = true;
    return;
  }

  emptyBlock.hidden = true;
  contentBlock.hidden = false;
  let total = 0;
  list.innerHTML = items.map(({ product, qty }) => {
    const sum = product.price * qty;
    total += sum;
    return `
      <article class="cart-item">
        <img src="${product.img}" alt="${fieldText(product.alt)}" class="cart-item__img" width="80" height="60">
        <div class="cart-item__info">
          <h3><a href="${product.url}">${fieldText(product.title)}</a></h3>
          <p class="cart-item__price">${formatPrice(product.price)}</p>
        </div>
        <div class="cart-item__controls">
          <button class="btn btn-sm" type="button" data-cart-minus="${product.id}" aria-label="−">−</button>
          <span class="cart-item__qty">${qty}</span>
          <button class="btn btn-sm" type="button" data-cart-plus="${product.id}" aria-label="+">+</button>
        </div>
        <div class="cart-item__sum">${formatPrice(sum)}</div>
        <button class="btn btn-sm btn-ghost cart-item__remove" type="button" data-cart-remove="${product.id}">${t("cart.remove")}</button>
      </article>`;
  }).join("");
  totalEl.textContent = formatPrice(total);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCartPage();
});
document.addEventListener("drivefit:cart", () => {
  updateCartBadge();
  renderCartPage();
  if (typeof paintCatalog === "function") paintCatalog();
  if (typeof paintFeatured === "function") paintFeatured();
  if (typeof paintProduct === "function") paintProduct();
});
document.addEventListener("drivefit:prices", renderCartPage);
document.addEventListener("drivefit:lang", () => {
  updateCartBadge();
  renderCartPage();
});
