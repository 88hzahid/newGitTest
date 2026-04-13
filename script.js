// Dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle with persistence
const toggle = document.getElementById('themeToggle');
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved) {
  root.setAttribute('data-theme', saved);
  toggle.textContent = saved === 'dark' ? 'Light' : 'Dark';
}
toggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  toggle.textContent = next === 'dark' ? 'Light' : 'Dark';
});

// Reveal on scroll
const revealables = document.querySelectorAll('.card, .section-title, .about-inner p, .contact-inner p');
revealables.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealables.forEach((el) => io.observe(el));
