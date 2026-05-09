/* =============================================
   DERMIER AESTHETIC CLINIC — MAIN JAVASCRIPT
   ============================================= */

(function () {
  'use strict';

  const header      = document.getElementById('header');
  const backToTop   = document.getElementById('backToTop');
  const menuToggle  = document.getElementById('menuToggle');
  const nav         = document.getElementById('nav');
  const isInnerPage = document.body.classList.contains('inner-page');

  /* --- Header state ------------------------------------------------ */
  function updateHeader() {
    if (isInnerPage) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
      return;
    }
    if (window.scrollY > 80) {
      header.classList.remove('transparent');
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  }

  if (!isInnerPage) header.classList.add('transparent');
  else              header.classList.add('scrolled');

  window.addEventListener('scroll', () => {
    updateHeader();
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }
  }, { passive: true });

  backToTop?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* --- Mobile menu ------------------------------------------------- */
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.classList.toggle('active');
    nav.classList.toggle('mobile-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle?.classList.remove('active');
      nav.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });

  /* --- Active nav link --------------------------------------------- */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav#nav > ul > li > a').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Scroll-triggered animations --------------------------------- */
  const animEls = document.querySelectorAll('[data-animate]');

  if (animEls.length) {
    const animObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        /* stagger siblings inside the same parent */
        const siblings = [...(entry.target.parentElement?.querySelectorAll('[data-animate]') || [])];
        const idx = siblings.indexOf(entry.target);
        const delay = idx * 110;

        setTimeout(() => entry.target.classList.add('animated'), delay);
        animObserver.unobserve(entry.target);
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

    animEls.forEach(el => animObserver.observe(el));
  }

  /* --- Counter animation ------------------------------------------- */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 2200;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(easeOutCubic(progress) * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const counterEls = document.querySelectorAll('[data-count]');

  if (counterEls.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* --- FAQ accordion ----------------------------------------------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = btn.classList.contains('open');

      /* close all */
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('open');
        b.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
      });

      if (!isOpen) {
        btn.classList.add('open');
        answer.classList.add('open');
      }
    });
  });

  /* --- Contact form (client-side only) ----------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    /* In production, send data to a backend or third-party service */
    if (formSuccess) {
      formSuccess.style.display = 'block';
      contactForm.reset();
      setTimeout(() => (formSuccess.style.display = 'none'), 6000);
    }
  });

  /* --- Smooth anchor scrolling for same-page links ----------------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 100;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

})();
