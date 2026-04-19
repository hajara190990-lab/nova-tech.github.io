// 1. DOM ELEMENTS
const menuToggle = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const backToTopBtn = document.getElementById('backToTop'); // optional
function initMobileNav() {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('open');
  });

  // Close menu when a nav link is clicked
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.classList.remove('open');
    });
  });
}
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath.split('/').pop()) {
      link.classList.add('active');
    }
  });
}
function initScrollEffects() {
  const header = document.querySelector('.site-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('shadow');
    } else {
      header.classList.remove('shadow');
    }

    if (backToTopBtn) {
      backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
function initContactForm() {
  if (!contactForm) return;

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

    if (!name.value.trim()) {
      name.nextElementSibling.textContent = "Full name is required.";
      valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.match(emailPattern)) {
      email.nextElementSibling.textContent = "Valid email is required.";
      valid = false;
    }
    if (!subject.value.trim()) {
      subject.nextElementSibling.textContent = "Subject is required.";
      valid = false;
    }
    if (!message.value.trim()) {
      message.nextElementSibling.textContent = "Message is required.";
      valid = false;
    }

    if (valid) {
      alert("Message sent successfully!");
      contactForm.reset();
    }
  });
}
function initServiceAccordion() {
  const headers = document.querySelectorAll('.accordion-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const open = content.style.display === 'block';

      // Close all
      document.querySelectorAll('.accordion-content').forEach(c => c.style.display = 'none');

      // Toggle current
      content.style.display = open ? 'none' : 'block';

      // Update icon
      headers.forEach(h => h.querySelector('.icon').textContent = '[+]');
      header.querySelector('.icon').textContent = open ? '[+]' : '[-]';
    });
  });
}
function initPortfolioFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.textContent.trim();
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach(card => {
        if (category === 'All' || card.dataset.category.includes(category)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  highlightActiveLink();
  initScrollEffects();
  initContactForm();
  initServiceAccordion();
  initPortfolioFilter();

  

  console.log('NovaTech Solutions — Website Loaded ✅');
});
