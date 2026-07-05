/* ===================================================
   script.js — Interactive Nav + Landing Page Logic
   =================================================== */
(() => {
  'use strict';

  // ── DOM refs ──────────────────────────────────
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const menu      = document.getElementById('nav-menu');
  const scrollBar = document.getElementById('scroll-progress');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('.section');
  const form      = document.getElementById('contact-form');

  // ── Scroll: navbar style + progress bar ───────
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY   = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      // Toggle "scrolled" class on navbar
      navbar.classList.toggle('scrolled', scrollY > 50);

      // Progress bar
      scrollBar.style.width = scrollPct + '%';

      // Active section highlight
      highlightActiveSection(scrollY);

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Active-section detection ──────────────────
  function highlightActiveSection(scrollY) {
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }

  // ── Mobile menu toggle ────────────────────────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link tap
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('open')) {
        hamburger.classList.remove('open');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (
      menu.classList.contains('open') &&
      !menu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ── Smooth-scroll for anchor links ────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Scroll-reveal (Intersection Observer) ─────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    revealObserver.observe(el);
  });

  // ── Animated stat counters ────────────────────
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsCounted = false;

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsCounted) {
          statsCounted = true;
          statNumbers.forEach((num) => animateCounter(num));
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800; // ms
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // ── Contact form (demo handler) ───────────────
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const originalHTML = btn.innerHTML;

      btn.innerHTML = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        form.reset();
      }, 2500);
    });
  }

  // ── Kick-off ──────────────────────────────────
  onScroll();
})();
