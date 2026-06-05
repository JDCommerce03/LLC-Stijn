document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------------------
     NAV: add shadow/blur when page scrolls
  ----------------------------------------------------------------------- */
  const navHeader = document.getElementById('nav-header');

  window.addEventListener('scroll', () => {
    navHeader.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* -----------------------------------------------------------------------
     MOBILE MENU
  ----------------------------------------------------------------------- */
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* -----------------------------------------------------------------------
     SCROLL ANIMATIONS — fade elements up as they enter the viewport
  ----------------------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        // Stagger siblings that share the same immediate parent
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll(':scope > .fade-up')
        );
        const idx   = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 90, 360);

        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        fadeObserver.unobserve(entry.target);
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px',
    });

    fadeEls.forEach(el => fadeObserver.observe(el));
  } else {
    // Fallback for very old browsers
    fadeEls.forEach(el => el.classList.add('is-visible'));
  }

  /* -----------------------------------------------------------------------
     COUNTER ANIMATION
  ----------------------------------------------------------------------- */
  function animateCounter(el, target, duration) {
    const start = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('en-US');
    }

    requestAnimationFrame(tick);
  }

  const statNumbers    = document.querySelectorAll('.stat-number[data-target]');
  const statsSection   = document.querySelector('.stats');
  let   countersStarted = false;

  if (statsSection && statNumbers.length && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        statNumbers.forEach(el => {
          const target   = parseFloat(el.dataset.target);
          const duration = target >= 10 ? 1600 : 1100;
          if (!isNaN(target)) animateCounter(el, target, duration);
        });
      }
    }, { threshold: 0.4 });

    statsObserver.observe(statsSection);
  }

  /* -----------------------------------------------------------------------
     ACTIVE NAV LINK — highlight based on current section
  ----------------------------------------------------------------------- */
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a[href^="#"]');

  if ('IntersectionObserver' in window && navAnchors.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, {
      threshold: 0.45,
      rootMargin: `-${72}px 0px 0px 0px`,
    });

    sections.forEach(s => sectionObserver.observe(s));
  }

});
