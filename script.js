const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

// Toggle dark mode
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

// Hamburger menu toggle for mobile nav
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 700) {
      mainNav.classList.remove('open');
    }
  });
});

// Modal functionality for product details
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');

document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', function() {
    const card = btn.closest('.card');
    const img = card.querySelector('img').src;
    const title = card.querySelector('.heading').textContent;
    const desc = card.querySelector('.author').textContent;
    const price = card.querySelector('.price') ? card.querySelector('.price').textContent : "";

    modalImg.src = img;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalPrice.textContent = price;

    modal.style.display = 'flex';
  });
});

closeModal.onclick = function() {
  modal.style.display = 'none';
};
window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};