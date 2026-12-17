/**
 * PADMAPRIYA M — 3D INTERACTIVE PORTFOLIO
 * Core Interactive Logic: Navigation, Skills Matrix, Projects Gallery & Modal,
 * Clipboard Actions, Dynamic Config, and Accessibility
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Optional Portfolio Social Links Configuration
     (Leave empty unless verified public profile URLs are provided)
     ------------------------------------------------------------------------ */
  const PORTFOLIO_CONFIG = {
    email: 'padmaapriyaa988@gmail.com',
    phone: '7676379682',
    social: {
      github: '',
      linkedin: ''
    }
  };

  /* ------------------------------------------------------------------------
     Verified Skills Data Extracted Directly From Resume
     (No fabricated tools or invented proficiency percentages)
     ------------------------------------------------------------------------ */
  const SKILLS_DATA = [
    {
      name: 'Python',
      domain: 'LANGUAGE',
      categories: ['languages', 'backend'],
      categoryLabels: ['Programming Languages', 'Backend'],
      iconClass: 'fa-brands fa-python',
      context: 'Primary language used during SraAI internship & automation workflows'
    },
    {
      name: 'Java',
      domain: 'LANGUAGE',
      categories: ['languages'],
      categoryLabels: ['Programming Languages'],
      iconClass: 'fa-brands fa-java',
      context: 'Object-oriented programming & core application development'
    },
    {
      name: 'JavaScript',
      domain: 'LANGUAGE',
      categories: ['languages', 'frontend'],
      categoryLabels: ['Programming Languages', 'Frontend'],
      iconClass: 'fa-brands fa-js',
      context: 'Client-side interactivity, DOM logic & browser experiences'
    },
    {
      name: 'PHP',
      domain: 'BACKEND',
      categories: ['languages', 'backend'],
      categoryLabels: ['Programming Languages', 'Backend'],
      iconClass: 'fa-brands fa-php',
      context: 'Backend game logic & progression handling for Online Escape Room'
    },
    {
      name: 'C',
      domain: 'LANGUAGE',
      categories: ['languages'],
      categoryLabels: ['Programming Languages'],
      iconClass: 'fa-solid fa-c',
      context: 'Foundational procedural programming & memory concepts'
    },
    {
      name: 'C++',
      domain: 'LANGUAGE',
      categories: ['languages'],
      categoryLabels: ['Programming Languages'],
      iconClass: 'fa-solid fa-code',
      context: 'Structured logic, OOP concepts & data structures practice'
    },
    {
      name: 'R',
      domain: 'DATA LANG',
      categories: ['languages', 'data'],
      categoryLabels: ['Programming Languages', 'Data & Analytics'],
      iconClass: 'fa-solid fa-chart-line',
      context: 'Statistical computing & data analysis workflows'
    },
    {
      name: 'HTML5',
      domain: 'FRONTEND',
      categories: ['frontend'],
      categoryLabels: ['Frontend Technologies'],
      iconClass: 'fa-brands fa-html5',
      context: 'Semantic document structure & accessible web interfaces'
    },
    {
      name: 'CSS3',
      domain: 'FRONTEND',
      categories: ['frontend'],
      categoryLabels: ['Frontend Technologies'],
      iconClass: 'fa-brands fa-css3-alt',
      context: 'Modern responsive layouts, animations & glassmorphism styling'
    },
    {
      name: 'React',
      domain: 'FRAMEWORK',
      categories: ['frontend', 'frameworks'],
      categoryLabels: ['Frontend', 'Frameworks & Libraries'],
      iconClass: 'fa-brands fa-react',
      context: 'Modular UI components & interactive frontend architecture'
    },
    {
      name: 'Bootstrap',
      domain: 'FRAMEWORK',
      categories: ['frontend', 'frameworks'],
      categoryLabels: ['Frontend', 'Frameworks & Libraries'],
      iconClass: 'fa-brands fa-bootstrap',
      context: 'Responsive grid system & clean interface prototyping'
    },
    {
      name: 'Flask',
      domain: 'FRAMEWORK',
      categories: ['backend', 'frameworks'],
      categoryLabels: ['Backend', 'Frameworks & Libraries'],
      iconClass: 'fa-solid fa-flask',
      context: 'Python web framework powering the Invoice Data Extraction System'
    },
    {
      name: 'Node.js',
      domain: 'RUNTIME',
      categories: ['backend', 'frameworks'],
      categoryLabels: ['Backend', 'Frameworks & Libraries'],
      iconClass: 'fa-brands fa-node-js',
      context: 'JavaScript server runtime & web tooling environment'
    },
    {
      name: 'Jupyter Notebook',
      domain: 'DATA TOOL',
      categories: ['data', 'tools'],
      categoryLabels: ['Data & Analytics', 'Dev Tools'],
      iconClass: 'fa-solid fa-book-open',
      context: 'Interactive Python experimentation & notebook workflows'
    },
    {
      name: 'RStudio',
      domain: 'DATA TOOL',
      categories: ['data', 'tools'],
      categoryLabels: ['Data & Analytics', 'Dev Tools'],
      iconClass: 'fa-solid fa-chart-column',
      context: 'Dedicated IDE for R programming & analytical scripts'
    },
    {
      name: 'Visual Studio Code',
      domain: 'DEV TOOL',
      categories: ['tools'],
      categoryLabels: ['Development Tools'],
      iconClass: 'fa-solid fa-terminal',
      context: 'Primary code editor for Python, web apps & debugging'
    },
    {
      name: 'Android Studio',
      domain: 'DEV TOOL',
      categories: ['tools'],
      categoryLabels: ['Development Tools'],
      iconClass: 'fa-brands fa-android',
      context: 'Mobile app development IDE & workspace tooling'
    },
    {
      name: 'Data Structures',
      domain: 'CORE CS',
      categories: ['tools'],
      categoryLabels: ['Core Computer Science'],
      iconClass: 'fa-solid fa-diagram-project',
      context: 'Structured problem-solving & efficient data organization'
    },
    {
      name: 'Object-Oriented Programming',
      domain: 'CORE CS',
      categories: ['tools'],
      categoryLabels: ['Core Computer Science'],
      iconClass: 'fa-solid fa-cubes',
      context: 'Modular, maintainable software architecture principles'
    },
    {
      name: 'Windows',
      domain: 'OS',
      categories: ['tools'],
      categoryLabels: ['Operating Systems'],
      iconClass: 'fa-brands fa-windows',
      context: 'Primary desktop software development environment'
    },
    {
      name: 'Kali Linux',
      domain: 'OS',
      categories: ['tools'],
      categoryLabels: ['Operating Systems'],
      iconClass: 'fa-brands fa-linux',
      context: 'Linux command-line workflow & networking exploration'
    }
  ];

  /* ------------------------------------------------------------------------
     Verified Projects Data Extracted Directly From Resume
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    'invoice-extractor': {
      id: 'invoice-extractor',
      category: 'INTERNSHIP PROJECT • PYTHON & FLASK',
      title: 'Purchase Bill and Sales Invoice Data Extraction System',
      image: 'assets/images/project-invoice-system.jpg',
      summary:
        'A web-based application built during my internship at SraAI Enterprise Pvt Ltd for small businesses to process purchase bills and sales invoices and automatically retrieve relevant invoice information.',
      highlights: [
        'Processed both purchase bills and sales invoices within a unified web workflow.',
        'Built backend application routing and extraction logic using Python and Flask.',
        'Worked on the user interface using HTML5 and CSS3 for clear data presentation.',
        'Helped simplify invoice data collection and reduce manual entry overhead for small businesses.'
      ],
      architecture:
        'Client uploads or submits purchase bills and sales invoices through an HTML/CSS web interface. A Python and Flask backend processes the document payload, extracts relevant billing fields, and presents structured data back to the user.',
      technologies: ['Python', 'Flask', 'HTML5', 'CSS3'],
      availabilityLabel: 'Developed during internship at SraAI Enterprise Pvt Ltd (1 June 2026 – 30 November 2026).',
      githubUrl: '',
      liveUrl: ''
    },
    'escape-room': {
      id: 'escape-room',
      category: 'INTERACTIVE WEB GAME • FRONTEND & PHP',
      title: 'Online Escape Room Game',
      image: 'assets/images/project-escape-room.jpg',
      summary:
        'An interactive browser-based puzzle and mystery game where players inspect virtual rooms, find hidden clues, answer questions, and unlock sequential stages.',
      highlights: [
        'Created multi-stage virtual rooms with interactive puzzles and clue discovery.',
        'Designed logical challenges focused on problem-solving and decision-making.',
        'Combined responsive frontend technologies with a PHP backend to manage game progression.',
        'Delivered a smooth, engaging browser gameplay loop without requiring downloads.'
      ],
      architecture:
        'Frontend views built with HTML5, CSS3, and JavaScript present interactive rooms and clue prompts, communicating with a PHP backend that validates player answers and tracks progression across virtual rooms.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
      availabilityLabel: 'Academic interactive web project (source repository & public demo not currently hosted online).',
      githubUrl: '',
      liveUrl: ''
    }
  };

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const msgEl = document.getElementById('toastMessage');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navigation, Active Indicator & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navLinks = Array.from(document.querySelectorAll('.nav-link-item'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
    const indicator = document.getElementById('navActiveIndicator');
    const navWrap = document.querySelector('.nav-links-wrap');

    const toggleBtn = document.getElementById('mobileMenuToggle');
    const closeBtn = document.getElementById('mobileMenuClose');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('mobileDrawerBackdrop');

    function moveIndicatorTo(linkEl) {
      if (!indicator || !linkEl || !navWrap || window.innerWidth < 1200) return;
      const wrapRect = navWrap.getBoundingClientRect();
      const linkRect = linkEl.getBoundingClientRect();
      indicator.style.width = `${Math.max(20, linkRect.width - 20)}px`;
      indicator.style.transform = `translateX(${linkRect.left - wrapRect.left + 10}px)`;
      indicator.style.opacity = '1';
    }

    function setActiveSection(sectionId) {
      let activeDesktopLink = null;
      navLinks.forEach((link) => {
        const isMatch = link.dataset.section === sectionId;
        link.classList.toggle('active', isMatch);
        if (isMatch) activeDesktopLink = link;
      });
      mobileLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === sectionId);
      });
      if (activeDesktopLink) {
        moveIndicatorTo(activeDesktopLink);
      }
    }

    // Hover preview on desktop nav underline
    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => moveIndicatorTo(link));
    });
    if (navWrap) {
      navWrap.addEventListener('mouseleave', () => {
        const active = navWrap.querySelector('.nav-link-item.active');
        if (active) moveIndicatorTo(active);
      });
    }

    // Scroll header glass state
    function handleHeaderScroll() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 28);

      // Ensure last section activates when scrolled to bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact');
      }
    }
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // Section Observer for active navigation highlight
    const sections = document.querySelectorAll('.section-observer');
    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -48% 0px',
          threshold: 0
        }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    window.addEventListener('resize', () => {
      const active = document.querySelector('.nav-link-item.active');
      if (active) moveIndicatorTo(active);
    });

    // Initial underline placement after fonts settle
    setTimeout(() => {
      const active = document.querySelector('.nav-link-item.active');
      if (active) moveIndicatorTo(active);
    }, 150);

    // Mobile Drawer controls
    function setDrawerOpen(open) {
      if (!drawer || !backdrop || !toggleBtn) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.body.classList.toggle('drawer-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open && document.activeElement && drawer.contains(document.activeElement)) {
        toggleBtn.focus();
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.contains('open');
        setDrawerOpen(!isOpen);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawerOpen(false));
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Dynamic Social Links Injection (Only if configured)
     ------------------------------------------------------------------------ */
  function initOptionalSocialLinks() {
    const { github, linkedin } = PORTFOLIO_CONFIG.social;
    const heroContainer = document.getElementById('heroSocialLinks');
    const contactExtra = document.getElementById('contactExtraSocials');

    const entries = [];
    if (github && github.trim()) {
      entries.push({ label: 'GitHub', url: github.trim(), icon: 'fa-brands fa-github' });
    }
    if (linkedin && linkedin.trim()) {
      entries.push({ label: 'LinkedIn', url: linkedin.trim(), icon: 'fa-brands fa-linkedin-in' });
    }

    if (!entries.length) return;

    if (heroContainer) {
      entries.forEach((item) => {
        const a = document.createElement('a');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'social-pill magnetic-btn';
        a.setAttribute('aria-label', `${item.label} Profile`);
        a.innerHTML = `<i class="${item.icon}"></i><span>${item.label}</span>`;
        heroContainer.appendChild(a);
      });
    }

    if (contactExtra) {
      contactExtra.classList.remove('d-none');
      entries.forEach((item) => {
        const a = document.createElement('a');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn-secondary-glass btn-sm-custom magnetic-btn ripple-btn';
        a.innerHTML = `<i class="${item.icon}"></i><span>${item.label} Profile</span>`;
        contactExtra.appendChild(a);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Interactive Skills Rendering & Category Filtering
     ------------------------------------------------------------------------ */
  function initSkillsSection() {
    const grid = document.getElementById('skillsGrid');
    const filterButtons = Array.from(document.querySelectorAll('[data-skill-filter]'));
    if (!grid) return;

    // Render all skill cards cleanly
    grid.innerHTML = SKILLS_DATA.map((skill) => {
      const catList = skill.categories.join(' ');
      const catBadges = skill.categoryLabels
        .map((label) => `<span class="skill-cat-badge">${label}</span>`)
        .join('');

      return `
        <article class="skill-card tilt-card glass-panel" data-tilt-max="9" data-skill-cats="${catList}">
          <div class="tilt-glow"></div>
          <div class="skill-card-head">
            <div class="skill-icon-wrap" aria-hidden="true">
              <i class="${skill.iconClass}"></i>
            </div>
            <span class="skill-domain-tag">${skill.domain}</span>
          </div>
          <h3 class="skill-name">${skill.name}</h3>
          <p class="skill-context">${skill.context}</p>
          <div class="skill-cat-pills">${catBadges}</div>
        </article>
      `;
    }).join('');

    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.initTiltCards(grid);
    }

    const cards = Array.from(grid.querySelectorAll('.skill-card'));

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.skillFilter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        const visibleCards = [];
        cards.forEach((card) => {
          const cats = (card.dataset.skillCats || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !match);
          if (match) visibleCards.push(card);
        });

        if (window.PortfolioAnimations) {
          window.PortfolioAnimations.animateFilterTransition(visibleCards);
          window.PortfolioAnimations.refreshScrollTriggers();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Projects Filtering, Horizontal Scroll & Details Modal
     ------------------------------------------------------------------------ */
  function initProjectsSection() {
    const filterBtns = Array.from(document.querySelectorAll('[data-project-filter]'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const track = document.getElementById('projectsTrack');
    const prevBtn = document.getElementById('projectScrollPrev');
    const nextBtn = document.getElementById('projectScrollNext');

    function applyProjectFilter(filterKey) {
      filterBtns.forEach((b) => {
        const active = b.dataset.projectFilter === filterKey;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const shown = [];
      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(' ');
        const match = filterKey === 'all' || cats.includes(filterKey);
        card.classList.toggle('is-hidden', !match);
        if (match) shown.push(card);
      });

      if (window.PortfolioAnimations) {
        window.PortfolioAnimations.animateFilterTransition(shown);
        window.PortfolioAnimations.refreshScrollTriggers();
      }
      updateGalleryControlsVisibility();
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.projectFilter));
    });

    // Interactive technology tags inside cards trigger filter
    document.querySelectorAll('.tech-tag-interactive').forEach((tagBtn) => {
      tagBtn.addEventListener('click', () => {
        const targetFilter = tagBtn.dataset.tagFilter || 'all';
        applyProjectFilter(targetFilter);
      });
    });

    // Horizontal track navigation controls (shown only when horizontal overflow exists)
    const controlsWrap = document.querySelector('.gallery-nav-controls');
    function updateGalleryControlsVisibility() {
      if (!track || !controlsWrap) return;
      const canScroll = track.scrollWidth > track.clientWidth + 6;
      controlsWrap.classList.toggle('d-lg-flex', canScroll);
      controlsWrap.classList.toggle('d-lg-none', !canScroll);
    }

    if (track && prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -460, behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 460, behavior: 'smooth' });
      });
      window.addEventListener('resize', updateGalleryControlsVisibility);
      setTimeout(updateGalleryControlsVisibility, 120);
    }

    // Modal Elements
    const modal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('projectModalBackdrop');
    const modalClose = document.getElementById('projectModalClose');
    const modalImg = document.getElementById('modalProjectImage');
    const modalCat = document.getElementById('modalProjectCategory');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalSummary = document.getElementById('modalProjectSummary');
    const modalHighlights = document.getElementById('modalProjectHighlights');
    const modalArchitecture = document.getElementById('modalProjectArchitecture');
    const modalTech = document.getElementById('modalProjectTech');
    const modalLinks = document.getElementById('modalProjectLinks');

    let lastTriggerEl = null;

    function openProjectModal(projectId, triggerEl) {
      const data = PROJECTS_DATA[projectId];
      if (!data || !modal) return;

      lastTriggerEl = triggerEl || document.activeElement;

      modalImg.src = data.image;
      modalImg.alt = `${data.title} visual showcase`;
      modalCat.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalArchitecture.textContent = data.architecture;

      modalHighlights.innerHTML = data.highlights
        .map((item) => `<li>${item}</li>`)
        .join('');

      modalTech.innerHTML = data.technologies
        .map((t) => `<span class="tech-chip">${t}</span>`)
        .join('');

      // Render verified links if available, otherwise factual availability note
      let footerHtml = '';
      if (data.githubUrl) {
        footerHtml += `<a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary-glass btn-sm-custom"><i class="fa-brands fa-github"></i><span>GitHub Repository</span></a>`;
      }
      if (data.liveUrl) {
        footerHtml += `<a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-neon btn-sm-custom"><i data-lucide="external-link" class="icon-xs"></i><span>Live Demo</span></a>`;
      }
      if (!data.githubUrl && !data.liveUrl) {
        footerHtml += `<span class="project-availability-note font-mono"><i data-lucide="info" class="icon-xs text-teal"></i> ${data.availabilityLabel}</span>`;
      }
      modalLinks.innerHTML = footerHtml;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
      if (modalClose) modalClose.focus();
    }

    function closeProjectModal() {
      if (!modal || !modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    document.querySelectorAll('.view-project-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.dataset.projectId, btn);
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Copy Email & Phone Functionality
     ------------------------------------------------------------------------ */
  function initClipboardActions() {
    function fallbackCopy(text) {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      const ok = document.execCommand('copy');
      temp.remove();
      return ok;
    }

    async function copyText(text, successMsg) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          showToast(successMsg);
          return;
        }
      } catch (_) {
        // Fall through to execCommand fallback
      }

      try {
        if (fallbackCopy(text)) {
          showToast(successMsg);
          return;
        }
      } catch (_) {
        // Ignore and show manual copy fallback
      }

      showToast(`Ready to copy: ${text}`);
    }

    document.querySelectorAll('.copy-email-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = btn.dataset.copy || PORTFOLIO_CONFIG.email;
        copyText(email, `Email copied: ${email}`);
      });
    });

    document.querySelectorAll('.copy-phone-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phone = btn.dataset.copy || PORTFOLIO_CONFIG.phone;
        copyText(phone, `Phone number copied: ${phone}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Footer Year & Lucide Initialization
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initOptionalSocialLinks();
    initSkillsSection();
    initProjectsSection();
    initNavigation();
    initClipboardActions();

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.refreshScrollTriggers();
    }
  });
})();
