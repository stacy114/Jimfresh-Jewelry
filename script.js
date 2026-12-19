// 1. Mobile navigation menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// 2. Dark / Light theme switch
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("jimfreshTheme") === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) themeBtn.textContent = "☀️ Light";
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("jimfreshTheme", isDark ? "dark" : "light");
    themeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  });
}

// 3. Filter jewelry by category and finish (gold / silver)
let selectedCategory = "all";
let selectedMetal = "all";
const cards = document.querySelectorAll(".card[data-category]");

function filterJewelry() {
  cards.forEach((card) => {
    const matchesCategory =
      selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesMetal =
      selectedMetal === "all" || card.dataset.metal === selectedMetal;

    card.style.display = matchesCategory && matchesMetal ? "block" : "none";
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedCategory = btn.dataset.category;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterJewelry();
  });
});

document.querySelectorAll(".metal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedMetal = btn.dataset.metal;
    document.querySelectorAll(".metal-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterJewelry();
  });
});

// 4. Form validation on contact.html
const form = document.getElementById("checkout-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value.trim();
    const note = document.getElementById("note").value.trim();

    document.getElementById("name-err").textContent = name ? "" : "Please enter your name.";
    document.getElementById("email-err").textContent = email.includes("@") ? "" : "Please enter a valid email.";
    document.getElementById("location-err").textContent = location ? "" : "Please enter your city or country.";
    document.getElementById("note-err").textContent = note ? "" : "Please add a short note.";

    if (!name || !email.includes("@") || !location || !note) return;

    document.getElementById("form-msg").textContent =
      `🎉 Thank you, ${name}! Your request for ${location} is ready. Message Stacy on 0591084314.`;
    form.reset();
  });
}
