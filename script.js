// Theme — shared across index + detail pages
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const themeIcon = themeToggle.querySelector('.theme-icon') || themeToggle;

  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon.classList && themeIcon.classList.contains('theme-icon')) {
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  } else {
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    const icon = themeToggle.querySelector('.theme-icon') || themeToggle;
    icon.textContent = next === 'dark' ? '☀️' : '🌙';
  });
} else {
  // Apply saved theme even when no toggle present
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Navbar scroll effect (index only)
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// Scroll reveal
const revealElements = document.querySelectorAll(
  '.timeline-card, .skill-card, .project-card, .edu-card, .stat-item, .hero-content, .work-card, .detail-section, .outcome-card, .process-step, .two-col-card'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

revealElements.forEach(el => observer.observe(el));

// Contact form — opens mail client (index only)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim() || 'Portfolio Contact';
    const message = document.getElementById('message').value.trim();

    const body = encodeURIComponent(`Hi Sudha,\n\n${message}\n\n— ${name}\n${email}`);
    const sub = encodeURIComponent(subject);
    window.location.href = `mailto:sudhakumari.34@gmail.com?subject=${sub}&body=${body}`;
  });
}

// Smooth active nav highlighting (index only)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

if (sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--accent)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));
}
