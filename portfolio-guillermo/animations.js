/* ============================================
   GUILLERMO GUTIERREZ - Portfolio
   animations.js — Animaciones minimalistas
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. HERO: entrada escalonada ──────────────────────────────
  const heroItems = [
    { el: document.querySelector('.hero-tag'),    delay: 80  },
    { el: document.querySelector('.hero h1'),     delay: 200 },
    { el: document.querySelector('.hero-sub'),    delay: 340 },
    { el: document.querySelector('.hero-ctas'),   delay: 460 },
    { el: document.querySelector('.hero-photo'),  delay: 300 },
  ];

  heroItems.forEach(({ el, delay }) => {
    if (!el) return;
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
    }, delay);
  });


  // ── 2. SCROLL REVEAL: secciones y cards ─────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // anima una sola vez
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));


  // ── 3. STAT CARDS: stagger al entrar en vista ────────────────
  const statCards = document.querySelectorAll('.stat-card');

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.parentElement.querySelectorAll('.stat-card');
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
              card.style.opacity    = '1';
              card.style.transform  = 'translateY(0)';
            }, i * 100);
          });
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (statCards.length > 0) cardObserver.observe(statCards[0]);


  // ── 4. CONTACT CARDS: stagger al entrar en vista ─────────────
  const contactCards = document.querySelectorAll('.contact-card');

  const contactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.parentElement.querySelectorAll('.contact-card');
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
              card.style.opacity    = '1';
              card.style.transform  = 'translateY(0)';
            }, i * 130);
          });
          contactObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (contactCards.length > 0) contactObserver.observe(contactCards[0]);


  // ── 5. NAV: sombra al hacer scroll ───────────────────────────
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      nav.style.background    = 'rgba(5,8,15,0.95)';
      nav.style.borderBottom  = '1px solid rgba(59,130,246,0.28)';
    } else {
      nav.style.background    = 'rgba(5,8,15,0.75)';
      nav.style.borderBottom  = '1px solid rgba(59,130,246,0.18)';
    }
  }, { passive: true });


  // ── 6. CURSOR GLOW suave (desktop) ───────────────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    Object.assign(glow.style, {
      position:     'fixed',
      width:        '320px',
      height:       '320px',
      borderRadius: '50%',
      background:   'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
      pointerEvents:'none',
      zIndex:       '0',
      transform:    'translate(-50%,-50%)',
      transition:   'left 0.18s ease, top 0.18s ease',
      left:         '-999px',
      top:          '-999px',
    });
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    }, { passive: true });
  }

});
