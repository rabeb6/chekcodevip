// Theme toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Trigger fade-in for each card with delay
window.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.fade-in');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.3}s`;
  });
});
