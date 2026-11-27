function setFieldError(id, message) {
  const el = document.querySelector(`[data-error-for="${id}"]`);
  if (el) el.textContent = message || "";
  const input = document.getElementById(id);
  if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
}

function modelsFor(brand) {
  return [...new Set(PRODUCTS.filter((product) => product.brand === brand).map((product) => product.model))];
}

function fillModelOptions(brand, selected) {
  const modelSelect = document.getElementById("f-model");
  if (!modelSelect) return;
  if (!brand) {
    modelSelect.innerHTML = `<option value="">${t("filter.modelWait")}</option>`;
    modelSelect.disabled = true;
    return;
  }
  const models = modelsFor(brand);
  modelSelect.disabled = false;
  modelSelect.innerHTML = `<option value="">${t("filter.modelPh")}</option>` +
    models.map((model) => {
      const label = model === "—" ? t("brand.universal") : model;
      const selectedAttr = model === selected ? " selected" : "";
      return `<option value="${model}"${selectedAttr}>${label}</option>`;
    }).join("");
}

function readFiltersFromForm() {
  const brand = document.getElementById("f-brand")?.value || "";
  const model = document.getElementById("f-model")?.value || "";
  const category = document.getElementById("f-category")?.value || "";
  const priceRaw = document.getElementById("f-price")?.value || "";
  const query = document.getElementById("search-input")?.value || "";
  return { brand, model, category, priceRaw, query };
}

const brandSelect = document.getElementById("f-brand");
if (brandSelect) {
  brandSelect.addEventListener("change", () => {
    fillModelOptions(brandSelect.value, "");
    setFieldError("f-brand", "");
    setFieldError("f-model", "");
  });
}

const filterForm = document.getElementById("filter-form");
if (filterForm) {
  filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const { brand, model, category, priceRaw, query } = readFiltersFromForm();
    let ok = true;
    if (model && !brand) {
      setFieldError("f-brand", t("err.brand"));
      ok = false;
    } else setFieldError("f-brand", "");
    if (brand && !model) {
      setFieldError("f-model", t("err.model"));
      ok = false;
    } else setFieldError("f-model", "");
    const priceNum = Number(priceRaw);
    if (priceRaw && (!Number.isInteger(priceNum) || priceNum < 0 || priceNum > 100000)) {
      setFieldError("f-price", t("err.price"));
      ok = false;
    } else setFieldError("f-price", "");
    if (!ok) return;
    activeFilter = {
      brand,
      model,
      category,
      maxPrice: priceRaw ? priceNum : Infinity,
      query
    };
    visibleCount = PER_PAGE;
    paintCatalog();
  });

  filterForm.addEventListener("reset", () => {
    setTimeout(() => {
      fillModelOptions("", "");
      ["f-brand", "f-model", "f-price"].forEach((id) => setFieldError(id, ""));
      const search = document.getElementById("search-input");
      if (search) search.value = "";
      activeFilter = { brand: "", model: "", category: "", maxPrice: Infinity, query: "" };
      sortMode = "default";
      const sortSelect = document.getElementById("sort-select");
      if (sortSelect) sortSelect.value = "default";
      visibleCount = PER_PAGE;
      paintCatalog();
    }, 0);
  });
}

const searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    activeFilter = { ...activeFilter, query: searchInput.value };
    visibleCount = PER_PAGE;
    paintCatalog();
  });
}

const sortSelect = document.getElementById("sort-select");
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    visibleCount = PER_PAGE;
    paintCatalog();
  });
}

function fieldRule(name, value) {
  const text = value.trim();
  if (name === "name") return (text.length >= 2 && text.length <= 40) ? "" : t("err.name");
  if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text) ? "" : t("err.email");
  if (name === "phone") {
    if (!text) return "";
    return /^\+?\d{10,11}$/.test(text.replace(/[\s()-]/g, "")) ? "" : t("err.phone");
  }
  if (name === "phone-required") {
    return /^\+?\d{10,11}$/.test(text.replace(/[\s()-]/g, "")) ? "" : t("err.phoneReq");
  }
  if (name === "message") return (text.length >= 10 && text.length <= 500) ? "" : t("err.message");
  if (name === "address") return text.length >= 6 ? "" : t("err.address");
  if (name === "password") {
    return text.length >= 8 && /[A-Za-zА-Яа-я]/.test(text) && /\d/.test(text) ? "" : t("err.password");
  }
  return "";
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    let ok = true;
    ["name", "email", "phone", "message"].forEach((name) => {
      const input = contactForm.elements[name];
      const message = fieldRule(name, input.value);
      setFieldError(input.id, message);
      if (message) ok = false;
    });
    const consent = contactForm.elements.consent;
    setFieldError("consent", consent.checked ? "" : t("err.consent"));
    if (!consent.checked) ok = false;
    const success = document.getElementById("form-success");
    if (!ok) {
      success.hidden = true;
      return;
    }
    const payload = {
      name: contactForm.elements.name.value,
      email: contactForm.elements.email.value,
      phone: contactForm.elements.phone.value,
      message: contactForm.elements.message.value,
      consent: true
    };
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      success.hidden = false;
      success.textContent = res.ok ? t("contacts.ok") : t("contacts.checked");
      if (res.ok) contactForm.reset();
    } catch {
      success.hidden = false;
      success.textContent = t("contacts.checked");
    }
  });
}

const orderForm = document.getElementById("order-form");
if (orderForm) {
  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    let ok = true;
    const checks = [
      ["order-name", "name", orderForm.elements.name.value],
      ["order-phone", "phone-required", orderForm.elements.phone.value],
      ["order-address", "address", orderForm.elements.address.value]
    ];
    checks.forEach(([id, rule, value]) => {
      const message = fieldRule(rule, value);
      setFieldError(id, message);
      if (message) ok = false;
    });
    const success = document.getElementById("order-success");
    if (!cartItems().length) {
      success.hidden = false;
      success.textContent = t("cart.empty");
      return;
    }
    if (!ok) {
      success.hidden = true;
      return;
    }
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orderForm.elements.name.value,
          phone: orderForm.elements.phone.value,
          address: orderForm.elements.address.value,
          comment: orderForm.elements.comment.value,
          items: cartItems().map(({ product, qty }) => ({ id: product.id, qty }))
        })
      });
      if (res.status === 401) {
        success.hidden = false;
        success.textContent = t("cart.needAuth");
        return;
      }
      if (!res.ok) {
        success.hidden = false;
        success.textContent = t("cart.server");
        return;
      }
      saveCart({});
      orderForm.reset();
      success.hidden = false;
      success.textContent = t("cart.success");
    } catch {
      success.hidden = false;
      success.textContent = t("cart.server");
    }
  });
}

document.addEventListener("drivefit:lang", () => {
  const brand = document.getElementById("f-brand");
  const model = document.getElementById("f-model");
  if (brand && model) fillModelOptions(brand.value, model.value);
});
