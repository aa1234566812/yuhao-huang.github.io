// script.js - Interactive and Dynamic Portfolio Logic

document.addEventListener('DOMContentLoaded', () => {
  // --- Initialize UI Features ---
  initTheme();
  initMobileMenu();
  initHeaderScroll();
  initTypewriter();
  initScrollAnimations();
  initContactForm();
  initActiveNavLink();
});

// --- Theme Toggling (Dark/Light) ---
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const userPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  const currentTheme = savedTheme || (userPrefersLight ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// --- Mobile Navigation Menu ---
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuToggle || !navMenu) return;

  // Toggle Menu
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    // Change icon if using fontawesome or text
    const icon = menuToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  // Close Menu on Link Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

// --- Header Background Scroll Effect ---
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// --- Lightweight Custom Typewriter Animation ---
function initTypewriter() {
  const typeTarget = document.getElementById('typewriter');
  if (!typeTarget) return;

  const words = JSON.parse(typeTarget.getAttribute('data-words') || '[]');
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typeTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster deleting
    } else {
      // Add character
      typeTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // normal typing
    }

    // Switch states
    if (!isDeleting && charIndex === currentWord.length) {
      // Finished typing word, wait before deleting
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      // Finished deleting word, move to next
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing loop
  setTimeout(type, 1000);
}

// --- Intersection Observer for Scroll Animations ---
function initScrollAnimations() {
  // 1. Reveal Elements on Scroll
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 2. Animate Skill Bars when Visible
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-skill');
        fill.style.width = width;
        observer.unobserve(fill);
      }
    });
  }, {
    threshold: 0.2
  });

  skillBars.forEach(bar => skillObserver.observe(bar));
}

// --- Interactive Contact Form Handling & Toast Notifications ---
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('.btn-submit');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoader = submitBtn.querySelector('.btn-loader');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic Validation Check
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('請填寫所有必要欄位。');
      return;
    }

    // Toggle Loading State
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'block';

    // Mock Email Service Sending (Async delay)
    setTimeout(() => {
      // Reset button state
      submitBtn.disabled = false;
      btnText.style.display = 'inline-block';
      btnLoader.style.display = 'none';

      // Reset form fields
      form.reset();

      // Show Toast Notification
      showToast('聯絡訊息已發送成功！宇豪會盡快回覆您。');
    }, 1800);
  });
}

function showToast(message) {
  // Create toast structure
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-success-icon"><i class="fas fa-check-circle"></i></span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger Slide In
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Auto Hide after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    // Remove element from DOM after transition finishes
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

// --- Active Nav Link Highlighting on Scroll ---
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120; // offset header height
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}
