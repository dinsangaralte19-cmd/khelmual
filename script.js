/* ============================================
   KHELMUAL – Interactive Features
   Navigation, Animations, UI Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ---------- DOM References ---------- */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const modeSlider  = document.getElementById('modeSlider');
  const btnStadium  = document.getElementById('btnStadium');
  const btnVillage  = document.getElementById('btnVillage');
  const sportTabs   = document.getElementById('sportTabs');
  const scoreGrid   = document.getElementById('scoreGrid');

  /* ====================================
     1. NAVBAR – Scroll shadow
     ==================================== */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    lastScroll = y;
  }, { passive: true });

  /* ====================================
     2. HAMBURGER MENU
     ==================================== */
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  document.querySelectorAll('[data-mobile-link]').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ====================================
     3. MODE SWITCHER – Stadium / Village
     ==================================== */
  const stadiumSection = document.getElementById('stadium');
  const villageSection = document.getElementById('village');
  let currentMode = 'stadium';

  function setMode(mode) {
    currentMode = mode;
    if (mode === 'village') {
      modeSlider.classList.add('village');
      btnVillage.classList.add('active');
      btnStadium.classList.remove('active');
    } else {
      modeSlider.classList.remove('village');
      btnStadium.classList.add('active');
      btnVillage.classList.remove('active');
    }
  }

  btnStadium.addEventListener('click', () => {
    setMode('stadium');
    stadiumSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  btnVillage.addEventListener('click', () => {
    setMode('village');
    villageSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Auto-switch mode on scroll
  const modeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.id === 'stadium') setMode('stadium');
        if (entry.target.id === 'village') setMode('village');
      }
    });
  }, { threshold: 0.3 });

  modeObserver.observe(stadiumSection);
  modeObserver.observe(villageSection);

  /* ====================================
     4. SPORT TABS – Filter score cards
     ==================================== */
  if (sportTabs) {
    sportTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.sport-tab');
      if (!tab) return;

      // Update active state
      sportTabs.querySelectorAll('.sport-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const sport = tab.dataset.sport;
      const cards = scoreGrid.querySelectorAll('.score-card');

      cards.forEach((card, i) => {
        const show = sport === 'all' || card.dataset.sport === sport;
        card.style.transition = 'opacity .3s ease, transform .3s ease';
        if (show) {
          card.style.display = '';
          // Stagger animation
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 60);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  }

  /* ====================================
     5. SCROLL REVEAL – Intersection Observer
     ==================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ====================================
     6. PROGRESS BARS – Animate on scroll
     ==================================== */
  const progressBars = document.querySelectorAll('[data-width]');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width = target.getAttribute('data-width');
        setTimeout(() => {
          target.style.width = width + '%';
        }, 300);
        barObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => barObserver.observe(bar));

  /* ====================================
     7. HERO PARALLAX – Subtle depth
     ==================================== */
  const heroCards = document.querySelectorAll('.hero-card');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > window.innerHeight) return; // Skip when hero off-screen
    heroCards.forEach((card, i) => {
      const speed = 0.04 + i * 0.02;
      card.style.transform = `translateY(${-y * speed}px)`;
    });
  }, { passive: true });

  /* ====================================
     8. SCORE CARD – Live time simulation
     ==================================== */
  const liveCards = document.querySelectorAll('.score-card-live');
  setInterval(() => {
    liveCards.forEach(badge => {
      badge.style.opacity = badge.style.opacity === '0.5' ? '1' : '0.5';
    });
  }, 2000);

  /* ====================================
     9. MAP DOTS – Interactive hover glow
     ==================================== */
  const mapDots = document.querySelectorAll('.map-dot');
  mapDots.forEach(dot => {
    dot.addEventListener('mouseenter', () => {
      dot.style.background = '#fff';
      dot.style.boxShadow = '0 0 16px rgba(196,87,42,.6)';
    });
    dot.addEventListener('mouseleave', () => {
      dot.style.background = '';
      dot.style.boxShadow = '';
    });
  });

  /* ====================================
     10. SMOOTH SCROLL – Nav links
     ==================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ====================================
     11. HIGHLIGHT CARDS – Hover play animation
     ==================================== */
  const highlightCards = document.querySelectorAll('.highlight-card');
  highlightCards.forEach(card => {
    const playBtn = card.querySelector('.highlight-play');
    if (!playBtn) return;
    card.addEventListener('mouseenter', () => {
      playBtn.style.transform = 'translate(-50%,-50%) scale(1.15)';
      playBtn.style.background = 'rgba(196,87,42,.6)';
    });
    card.addEventListener('mouseleave', () => {
      playBtn.style.transform = 'translate(-50%,-50%) scale(1)';
      playBtn.style.background = 'rgba(255,255,255,.2)';
    });
  });

  /* ====================================
     12. NEWSLETTER – Simple feedback
     ==================================== */
  const nlButton = document.querySelector('.newsletter-input button');
  const nlInput  = document.querySelector('.newsletter-input input');
  if (nlButton && nlInput) {
    nlButton.addEventListener('click', () => {
      const email = nlInput.value.trim();
      if (email && email.includes('@')) {
        nlButton.textContent = '✓ Subscribed!';
        nlButton.style.background = '#2D5A3D';
        nlInput.value = '';
        setTimeout(() => {
          nlButton.textContent = 'Subscribe';
          nlButton.style.background = '';
        }, 3000);
      } else {
        nlInput.style.borderColor = '#C4572A';
        nlInput.setAttribute('placeholder', 'Enter a valid email');
        setTimeout(() => {
          nlInput.style.borderColor = '';
          nlInput.setAttribute('placeholder', 'Your email address');
        }, 2000);
      }
    });
  }

  /* ====================================
     13. STAGGERED ENTRANCE – Cards
     ==================================== */
  const staggerContainers = [
    '.village-grid',
    '.origins-grid',
    '.perf-grid',
    '.reports-grid',
    '.features-grid',
    '.mono-grid'
  ];

  staggerContainers.forEach(selector => {
    const container = document.querySelector(selector);
    if (!container) return;
    const staggerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = container.querySelectorAll('.reveal');
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 120);
          });
          staggerObserver.unobserve(container);
        }
      });
    }, { threshold: 0.1 });
    staggerObserver.observe(container);
  });

  /* ====================================
     14. ACTIVE NAV LINK – Highlight on scroll
     ==================================== */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + id ? '' : '';
          if (a.getAttribute('href') === '#' + id) {
            a.style.color = 'var(--terracotta)';
          } else {
            a.style.color = '';
          }
        });
      }
    });
  }, { threshold: 0.25, rootMargin: `-${72}px 0px -50% 0px` });

  sections.forEach(section => activeObserver.observe(section));

  /* ====================================
     15. TYPING EFFECT – Hero badge
     ==================================== */
  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    const messages = [
      'Live — 42 matches worldwide',
      'Live — Inbuan finals streaming now',
      'Live — F1 Monaco Grand Prix',
      'Live — 18 Village stories today'
    ];
    let msgIndex = 0;

    setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      heroBadge.style.opacity = '0';
      setTimeout(() => {
        heroBadge.innerHTML = `<span class="dot"></span> ${messages[msgIndex]}`;
        heroBadge.style.opacity = '1';
      }, 400);
    }, 4000);

    heroBadge.style.transition = 'opacity .4s ease';
  }

});
