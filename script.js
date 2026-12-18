// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

// Theme switch (saved in browser)
const themeBtn = document.getElementById("theme-btn");
if (localStorage.getItem("jimfreshTheme") === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) themeBtn.textContent = "Light Mode";
}
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("jimfreshTheme", isDark ? "dark" : "light");
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}

// Filter jewelry items
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card[data-type]");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cards.forEach((card) => {
      card.style.display = (type === "all" || card.dataset.type === type) ? "block" : "none";
    });
  });
});

// Cart storage helpers
function getCart() {
  return JSON.parse(localStorage.getItem("jimfreshCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("jimfreshCart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  const list = document.getElementById("cart-items");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  if (!list || !count || !total) return;

  list.innerHTML = "";
  let sum = 0;

  cart.forEach((item, index) => {
    sum += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price} `;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.type = "button";
    removeBtn.addEventListener("click", () => {
      const updated = getCart();
      updated.splice(index, 1);
      saveCart(updated);
      renderCart();
    });
    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  count.textContent = String(cart.length);
  total.textContent = String(sum);
}

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cart = getCart();
    cart.push({
      name: btn.dataset.name,
      price: Number(btn.dataset.price)
    });
    saveCart(cart);
    renderCart();
  });
});

const clearBtn = document.getElementById("clear-cart-btn");
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    saveCart([]);
    renderCart();
  });
}

// Simple form validation on contact.html
const form = document.getElementById("order-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const country = document.getElementById("customer-country").value.trim();
    const note = document.getElementById("customer-note").value.trim();

    document.getElementById("err-name").textContent = name ? "" : "Enter your name.";
    document.getElementById("err-email").textContent = email.includes("@") ? "" : "Enter a valid email.";
    document.getElementById("err-country").textContent = country ? "" : "Enter your country or location.";
    document.getElementById("err-note").textContent = note ? "" : "Add a short note.";

    if (!name || !email.includes("@") || !country || !note) return;

    const cart = getCart();
    document.getElementById("order-msg").textContent =
      `Thanks ${name}! ${cart.length} item(s) noted for ${country}. Message Stacy on 0591084314 to confirm shipping.`;
    form.reset();
  });
}

renderCart();