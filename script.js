// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Theme switch
const themeBtn = document.getElementById("theme-btn");
if (localStorage.getItem("jimfreshTheme") === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) themeBtn.textContent = "☀️ Light";
}
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    localStorage.setItem("jimfreshTheme", dark ? "dark" : "light");
    themeBtn.textContent = dark ? "☀️ Light" : "🌙 Dark";
  });
}

// Filter by jewelry type and finish (gold / silver)
let chosenCategory = "all";
let chosenMetal = "all";
const cards = document.querySelectorAll(".card[data-category]");

function updateCards() {
  cards.forEach((card) => {
    const okCategory = chosenCategory === "all" || card.dataset.category === chosenCategory;
    const okMetal = chosenMetal === "all" || card.dataset.metal === chosenMetal;
    card.style.display = (okCategory && okMetal) ? "block" : "none";
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    chosenCategory = btn.dataset.category;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    updateCards();
  });
});

document.querySelectorAll(".metal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    chosenMetal = btn.dataset.metal;
    document.querySelectorAll(".metal-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    updateCards();
  });
});

// Cart functions (saved in browser)
function loadCart() {
  return JSON.parse(localStorage.getItem("jimfreshCart") || "[]");
}

function saveCart(items) {
  localStorage.setItem("jimfreshCart", JSON.stringify(items));
}

function drawCart() {
  const items = loadCart();
  const list = document.getElementById("cart-list");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  if (!list || !count || !total) return;

  list.innerHTML = "";
  let sum = 0;

  items.forEach((item, i) => {
    sum += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} — $${item.price} `;
    const del = document.createElement("button");
    del.textContent = "❌ Remove";
    del.className = "remove-btn";
    del.type = "button";
    del.addEventListener("click", () => {
      const next = loadCart();
      next.splice(i, 1);
      saveCart(next);
      drawCart();
    });
    li.appendChild(del);
    list.appendChild(li);
  });

  count.textContent = String(items.length);
  total.textContent = String(sum);
}

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const items = loadCart();
    items.push({ name: btn.dataset.name, price: Number(btn.dataset.price) });
    saveCart(items);
    drawCart();
  });
});

const clearBtn = document.getElementById("clear-cart");
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    saveCart([]);
    drawCart();
  });
}

// Form validation
const form = document.getElementById("checkout-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value.trim();
    const note = document.getElementById("note").value.trim();

    document.getElementById("name-err").textContent = name ? "" : "Please enter your name.";
    document.getElementById("email-err").textContent = email.includes("@") ? "" : "Please enter a valid email.";
    document.getElementById("location-err").textContent = location ? "" : "Please enter your city or country.";
    document.getElementById("note-err").textContent = note ? "" : "Please add a short note.";

    if (!name || !email.includes("@") || !location || !note) return;

    const count = loadCart().length;
    document.getElementById("form-msg").textContent =
      `🎉 Thank you, ${name}! ${count} item(s) saved for ${location}. Message Gyamfua on 0559117713.`;
    form.reset();
  });
}

drawCart();
