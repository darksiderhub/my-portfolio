// ----------------------
// THEME TOGGLE
// ----------------------
const toggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  body.classList.add('dark');
  toggle.checked = true;
}

toggle.addEventListener('change', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

// ----------------------
// SCROLLSPY (Bootstrap)
// ----------------------
const scrollSpy = new bootstrap.ScrollSpy(document.body, {
  target: '#navMenu',
  offset: document.getElementById("navbar").offsetHeight + 5
});

// ----------------------
// SMOOTH SCROLL FOR NAV LINKS
// ----------------------
document.querySelectorAll('a.nav-link[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    const navbarHeight = document.getElementById("navbar").offsetHeight;

    if (target) {
      const targetPosition = target.offsetTop - navbarHeight + 5;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }

    // Collapse mobile navbar after click
    const navCollapse = document.getElementById("navMenu");
    if (navCollapse.classList.contains("show")) {
      bootstrap.Collapse.getInstance(navCollapse).hide();
    }
  });
});

// ----------------------
// INTERSECTION OBSERVER FOR REVEAL ANIMATION
// ----------------------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ----------------------
// TYPING ANIMATION
// ----------------------
const texts = ["Java Developer", "Spring Boot Developer"];
let count = 0, index = 0, currentText = "", letter = "";

function typeEffect() {
  if (count === texts.length) count = 0;

  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typing-text").textContent = letter;

  if (letter.length === currentText.length) {
    setTimeout(eraseEffect, 1000);
  } else {
    setTimeout(typeEffect, 150);
  }
}

function eraseEffect() {
  letter = currentText.slice(0, --index);
  document.getElementById("typing-text").textContent = letter;

  if (letter.length === 0) {
    count++;
    setTimeout(typeEffect, 500);
  } else {
    setTimeout(eraseEffect, 100);
  }
}

typeEffect();

// ----------------------
// CONTACT FORM PLACEHOLDER
// ----------------------
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Placeholder contact form. Add email service integration later.');
  form.reset();
});

// ----------------------
// NAVBAR SCROLL BACKGROUND
// ----------------------
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});
