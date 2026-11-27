function serverFieldMessage(code) {
  if (code === "taken") return t("err.taken");
  if (code === "email") return t("err.email");
  if (code === "name") return t("err.name");
  if (code === "password" || code === "required") return t("err.password");
  return t("cart.server");
}

async function readUser() {
  if (location.protocol === "file:") return null;
  try {
    const res = await fetch("/api/me", { credentials: "same-origin" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function paintAuthLink(user) {
  document.querySelectorAll("[data-nav-auth]").forEach((link) => {
    const label = link.querySelector("span") || link;
    if (user) {
      link.href = "profile.html";
      label.textContent = t("nav.profile");
    } else {
      link.href = "login.html";
      label.textContent = t("nav.login");
    }
  });
}

async function paintProfile() {
  const guest = document.getElementById("profile-guest");
  const card = document.getElementById("profile-card");
  if (!guest || !card) return;
  const user = await readUser();
  paintAuthLink(user);
  if (!user) {
    guest.hidden = false;
    card.hidden = true;
    return;
  }
  guest.hidden = true;
  card.hidden = false;
  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-email").textContent = user.email;
  const list = document.getElementById("orders-list");
  try {
    const res = await fetch("/api/orders", { credentials: "same-origin" });
    if (res.status === 401) {
      guest.hidden = false;
      card.hidden = true;
      return;
    }
    const orders = await res.json();
    if (!orders.length) {
      list.innerHTML = `<p class="empty">${t("profile.noOrders")}</p>`;
      return;
    }
    list.innerHTML = orders.map((order) => {
      const items = order.items.map((item) => `<li>${fieldText(item.title)} × ${item.qty} — ${formatPrice(item.price * item.qty)}</li>`).join("");
      return `
        <article class="order-card">
          <h3>${t("profile.order")} #${order.id}</h3>
          <p>${t("profile.status")} · ${formatPrice(order.total)}</p>
          <ul>${items}</ul>
        </article>`;
    }).join("");
  } catch {
    list.innerHTML = `<p class="rates__error">${t("cart.server")}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const user = await readUser();
  paintAuthLink(user);
  paintProfile();

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const emailMsg = fieldRule("email", loginForm.elements.email.value);
      const passwordMsg = loginForm.elements.password.value ? "" : t("err.password");
      setFieldError("login-email", emailMsg);
      setFieldError("login-password", passwordMsg);
      const note = document.getElementById("login-note");
      if (emailMsg || passwordMsg) {
        note.hidden = true;
        return;
      }
      try {
        const res = await fetch("/api/login", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: loginForm.elements.email.value,
            password: loginForm.elements.password.value
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          location.href = "profile.html";
          return;
        }
        note.hidden = false;
        note.textContent = res.status === 401 ? t("err.credentials") : serverFieldMessage(data.fields?.email || data.fields?.password);
      } catch {
        note.hidden = false;
        note.textContent = t("cart.server");
      }
    });
  }

  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const nameMsg = fieldRule("name", registerForm.elements.name.value);
      const emailMsg = fieldRule("email", registerForm.elements.email.value);
      const passwordMsg = fieldRule("password", registerForm.elements.password.value);
      setFieldError("reg-name", nameMsg);
      setFieldError("reg-email", emailMsg);
      setFieldError("reg-password", passwordMsg);
      const note = document.getElementById("register-note");
      if (nameMsg || emailMsg || passwordMsg) {
        note.hidden = true;
        return;
      }
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: registerForm.elements.name.value,
            email: registerForm.elements.email.value,
            password: registerForm.elements.password.value
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          location.href = "profile.html";
          return;
        }
        if (data.fields) {
          if (data.fields.name) setFieldError("reg-name", serverFieldMessage(data.fields.name));
          if (data.fields.email) setFieldError("reg-email", serverFieldMessage(data.fields.email));
          if (data.fields.password) setFieldError("reg-password", serverFieldMessage(data.fields.password));
        }
        note.hidden = false;
        note.textContent = data.fields?.email === "taken" ? t("err.taken") : t("cart.server");
      } catch {
        note.hidden = false;
        note.textContent = t("cart.server");
      }
    });
  }

  const logout = document.getElementById("logout-btn");
  if (logout) {
    logout.addEventListener("click", async () => {
      try {
        await fetch("/api/logout", { method: "POST", credentials: "same-origin" });
      } catch {
      }
      location.href = "login.html";
    });
  }
});

document.addEventListener("drivefit:lang", async () => {
  paintAuthLink(await readUser());
  paintProfile();
});
