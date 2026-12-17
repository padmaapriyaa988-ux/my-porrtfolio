/**
 * PADMAPRIYA M — 3D INTERACTIVE PORTFOLIO
 * Reusable GSAP + ScrollTrigger + Micro-Interaction Animation Engine
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  let gsapCtx = null;

  /* ------------------------------------------------------------------------
     1. Text Splitting Helpers (Character & Word Reveals)
     ------------------------------------------------------------------------ */
  function splitCharacters(element) {
    if (!element || element.dataset.splitDone === 'true') return [];
    const text = element.textContent.trim();
    element.setAttribute('aria-label', text);
    element.innerHTML = '';
    const chars = [];
    for (const ch of text) {
      const span = document.createElement('span');
      if (ch === ' ') {
        span.className = 'char-space';
        span.innerHTML = '&nbsp;';
      } else {
        span.className = 'char-span';
        span.textContent = ch;
        chars.push(span);
      }
      span.setAttribute('aria-hidden', 'true');
      element.appendChild(span);
    }
    element.dataset.splitDone = 'true';
    return chars;
  }

  function splitWords(element) {
    if (!element || element.dataset.wordsDone === 'true') return [];
    const text = element.textContent.trim();
    const words = text.split(/\s+/);
    element.innerHTML = '';
    const spans = [];
    words.forEach((word, idx) => {
      const outer = document.createElement('span');
      outer.style.display = 'inline-block';
      outer.style.overflow = 'hidden';
      outer.style.verticalAlign = 'bottom';

      const inner = document.createElement('span');
      inner.style.display = 'inline-block';
      inner.textContent = word;
      outer.appendChild(inner);
      element.appendChild(outer);
      spans.push(inner);

      if (idx < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
    element.dataset.wordsDone = 'true';
    return spans;
  }

  /* ------------------------------------------------------------------------
     2. Text Scrambling Effect
     ------------------------------------------------------------------------ */
  function scrambleText(el) {
    if (!el || el.dataset.scrambled === 'true') return;
    el.dataset.scrambled = 'true';
    const target = el.dataset.text || el.textContent;
    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }

    const glyphPool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';
    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = target
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '/' || char === '.') return char;
          if (idx < iteration) return target[idx];
          return glyphPool[Math.floor(Math.random() * glyphPool.length)];
        })
        .join('');

      iteration += 0.65;
      if (iteration >= target.length) {
        clearInterval(interval);
        el.textContent = target;
      }
    }, 28);
  }

  /* ------------------------------------------------------------------------
     3. Animated Typewriter for Hero Designation
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    const target = document.getElementById('typedDesignation');
    if (!target) return;

    const phrases = [
      'BCA Student | Aspiring IT Professional',
      'App Developer / Python Developer Intern',
      'Python, Flask & Web Technologies Builder',
      'Problem Solver & Software Enthusiast'
    ];

    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function tick() {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        charIndex--;
        target.textContent = current.substring(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 340);
          return;
        }
        setTimeout(tick, 28);
      } else {
        charIndex++;
        target.textContent = current.substring(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 52);
      }
    }

    setTimeout(tick, 2200);
  }

  /* ------------------------------------------------------------------------
     4. Cursor Spotlight, Parallax, 3D Tilt & Magnetic Buttons
     ------------------------------------------------------------------------ */
  function initPointerEffects() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const spotlight = document.getElementById('cursorSpotlight');
    const parallaxLayers = document.querySelectorAll('.parallax-layer');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 3;
    let rafPending = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(() => {
            if (spotlight) {
              spotlight.style.setProperty('--spot-x', `${mouseX}px`);
              spotlight.style.setProperty('--spot-y', `${mouseY}px`);
            }
            const nx = (mouseX / window.innerWidth - 0.5) * 2;
            const ny = (mouseY / window.innerHeight - 0.5) * 2;
            parallaxLayers.forEach((layer) => {
              const depth = parseFloat(layer.dataset.depth || '0.15');
              const tx = -nx * depth * 36;
              const ty = -ny * depth * 36;
              layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
            });
            rafPending = false;
          });
        }
      },
      { passive: true }
    );
  }

  function initTiltCards(scope = document) {
    if (prefersReducedMotion || !hasFinePointer) return;
    const cards = scope.querySelectorAll('.tilt-card');
    cards.forEach((card) => {
      if (card.dataset.tiltBound === 'true') return;
      card.dataset.tiltBound = 'true';

      const maxTilt = parseFloat(card.dataset.tiltMax || '8');

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt;
        const ry = (px - 0.5) * maxTilt;

        card.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  function initMagneticButtons() {
    if (prefersReducedMotion || !hasFinePointer) return;
    const buttons = document.querySelectorAll('.magnetic-btn, .magnetic-target');
    buttons.forEach((btn) => {
      if (btn.dataset.magBound === 'true') return;
      btn.dataset.magBound = 'true';

      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${(relX * 0.2).toFixed(1)}px, ${(relY * 0.24).toFixed(1)}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initButtonRipples() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.ripple-btn');
      if (!btn || prefersReducedMotion) return;

      const rect = btn.getBoundingClientRect();
      const wave = document.createElement('span');
      const diameter = Math.max(rect.width, rect.height);
      wave.className = 'btn-ripple-wave';
      wave.style.width = wave.style.height = `${diameter}px`;
      wave.style.left = `${e.clientX - rect.left - diameter / 2}px`;
      wave.style.top = `${e.clientY - rect.top - diameter / 2}px`;

      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 650);
    });
  }

  /* ------------------------------------------------------------------------
     5. GSAP Core & ScrollTrigger Choreography
     ------------------------------------------------------------------------ */
  function playHeroEntrance() {
    const heroName = document.getElementById('heroName');
    const chars = splitCharacters(heroName);

    if (prefersReducedMotion || typeof gsap === 'undefined') {
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-animate', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      clearProps: 'transform,opacity'
    })
      .from(
        chars,
        {
          y: 42,
          opacity: 0,
          rotateX: -55,
          duration: 0.65,
          stagger: 0.028,
          clearProps: 'transform,opacity'
        },
        0.12
      )
      .from(
        '.hero-hologram-wrapper',
        {
          scale: 0.86,
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        },
        0.22
      )
      .from(
        '.holo-float-chip',
        {
          scale: 0.8,
          opacity: 0,
          y: 16,
          duration: 0.6,
          stagger: 0.14,
          clearProps: 'transform,opacity'
        },
        0.55
      );
  }

  function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) {
      // Fallback: ensure timeline line is visible if GSAP is disabled
      const drawLine = document.getElementById('timelineDrawLine');
      if (drawLine) drawLine.style.transform = 'scaleY(1)';
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (gsapCtx) {
      gsapCtx.revert();
    }

    gsapCtx = gsap.context(() => {
      // Top Scroll Progress Bar
      gsap.to('#scrollProgressBar', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2
        }
      });

      // Word-by-word Section Headings
      document.querySelectorAll('.word-reveal').forEach((heading) => {
        const wordSpans = splitWords(heading);
        if (!wordSpans.length) return;
        gsap.from(wordSpans, {
          yPercent: 105,
          opacity: 0,
          duration: 0.7,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Text Scrambling Section Eyebrows
      document.querySelectorAll('.scramble-text').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 93%',
          once: true,
          onEnter: () => scrambleText(el)
        });
      });

      // Generic Section Reveals
      gsap.utils.toArray('.gs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.gs-reveal-left').forEach((el) => {
        gsap.from(el, {
          x: -42,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 91%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.gs-reveal-right').forEach((el) => {
        gsap.from(el, {
          x: 42,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 91%',
            once: true
          }
        });
      });

      // Image Reveal Masks
      gsap.utils.toArray('.image-reveal-mask').forEach((mask) => {
        gsap.from(mask, {
          clipPath: 'inset(14% 0% 14% 0%)',
          opacity: 0.25,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: mask,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Staggered Education, Project, Contact Cards
      [
        { selector: '.gs-stagger-card', trigger: '#education' },
        { selector: '.gs-stagger-project', trigger: '#projectsTrack' },
        { selector: '.gs-stagger-contact', trigger: '#contactCardsGrid' }
      ].forEach((group) => {
        const items = gsap.utils.toArray(group.selector);
        if (!items.length) return;
        gsap.from(items, {
          y: 36,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group.trigger,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Experience Timeline Line Drawing + Marker Pop
      const timelineLine = document.getElementById('timelineDrawLine');
      if (timelineLine) {
        gsap.to(timelineLine, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrapper',
            start: 'top 85%',
            end: 'bottom 75%',
            scrub: 0.4
          }
        });
      }

      gsap.utils.toArray('.gs-timeline-item').forEach((item) => {
        gsap.from(item, {
          y: 36,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            once: true
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Preloader Orchestration
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const percentEl = document.getElementById('preloaderPercent');
    const barEl = document.getElementById('preloaderBar');

    if (!preloader) {
      document.body.classList.remove('is-loading');
      playHeroEntrance();
      return;
    }

    if (prefersReducedMotion) {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      playHeroEntrance();
      return;
    }

    let progress = 0;
    let dismissed = false;

    function finishPreloader() {
      if (dismissed) return;
      dismissed = true;
      if (percentEl) percentEl.textContent = '100%';
      if (barEl) barEl.style.width = '100%';

      setTimeout(() => {
        preloader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        playHeroEntrance();
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 220);
    }

    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 24) + 18;
      if (progress >= 96) {
        progress = 96;
        clearInterval(timer);
      }
      if (percentEl) percentEl.textContent = `${progress}%`;
      if (barEl) barEl.style.width = `${progress}%`;
    }, 55);

    if (document.readyState === 'complete') {
      setTimeout(() => {
        clearInterval(timer);
        finishPreloader();
      }, 360);
    } else {
      window.addEventListener(
        'load',
        () => {
          setTimeout(() => {
            clearInterval(timer);
            finishPreloader();
          }, 280);
        },
        { once: true }
      );
      // Failsafe so slow external resources never trap preloader
      setTimeout(() => {
        clearInterval(timer);
        finishPreloader();
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------------ */
  window.PortfolioAnimations = {
    initTiltCards,
    refreshScrollTriggers: () => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    },
    animateFilterTransition: (elements) => {
      if (prefersReducedMotion || typeof gsap === 'undefined' || !elements.length) return;
      gsap.fromTo(
        elements,
        { opacity: 0, y: 18, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }
      );
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initPointerEffects();
    initTiltCards();
    initMagneticButtons();
    initButtonRipples();
    initTypewriter();
    initScrollAnimations();
    initPreloader();
  });
})();
