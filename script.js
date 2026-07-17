/**
 * ==========================================================================
 * Home Decor Brand — Interactive Vanilla JavaScript Controller
 * Includes: Scroll Reveals, Sticky Header, Mobile Drawer, Collection Filter,
 * FAQ Accordion, and Form Validation with Brand Notification.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveals();
  initStickyHeader();
  initMobileDrawer();
  initCollectionFilters();
  initFaqAccordion();
  initContactForm();
  initFooterYear();
  initActiveNavHighlighter();
});

/**
 * 1. Scroll Reveal Animations using IntersectionObserver
 */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');
  
  if (!('IntersectionObserver' in window)) {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('active'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 2. Sticky Header & Glassmorphism Class Controller
 */
function initStickyHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger on initial load in case page is reloaded scrolled down
}

/**
 * 3. Mobile Drawer Controller
 */
function initMobileDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  if (!menuBtn || !drawer) return;

  const toggleDrawer = (forceState) => {
    const isOpen = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.add('open');
      menuBtn.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  menuBtn.addEventListener('click', () => toggleDrawer());

  // Close drawer when clicking any navigation link inside
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // Close drawer when Escape key is pressed
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleDrawer(false);
    }
  });
}

/**
 * 4. Collection Category Filters
 */
function initCollectionFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.collection-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      // Add active to clicked button
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          // Trigger reflow for smooth opacity transition
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/**
 * 5. FAQ Accordion Controller
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerDiv = item.querySelector('.faq-answer');
    if (!questionBtn || !answerDiv) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all accordion items for clean single-expand flow
      faqItems.forEach(otherItem => {
        const otherAnswer = otherItem.querySelector('.faq-answer');
        const otherBtn = otherItem.querySelector('.faq-question');
        if (otherAnswer && otherItem !== item) {
          otherItem.classList.remove('active');
          otherAnswer.style.maxHeight = null;
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        answerDiv.style.maxHeight = answerDiv.scrollHeight + 'px';
        questionBtn.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('active');
        answerDiv.style.maxHeight = null;
        questionBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/**
 * 6. Contact Form Validation and Notification Logic
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusDiv = document.getElementById('formStatus');
  if (!form || !statusDiv) return;

  // Set default preferred date to tomorrow if available
  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.valueAsDate = tomorrow;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Perform validation
    const fullName = document.getElementById('fullName')?.value.trim();
    const email = document.getElementById('emailAddress')?.value.trim();
    const serviceType = document.getElementById('serviceType')?.value;
    const preferredDate = document.getElementById('preferredDate')?.value;
    const message = document.getElementById('message')?.value.trim();

    if (!fullName || !email || !serviceType || !preferredDate || !message) {
      statusDiv.className = 'form-status';
      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = 'rgba(184, 107, 83, 0.12)';
      statusDiv.style.color = '#B86B53';
      statusDiv.style.border = '1px solid #B86B53';
      statusDiv.textContent = 'Please complete all required fields before submitting your inquiry.';
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      statusDiv.className = 'form-status';
      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = 'rgba(184, 107, 83, 0.12)';
      statusDiv.style.color = '#B86B53';
      statusDiv.style.border = '1px solid #B86B53';
      statusDiv.textContent = 'Please enter a valid email address.';
      return;
    }

    // Success State - Exactly Home Decor Brand
    statusDiv.className = 'form-status success';
    statusDiv.style.display = 'block';
    statusDiv.textContent = `Thank you, ${fullName}. Your inquiry for ${serviceType} has been received. A curation specialist from Home Decor Brand will review your preferred date (${preferredDate}) and be in touch shortly.`;

    // Smooth scroll down slightly to ensure notification is visible
    statusDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Clean reset of fields after success
    form.reset();
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.valueAsDate = tomorrow;
    }
  });
}

/**
 * 7. Dynamic Footer Year
 */
function initFooterYear() {
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/**
 * 8. Active Navigation Section Highlighter on Scroll
 */
function initActiveNavHighlighter() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const handleScroll = () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (currentId && link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}
