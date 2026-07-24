/* =========================================================
   FORMAÇÃO RDS — main.js
   - IntersectionObserver scroll reveal
   - Module accordions (one open at a time)
   - Sticky mobile CTA after hero
   - Year stamp in footer
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Module accordions ---------- */
  const modules = document.querySelectorAll('.module');
  modules.forEach((mod) => {
    const head = mod.querySelector('.module__head');
    const body = mod.querySelector('.module__body');
    if (!head || !body) return;

    head.addEventListener('click', () => {
      const isOpen = mod.classList.contains('is-open');

      // Close other modules (one-open-at-a-time)
      modules.forEach((m) => {
        if (m !== mod) {
          m.classList.remove('is-open');
          const b = m.querySelector('.module__body');
          const h = m.querySelector('.module__head');
          if (b) b.style.maxHeight = '0px';
          if (h) h.setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        mod.classList.remove('is-open');
        body.style.maxHeight = '0px';
        head.setAttribute('aria-expanded', 'false');
      } else {
        mod.classList.add('is-open');
        body.style.maxHeight = body.scrollHeight + 'px';
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Recompute open accordion heights on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      document.querySelectorAll('.module.is-open .module__body').forEach((b) => {
        b.style.maxHeight = b.scrollHeight + 'px';
      });
    }, 120);
  });

  /* ---------- Sticky mobile CTA ---------- */
  const stickyCta = document.getElementById('stickyCta');
  const hero = document.getElementById('hero');
  const finalSection = document.getElementById('comprar');
  if (stickyCta && hero) {
    const heroIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          stickyCta.classList.add('is-visible');
        } else {
          stickyCta.classList.remove('is-visible');
        }
      });
    }, { threshold: 0 });
    heroIo.observe(hero);

    if (finalSection) {
      const finalIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stickyCta.classList.remove('is-visible');
          }
        });
      }, { threshold: 0.1 });
      finalIo.observe(finalSection);
    }
  }

  /* ---------- Year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

})();
