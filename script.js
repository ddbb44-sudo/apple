/* ============================================================
   Pro Phone — interactions
   - Reveal on scroll
   - Sticky story panels (active class as you scroll)
   - Story phone background follows the active panel
   - Color slider (swatches change phone color + page tint)
   - Mobile burger toggle
   - Nav scrolled state
============================================================ */

(() => {
  'use strict';

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Story sticky panels ---------- */
  const storyPanels = document.querySelectorAll('.story__panel');
  const storyPhone = document.querySelector('.story__phone-inner');

  // Background color pairs per panel (matches story content)
  const panelColors = [
    { c1: '#b9b3a8', c2: '#3a3a3d' }, // titanium
    { c1: '#0a84ff', c2: '#bf5af2' }, // promotion display
    { c1: '#30d158', c2: '#0a84ff' }, // chip
    { c1: '#ff9f0a', c2: '#ff375f' }, // battery
  ];

  if (storyPanels.length) {
    const panelObs = new IntersectionObserver((entries) => {
      // pick the entry most centered in viewport
      let best = null;
      entries.forEach((e) => {
        if (e.isIntersecting) {
          if (!best || e.intersectionRatio > best.intersectionRatio) best = e;
        }
      });
      if (!best) return;

      storyPanels.forEach((p) => p.classList.remove('active'));
      best.target.classList.add('active');

      const idx = parseInt(best.target.dataset.panel, 10) || 0;
      const c = panelColors[idx] || panelColors[0];
      if (storyPhone) {
        storyPhone.style.setProperty('--p-c1', c.c1);
        storyPhone.style.setProperty('--p-c2', c.c2);
      }
    }, {
      rootMargin: '-40% 0px -40% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    storyPanels.forEach((p) => panelObs.observe(p));
  }

  /* ---------- Color slider ---------- */
  const swatches = document.querySelectorAll('.swatch');
  const colorFrame = document.getElementById('colorFrame');
  const colorTitle = document.getElementById('colorTitle');
  const colorsSection = document.querySelector('.colors');

  // very subtle page tint per color (used in the colors section)
  const tints = {
    titanium: '#1a1814',
    black: '#0a0a0a',
    white: '#1a1a1c',
    blue: '#0a1622',
  };

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => {
        s.classList.remove('active');
        s.setAttribute('aria-selected', 'false');
      });
      sw.classList.add('active');
      sw.setAttribute('aria-selected', 'true');

      const c1 = getComputedStyle(sw).getPropertyValue('--c1').trim();
      const c2 = getComputedStyle(sw).getPropertyValue('--c2').trim();
      if (colorFrame) {
        colorFrame.style.setProperty('--c1', c1);
        colorFrame.style.setProperty('--c2', c2);
      }

      const name = sw.dataset.name;
      if (colorTitle && name) colorTitle.textContent = name + '.';

      const tint = tints[sw.dataset.color];
      if (tint && colorsSection) colorsSection.style.setProperty('--bg-shift', tint);
    });
  });

  /* ---------- Burger / mobile drawer ---------- */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ---------- Nav scrolled state ---------- */
  const nav = document.getElementById('nav');
  if (nav) {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      nav.style.background = y > 30 ? 'rgba(10,10,12,.92)' : 'rgba(10,10,12,.72)';
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Subtle parallax on hero phone ---------- */
  const heroPhone = document.querySelector('.hero .phone');
  if (heroPhone && window.matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroPhone.style.transform = `translate(${x}px,${y}px)`;
    });
  }
})();
