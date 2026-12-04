/**
 * Pradeep S Shingri — Portfolio Interactive Engine (Vanilla ES6+)
 * Zero external libraries or frameworks. Modular, keyboard-accessible, reduced-motion aware.
 */

import {
  CONTACT_EMAIL,
  PROJECTS,
  filterProjects,
  findProjectById,
  validateContactField,
  validateContactForm,
  resolveInitialTheme,
  getNextTheme,
  computeScrollProgress,
  determineActiveSection,
  getSkillDetail,
  calculatePrintEstimate,
  getContactReadiness,
} from './src/portfolio-logic.js';

const THEME_STORAGE_KEY = 'ps-portfolio-theme';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ==========================================================================
   1. Custom Theme-Reactive Inline SVG Project Previews (Zero External Links)
   ========================================================================== */

function getProjectPreviewSvg(projectId) {
  switch (projectId) {
    case 'smartprint-printease':
      return `
        <svg class="project-preview-svg" viewBox="0 0 640 380" role="img" aria-label="SmartPrint PrintEase student ordering and admin pricing dashboard preview">
          <defs>
            <linearGradient id="sp-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.92" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="640" height="380" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1" />
          <!-- Top Application Bar -->
          <line x1="0" y1="48" x2="640" y2="48" stroke="var(--border-hairline)" stroke-width="1" />
          <text x="24" y="29" fill="var(--text-primary)" font-family="Syne, sans-serif" font-size="14" font-weight="700">SmartPrint · PrintEase</text>
          <text x="478" y="29" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11">Campus Queue v1</text>

          <!-- Left Column: Student PDF Upload & Print Settings -->
          <rect x="24" y="70" width="320" height="122" rx="8" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-dasharray="5 4" />
          <text x="44" y="102" fill="var(--text-primary)" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">CS_Lab_Record_Final.pdf</text>
          <text x="44" y="124" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11">24 Pages · A4 · Double-Sided · B&amp;W</text>
          <rect x="44" y="146" width="128" height="28" rx="5" fill="url(#sp-accent)" />
          <text x="64" y="164" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Place Print Order</text>
          <text x="192" y="164" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">Total: ₹48.00</text>

          <!-- Bottom Left: Live Cost Breakdown -->
          <rect x="24" y="210" width="320" height="142" rx="8" fill="var(--bg-alt)" stroke="var(--border-hairline)" />
          <text x="42" y="238" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">ADMIN RATE CONFIGURATION</text>
          <line x1="42" y1="252" x2="326" y2="252" stroke="var(--border-hairline)" />
          <text x="42" y="278" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Black &amp; White (Duplex)</text>
          <text x="276" y="278" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">₹2 / pg</text>
          <text x="42" y="306" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Color Sheet (Single)</text>
          <text x="276" y="306" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">₹8 / pg</text>
          <text x="42" y="334" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Spiral Binding</text>
          <text x="276" y="334" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">₹30</text>

          <!-- Right Column: Live Print Queue -->
          <rect x="364" y="70" width="252" height="282" rx="8" fill="var(--bg-alt)" stroke="var(--border-hairline)" />
          <text x="384" y="98" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">ACTIVE PRINT QUEUE</text>
          <line x1="384" y1="112" x2="596" y2="112" stroke="var(--border-hairline)" />

          <text x="384" y="140" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">#PR-104</text>
          <text x="530" y="140" fill="var(--status-success)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Ready</text>
          <text x="384" y="159" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">OS_Unit3_Notes.pdf · 18 pg</text>
          <line x1="384" y1="176" x2="596" y2="176" stroke="var(--border-hairline)" />

          <text x="384" y="204" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">#PR-105</text>
          <text x="518" y="204" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Printing</text>
          <text x="384" y="223" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">CS_Lab_Record_Final.pdf · 24 pg</text>
          <rect x="384" y="236" width="212" height="4" rx="2" fill="var(--border-hairline)" />
          <rect x="384" y="236" width="142" height="4" rx="2" fill="var(--accent)" />
          <line x1="384" y1="258" x2="596" y2="258" stroke="var(--border-hairline)" />

          <text x="384" y="286" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">#PR-106</text>
          <text x="520" y="286" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Queued</text>
          <text x="384" y="305" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">DBMS_Project_Report.pdf · 42 pg</text>
        </svg>
      `;

    case 'algotrace-benchmark':
      return `
        <svg class="project-preview-svg" viewBox="0 0 640 340" role="img" aria-label="AlgoTrace C++ and Python runtime benchmark chart preview">
          <rect width="640" height="340" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1" />
          <line x1="0" y1="46" x2="640" y2="46" stroke="var(--border-hairline)" />
          <text x="24" y="28" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">algotrace --suite sorting --n 100000</text>

          <!-- Chart Axes -->
          <line x1="76" y1="276" x2="596" y2="276" stroke="var(--border-strong)" />
          <line x1="76" y1="80" x2="76" y2="276" stroke="var(--border-strong)" />
          <line x1="76" y1="145" x2="596" y2="145" stroke="var(--border-hairline)" stroke-dasharray="4 4" />
          <line x1="76" y1="210" x2="596" y2="210" stroke="var(--border-hairline)" stroke-dasharray="4 4" />

          <!-- Bars -->
          <rect x="122" y="218" width="56" height="58" rx="4" fill="var(--accent)" />
          <text x="122" y="206" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11">14.2 ms</text>
          <text x="126" y="298" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">C++ Quick</text>

          <rect x="242" y="194" width="56" height="82" rx="4" fill="var(--text-secondary)" opacity="0.6" />
          <text x="242" y="182" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11">21.8 ms</text>
          <text x="244" y="298" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">C Merge</text>

          <rect x="362" y="164" width="56" height="112" rx="4" fill="var(--text-secondary)" opacity="0.4" />
          <text x="362" y="152" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11">31.4 ms</text>
          <text x="366" y="298" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">C++ Heap</text>

          <rect x="482" y="106" width="56" height="170" rx="4" fill="var(--text-muted)" opacity="0.32" />
          <text x="480" y="94" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11">68.9 ms</text>
          <text x="478" y="298" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">Py Timsort</text>
        </svg>
      `;

    case 'campusflow-uikit':
      return `
        <svg class="project-preview-svg" viewBox="0 0 640 340" role="img" aria-label="CampusFlow accessible UI token and responsive grid system preview">
          <rect width="640" height="340" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1" />
          <text x="28" y="42" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11">TYPE SCALE · CONTRAST · SPACING</text>

          <!-- Typography specimen -->
          <text x="28" y="104" fill="var(--text-primary)" font-family="Syne, sans-serif" font-size="34" font-weight="700">Aa Bb 0123</text>
          <text x="28" y="132" fill="var(--text-secondary)" font-family="Plus Jakarta Sans, sans-serif" font-size="13">Fluid clamp() hierarchy engineered for desktop and 390px viewports.</text>

          <!-- Color swatches -->
          <rect x="28" y="164" width="132" height="72" rx="8" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
          <text x="42" y="220" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="11">#08080A</text>

          <rect x="176" y="164" width="132" height="72" rx="8" fill="var(--bg-alt)" stroke="var(--border-strong)" />
          <text x="190" y="220" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="11">#121216</text>

          <rect x="324" y="164" width="132" height="72" rx="8" fill="var(--accent)" />
          <text x="338" y="220" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11">#E11D48</text>

          <rect x="472" y="164" width="140" height="72" rx="8" fill="var(--text-primary)" />
          <text x="486" y="220" fill="var(--bg-canvas)" font-family="JetBrains Mono, monospace" font-size="11">AA 14.8:1</text>

          <!-- Component strip -->
          <rect x="28" y="260" width="142" height="42" rx="6" fill="var(--accent)" />
          <text x="58" y="285" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Primary Action</text>

          <rect x="186" y="260" width="216" height="42" rx="6" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
          <text x="202" y="285" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Accessible text input...</text>

          <rect x="418" y="260" width="194" height="42" rx="6" fill="var(--bg-alt)" stroke="var(--border-hairline)" />
          <text x="444" y="285" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">Focus Ring: 2px</text>
        </svg>
      `;

    default:
      return `
        <svg class="project-preview-svg" viewBox="0 0 640 340" role="img" aria-label="PyNote Python CLI study organizer terminal output preview">
          <rect width="640" height="340" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1" />
          <line x1="0" y1="44" x2="640" y2="44" stroke="var(--border-hairline)" />
          <text x="24" y="27" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="12">pynote · local study index</text>

          <text x="28" y="88" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="13">$ pynote search "binary tree"</text>
          <text x="28" y="122" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="12">Matched 3 notes in 11ms (offline index)</text>

          <line x1="28" y1="142" x2="612" y2="142" stroke="var(--border-hairline)" />
          <text x="28" y="174" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">01  dsa/bst_traversal.md      · Inorder, Preorder, Postorder</text>
          <text x="28" y="210" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">02  cpp/avl_rotations.cpp     · Height-balanced tree rotations</text>
          <text x="28" y="246" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="12">03  exams/sem4_checklist.md   · Complexity table &amp; lab viva</text>
          <line x1="28" y1="274" x2="612" y2="274" stroke="var(--border-hairline)" />
          <text x="28" y="304" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11">Stdlib only · Zero cloud lock-in · Exportable Markdown</text>
        </svg>
      `;
  }
}

/* ==========================================================================
   2. Theme Persistence (localStorage + ARIA Sync)
   ========================================================================== */

function initThemeController() {
  const toggleBtn = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let stored = null;
  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }

  let currentTheme = resolveInitialTheme(stored, false);

  function applyTheme(theme, persist = false) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#fafafa' : '#08080a');
    }
    if (toggleBtn) {
      const next = getNextTheme(theme);
      toggleBtn.setAttribute('aria-label', `Switch to ${next} theme`);
      toggleBtn.setAttribute('aria-pressed', String(theme === 'light'));
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore storage write errors in restricted privacy contexts
      }
    }
  }

  applyTheme(currentTheme, false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const nextTheme = getNextTheme(currentTheme);
      applyTheme(nextTheme, true);
    });
  }
}

/* ==========================================================================
   3. Toast Notifications
   ========================================================================== */

function showToast(message, variant = 'success') {
  const region = document.getElementById('toast-region');
  if (!region) return;

  // Keep a single clean toast visible so notifications never stack over page content
  region.innerHTML = '';

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.setAttribute('role', 'status');

  const label = variant === 'error' ? 'Check form' : 'Done';

  toast.innerHTML = `
    <p><span class="toast__kind">${label}</span>${escapeHtml(message)}</p>
    <button type="button" class="toast__close" aria-label="Dismiss notification">&times;</button>
  `;

  const removeToast = () => {
    if (toast.isConnected) {
      toast.remove();
    }
  };

  toast.querySelector('.toast__close')?.addEventListener('click', removeToast);
  region.appendChild(toast);

  window.setTimeout(removeToast, 3600);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   4. Scroll Progress Bar & Active Navigation Spy
   ========================================================================== */

function initScrollTracking() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const sectionIds = navLinks.map((link) => link.getAttribute('data-nav-link')).filter(Boolean);

  let rafPending = false;

  function updateOnScroll() {
    rafPending = false;

    const scrollY = window.scrollY || window.pageYOffset;
    const progress = computeScrollProgress(
      scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight
    );

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }

    const metrics = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        return el ? { id, top: el.offsetTop } : null;
      })
      .filter(Boolean);

    const activeId = determineActiveSection(metrics, scrollY, 160);
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute('data-nav-link') === activeId && scrollY > 120;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function requestUpdate() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateOnScroll();
}

/* ==========================================================================
   5. Mobile Navigation Drawer
   ========================================================================== */

function initMobileDrawer() {
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = Array.from(document.querySelectorAll('[data-drawer-link]'));

  if (!toggleBtn || !drawer || !backdrop) return;

  function setDrawerOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

    if (open) {
      backdrop.hidden = false;
      window.requestAnimationFrame(() => backdrop.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    } else {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          backdrop.hidden = true;
        }
      }, 240);
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setDrawerOpen(!isOpen);
  });

  closeBtn?.addEventListener('click', () => {
    setDrawerOpen(false);
    toggleBtn.focus();
  });

  backdrop.addEventListener('click', () => setDrawerOpen(false));

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      toggleBtn.focus();
    }
  });
}

/* ==========================================================================
   6. Subtle Interactive Hero Canvas (Low-CPU, Pauses Offscreen & Reduced Motion)
   ========================================================================== */

function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const heroSection = document.getElementById('hero');
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let points = [];
  let pointer = { x: -999, y: -999, active: false };
  let isVisible = true;
  let rafId = null;
  let phase = 0;

  function buildGrid() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = heroSection.getBoundingClientRect();
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(320, Math.floor(rect.height));

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const spacing = width < 768 ? 64 : 74;
    points = [];
    let seed = 0;
    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        seed += 0.65;
        points.push({ baseX: x, baseY: y, x, y, phase: seed });
      }
    }
    drawFrame();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(9, 9, 11, 0.14)' : 'rgba(245, 245, 247, 0.15)';
    const accentDot = isLight ? 'rgba(190, 18, 60, 0.52)' : 'rgba(244, 63, 94, 0.62)';
    const lineRgb = isLight ? '190, 18, 60' : '225, 29, 72';
    const influenceRadius = 185;
    const nearby = [];

    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      let targetX = pt.baseX;
      let targetY = pt.baseY;
      let distRatio = 0;

      if (!prefersReducedMotion.matches) {
        // Subtle fluid wave drift
        targetX += Math.cos(phase + pt.phase) * 3.2;
        targetY += Math.sin(phase * 0.85 + pt.phase) * 3.2;

        if (pointer.active) {
          const vx = targetX - pointer.x;
          const vy = targetY - pointer.y;
          const dist = Math.hypot(vx, vy);
          if (dist < influenceRadius && dist > 0.1) {
            distRatio = 1 - dist / influenceRadius;
            const push = distRatio * 14;
            targetX += (vx / dist) * push;
            targetY += (vy / dist) * push;
            nearby.push({ x: pt.x, y: pt.y, ratio: distRatio });
          }
        }
      }

      pt.x += (targetX - pt.x) * 0.14;
      pt.y += (targetY - pt.y) * 0.14;

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, distRatio > 0.12 ? 2.1 : 1.2, 0, Math.PI * 2);
      ctx.fillStyle = distRatio > 0.12 ? accentDot : dotColor;
      ctx.fill();
    }

    // Dynamic crimson constellation threads around pointer
    if (nearby.length > 1 && !prefersReducedMotion.matches) {
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nearby.length; i++) {
        for (let j = i + 1; j < nearby.length; j++) {
          const d = Math.hypot(nearby[i].x - nearby[j].x, nearby[i].y - nearby[j].y);
          if (d < 105) {
            const alpha = Math.min(nearby[i].ratio, nearby[j].ratio) * (1 - d / 105) * 0.45;
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(nearby[i].x, nearby[i].y);
            ctx.lineTo(nearby[j].x, nearby[j].y);
            ctx.stroke();
          }
        }
      }
    }
  }

  let lastFrameTime = 0;
  function tick(now) {
    if (!isVisible || prefersReducedMotion.matches) {
      rafId = null;
      return;
    }
    if (now - lastFrameTime >= 32) {
      lastFrameTime = now;
      phase += 0.025;
      drawFrame();
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!rafId && isVisible && !prefersReducedMotion.matches) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  heroSection.addEventListener(
    'pointermove',
    (event) => {
      if (prefersReducedMotion.matches) return;
      const rect = heroSection.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      startLoop();
    },
    { passive: true }
  );

  heroSection.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          drawFrame();
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }

  const themeObserver = new MutationObserver(() => drawFrame());
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  window.addEventListener('resize', buildGrid, { passive: true });
  buildGrid();
  startLoop();
}

/* ==========================================================================
   7. Portrait Resilient Fallback
   ========================================================================== */

function initPortraitFallback() {
  const img = document.querySelector('.hero-portrait-img');
  const fallback = document.querySelector('.hero-portrait-fallback');
  if (!img || !fallback) return;

  const activateFallback = () => {
    img.hidden = true;
    fallback.hidden = false;
  };

  img.addEventListener('error', activateFallback);
  if (img.complete && img.naturalWidth === 0) {
    activateFallback();
  }
}

/* ==========================================================================
   8. Staggered Scroll-Reveal via IntersectionObserver
   ========================================================================== */

function initScrollReveal() {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    return;
  }

  document.documentElement.classList.add('js-reveal');
  const elements = Array.from(document.querySelectorAll('.reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      let batchIndex = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Math.min(batchIndex * 65, 220);
          entry.target.style.setProperty('--reveal-delay', `${delay}ms`);
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
          batchIndex += 1;
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   9. Subtle Magnetic Hover Effect on Primary CTAs
   ========================================================================== */

function initMagneticButtons() {
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!finePointer || prefersReducedMotion.matches) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (event) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.14;
      const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   10. Featured Projects Rendering, Category Filter & Case Study Modal
   ========================================================================== */

let openCaseStudyModal = null;

function initProjectsAndModal() {
  const grid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('project-filters');
  const filterIndicator = document.getElementById('filter-indicator');
  const filterTabs = Array.from(document.querySelectorAll('#project-filters [data-filter]'));
  const countEl = document.getElementById('projects-count');
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');

  if (!grid || !modal) return;

  let activeCategory = 'all';
  let lastTriggerEl = null;

  function syncFilterIndicator(activeTab) {
    if (!filterBar || !filterIndicator || !activeTab) return;
    const barRect = filterBar.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    // Only use sliding pill when tabs sit on a single row
    const wrapped = tabRect.top - barRect.top > 12;
    if (wrapped || tabRect.width === 0) {
      filterBar.classList.remove('has-sliding-indicator');
      filterIndicator.classList.remove('is-ready');
      return;
    }
    filterBar.classList.add('has-sliding-indicator');
    filterIndicator.style.width = `${tabRect.width}px`;
    filterIndicator.style.transform = `translate3d(${(tabRect.left - barRect.left).toFixed(1)}px, 0, 0)`;
    filterIndicator.classList.add('is-ready');
  }

  function renderProjects(category, animate = false) {
    activeCategory = category;
    const items = filterProjects(PROJECTS, category);

    if (countEl) {
      const word = items.length === 1 ? 'project' : 'projects';
      countEl.textContent = `Showing ${items.length} of ${PROJECTS.length} ${word} · Click any build for full case study`;
    }

    if (items.length === 0) {
      grid.innerHTML = `<div class="projects-empty"><p>No projects in this category yet.</p></div>`;
      return;
    }

    grid.innerHTML = items
      .map((project, idx) => {
        const isWide = project.featured && (category === 'all' || items.length === 1);
        const stackLine = project.stack.join(' · ');

        return `
          <article class="project-card ${isWide ? 'project-card--featured' : ''} ${animate ? 'is-entering' : ''}" data-project-id="${escapeHtml(project.id)}" style="--card-index: ${idx}">
            <div class="project-card__media">
              ${getProjectPreviewSvg(project.id)}
            </div>
            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-card__meta-cat">${escapeHtml(project.categoryLabel)}</span>
                <span aria-hidden="true">&middot;</span>
                <span class="tabular-nums">${escapeHtml(project.year)}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${escapeHtml(project.role)}</span>
              </div>
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__desc">${escapeHtml(project.summary)}</p>
              <p class="project-card__stack">${escapeHtml(stackLine)}</p>
              <div class="project-card__actions">
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-open-case-study="${escapeHtml(project.id)}"
                >
                  Read Case Study
                </button>
                <div class="project-card__links">
                  <a href="${escapeHtml(project.liveUrl)}" class="text-link" data-project-discuss="${escapeHtml(project.title)}">
                    Live Demo Info
                  </a>
                  <a
                    href="${escapeHtml(project.repoUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-link"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openCaseStudy(projectId, triggerEl) {
    const project = findProjectById(PROJECTS, projectId);
    if (!project) return;

    lastTriggerEl = triggerEl || null;

    document.getElementById('modal-meta').textContent = `${project.categoryLabel} · ${project.year} · ${project.role}`;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-preview').innerHTML = getProjectPreviewSvg(project.id);
    document.getElementById('modal-overview').textContent = project.caseStudy.overview;
    document.getElementById('modal-stack').textContent = project.stack.join(' · ');

    document.getElementById('modal-metrics').innerHTML = project.metrics
      .map(
        (m) => `
          <div class="case-modal__metric">
            <dt>${escapeHtml(m.label)}</dt>
            <dd>${escapeHtml(m.value)}</dd>
          </div>
        `
      )
      .join('');

    document.getElementById('modal-challenges').innerHTML = project.caseStudy.challenges
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    document.getElementById('modal-solution').innerHTML = project.caseStudy.solution
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    document.getElementById('modal-outcomes').innerHTML = project.caseStudy.outcomes
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const liveLink = document.getElementById('modal-live-link');
    const repoLink = document.getElementById('modal-repo-link');
    if (liveLink) {
      liveLink.setAttribute('href', project.liveUrl);
      liveLink.dataset.projectDiscuss = project.title;
    }
    if (repoLink) {
      repoLink.setAttribute('href', project.repoUrl);
    }

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  openCaseStudyModal = openCaseStudy;

  function closeCaseStudy() {
    if (modal.open) {
      if (typeof modal.close === 'function') {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
    }
    document.body.style.overflow = '';
    lastTriggerEl?.focus();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextFilter = tab.getAttribute('data-filter') || 'all';
      if (nextFilter === activeCategory) return;

      filterTabs.forEach((btn) => {
        const isSelected = btn === tab;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });

      syncFilterIndicator(tab);
      renderProjects(nextFilter, true);
    });
  });

  grid.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-open-case-study]');
    if (openBtn) {
      openCaseStudy(openBtn.getAttribute('data-open-case-study'), openBtn);
      return;
    }

    const discussLink = event.target.closest('[data-project-discuss]');
    if (discussLink) {
      prefillContactSubject(`Inquiry about ${discussLink.getAttribute('data-project-discuss')}`);
    }
  });

  document.getElementById('sp-open-case-from-lab')?.addEventListener('click', (event) => {
    openCaseStudy('smartprint-printease', event.currentTarget);
  });

  document.getElementById('modal-live-link')?.addEventListener('click', (event) => {
    const title = event.currentTarget.dataset.projectDiscuss;
    closeCaseStudy();
    if (title) {
      prefillContactSubject(`Inquiry about ${title}`);
    }
  });

  modalCloseBtn?.addEventListener('click', closeCaseStudy);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeCaseStudy();
    }
  });

  modal.addEventListener('cancel', () => {
    document.body.style.overflow = '';
  });

  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
  });

  renderProjects('all', false);
  window.requestAnimationFrame(() => {
    syncFilterIndicator(filterTabs.find((t) => t.classList.contains('is-active')));
  });
  window.addEventListener(
    'resize',
    () => syncFilterIndicator(filterTabs.find((t) => t.classList.contains('is-active'))),
    { passive: true }
  );
}

function prefillContactSubject(subjectText) {
  const subjectInput = document.getElementById('contact-subject');
  if (subjectInput && !subjectInput.value.trim()) {
    subjectInput.value = subjectText;
    subjectInput.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

/* ==========================================================================
   11. Contact Form Real-Time Validation & Copy Email
   ========================================================================== */

function initContactSection() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const resumeLink = document.getElementById('request-resume-link');
  const form = document.getElementById('contact-form');
  const confirmation = document.getElementById('form-confirmation');
  const confirmationSummary = document.getElementById('form-confirmation-summary');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  let copyTimeout = null;

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = CONTACT_EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        helper.remove();
      }

      copyLabel.textContent = copied ? 'Copied!' : CONTACT_EMAIL;
      copyBtn.setAttribute('aria-label', copied ? 'Email copied to clipboard' : `Email: ${CONTACT_EMAIL}`);
      showToast(
        copied ? `Copied ${CONTACT_EMAIL} to clipboard.` : `Direct email: ${CONTACT_EMAIL}`,
        'success'
      );

      window.clearTimeout(copyTimeout);
      copyTimeout = window.setTimeout(() => {
        copyLabel.textContent = 'Copy Email';
        copyBtn.setAttribute('aria-label', `Copy email address ${CONTACT_EMAIL}`);
      }, 2400);
    });
  }

  resumeLink?.addEventListener('click', () => {
    prefillContactSubject('Resume PDF Request');
  });

  if (!form) return;

  const fieldNames = ['name', 'email', 'subject', 'message'];
  const inputs = Object.fromEntries(
    fieldNames.map((name) => [name, form.querySelector(`[name="${name}"]`)])
  );
  const errors = Object.fromEntries(
    fieldNames.map((name) => [name, document.getElementById(`error-${name}`)])
  );
  const readinessCount = document.getElementById('form-readiness-count');
  const readinessFill = document.getElementById('form-readiness-fill');
  const messageCharCount = document.getElementById('message-char-count');

  function syncFormReadiness() {
    const values = {
      name: inputs.name?.value ?? '',
      email: inputs.email?.value ?? '',
      subject: inputs.subject?.value ?? '',
      message: inputs.message?.value ?? '',
    };
    const readiness = getContactReadiness(values);

    if (readinessCount) {
      readinessCount.textContent = readiness.allReady
        ? '4 of 4 fields ready to send'
        : `${readiness.readyCount} of ${readiness.totalCount} fields ready`;
      readinessCount.classList.toggle('is-complete', readiness.allReady);
    }
    if (readinessFill) {
      readinessFill.style.transform = `scaleX(${(readiness.readyCount / readiness.totalCount).toFixed(2)})`;
      readinessFill.classList.toggle('is-complete', readiness.allReady);
    }
    if (messageCharCount) {
      const len = values.message.trim().length;
      messageCharCount.textContent =
        len >= 15 ? `${len} / 2000 · ready` : `${len} / 2000 · min 15 chars`;
    }
  }

  function renderFieldError(name, message) {
    const input = inputs[name];
    const errorEl = errors[name];
    if (!input || !errorEl) return;

    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  fieldNames.forEach((name) => {
    const input = inputs[name];
    if (!input) return;

    input.addEventListener('blur', () => {
      renderFieldError(name, validateContactField(name, input.value));
      syncFormReadiness();
    });

    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        renderFieldError(name, validateContactField(name, input.value));
      }
      syncFormReadiness();
    });
  });

  syncFormReadiness();

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const payload = {
      name: inputs.name?.value ?? '',
      email: inputs.email?.value ?? '',
      subject: inputs.subject?.value ?? '',
      message: inputs.message?.value ?? '',
    };

    const result = validateContactForm(payload);

    fieldNames.forEach((name) => {
      renderFieldError(name, result.errors[name] || '');
    });

    if (!result.valid) {
      const firstInvalid = fieldNames.find((name) => result.errors[name]);
      inputs[firstInvalid]?.focus();
      showToast('Please review the highlighted fields before sending.', 'error');
      return;
    }

    if (confirmation && confirmationSummary) {
      confirmationSummary.textContent = `Thanks, ${payload.name.trim()}. Your note about "${payload.subject.trim()}" from ${payload.email.trim()} has been logged for follow-up.`;
      confirmation.hidden = false;
    }

    form.reset();
    fieldNames.forEach((name) => renderFieldError(name, ''));
    syncFormReadiness();
    showToast('Message validated and ready—thank you for reaching out!', 'success');
  });

  sendAnotherBtn?.addEventListener('click', () => {
    if (confirmation) confirmation.hidden = true;
    inputs.name?.focus();
  });
}

/* ==========================================================================
   12. Pointer-Tracked Surface Sheen & 3D Portrait Micro-Tilt
   ========================================================================== */

function initSurfaceDynamics() {
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!finePointer || prefersReducedMotion.matches) return;

  document.addEventListener(
    'pointermove',
    (event) => {
      const card = event.target.closest('[data-spotlight-card], .project-card');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--spot-y', `${(event.clientY - rect.top).toFixed(1)}px`);
      }
    },
    { passive: true }
  );

  const tiltCard = document.querySelector('[data-tilt-card]');
  if (tiltCard) {
    tiltCard.addEventListener(
      'pointermove',
      (event) => {
        const rect = tiltCard.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (relX * 6).toFixed(2);
        const rotateX = (-relY * 5).toFixed(2);
        tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      },
      { passive: true }
    );

    tiltCard.addEventListener('pointerleave', () => {
      tiltCard.style.transform = '';
    });
  }
}

/* ==========================================================================
   13. Interactive Skill Explorer (Bento Grid Context Guide)
   ========================================================================== */

function initSkillExplorer() {
  const triggers = Array.from(document.querySelectorAll('.skill-trigger[data-skill]'));
  const titleEl = document.getElementById('skill-spotlight-title');
  const descEl = document.getElementById('skill-spotlight-desc');
  const appliedEl = document.getElementById('skill-spotlight-applied');
  const ctaBtn = document.getElementById('skill-spotlight-cta');

  if (triggers.length === 0 || !titleEl || !descEl || !appliedEl) return;

  function selectSkill(skillId) {
    const detail = getSkillDetail(skillId);

    triggers.forEach((btn) => {
      const isMatch = btn.getAttribute('data-skill') === detail.id;
      btn.classList.toggle('is-selected', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    titleEl.textContent = `${detail.name} — ${detail.level}`;
    descEl.textContent = detail.summary;
    appliedEl.textContent = `Applied in: ${detail.appliedIn}`;
    if (ctaBtn) {
      ctaBtn.setAttribute('data-spotlight-project', detail.projectId);
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectSkill(btn.getAttribute('data-skill'));
    });
  });

  ctaBtn?.addEventListener('click', () => {
    const projectId = ctaBtn.getAttribute('data-spotlight-project');
    if (projectId && typeof openCaseStudyModal === 'function') {
      openCaseStudyModal(projectId, ctaBtn);
    }
  });

  selectSkill('python');
}

/* ==========================================================================
   14. SmartPrint – PrintEase Interactive Live Estimator & Queue Simulator
   ========================================================================== */

function initSmartPrintLab() {
  const pagesInput = document.getElementById('sp-pages');
  const pagesOutput = document.getElementById('sp-pages-value');
  const copiesDec = document.getElementById('sp-copies-dec');
  const copiesInc = document.getElementById('sp-copies-inc');
  const copiesValue = document.getElementById('sp-copies-value');
  const modeBtns = Array.from(document.querySelectorAll('[data-sp-mode]'));
  const duplexBtns = Array.from(document.querySelectorAll('[data-sp-duplex]'));
  const bindingBtns = Array.from(document.querySelectorAll('[data-sp-binding]'));
  const totalDisplay = document.getElementById('sp-total-display');
  const sheetsDisplay = document.getElementById('sp-sheets-display');
  const formulaDisplay = document.getElementById('sp-formula-display');
  const placeOrderBtn = document.getElementById('sp-place-order');
  const queueList = document.getElementById('sp-queue-list');
  const queueCount = document.getElementById('sp-queue-count');

  if (!pagesInput || !totalDisplay || !queueList) return;

  const state = {
    pages: 24,
    copies: 1,
    colorMode: 'bw',
    duplex: true,
    binding: 'none',
    nextOrderNum: 107,
  };

  let queueJobs = [
    { id: '#PR-104', desc: 'OS_Unit3_Notes.pdf · 18 pg · B&W', total: '₹30.60', status: 'Ready' },
    { id: '#PR-105', desc: 'CS_Lab_Record.pdf · 24 pg · Duplex', total: '₹40.80', status: 'Printing' },
    { id: '#PR-106', desc: 'DBMS_Report.pdf · 42 pg · Spiral', total: '₹101.40', status: 'Queued' },
  ];

  function renderEstimate() {
    const est = calculatePrintEstimate(state);
    if (pagesOutput) {
      pagesOutput.textContent = `${est.pages} ${est.pages === 1 ? 'page' : 'pages'}`;
    }
    if (copiesValue) {
      copiesValue.textContent = String(est.copies);
    }
    totalDisplay.textContent = `₹${est.total.toFixed(2)}`;
    if (sheetsDisplay) {
      sheetsDisplay.textContent = `${est.physicalSheets} physical ${est.physicalSheets === 1 ? 'sheet' : 'sheets'}`;
    }
    if (formulaDisplay) {
      formulaDisplay.textContent = est.formula;
    }
  }

  function renderQueue() {
    if (queueCount) {
      queueCount.textContent = `${queueJobs.length} active jobs`;
    }
    queueList.innerHTML = queueJobs
      .slice(0, 4)
      .map((job) => {
        const statusClass =
          job.status === 'Ready'
            ? 'lab-queue__status--ready'
            : job.status === 'Printing'
              ? 'lab-queue__status--printing'
              : 'lab-queue__status--queued';

        return `
          <li class="lab-queue__item">
            <div class="lab-queue__job">
              <span class="lab-queue__id">${escapeHtml(job.id)} &middot; ${escapeHtml(job.total)}</span>
              <span class="lab-queue__meta">${escapeHtml(job.desc)}</span>
            </div>
            <span class="lab-queue__status ${statusClass}">${escapeHtml(job.status)}</span>
          </li>
        `;
      })
      .join('');
  }

  pagesInput.addEventListener('input', () => {
    state.pages = Number(pagesInput.value) || 1;
    renderEstimate();
  });

  copiesDec?.addEventListener('click', () => {
    state.copies = Math.max(1, state.copies - 1);
    renderEstimate();
  });

  copiesInc?.addEventListener('click', () => {
    state.copies = Math.min(20, state.copies + 1);
    renderEstimate();
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.colorMode = btn.getAttribute('data-sp-mode') || 'bw';
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderEstimate();
    });
  });

  duplexBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.duplex = btn.getAttribute('data-sp-duplex') === 'true';
      duplexBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderEstimate();
    });
  });

  bindingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.binding = btn.getAttribute('data-sp-binding') || 'none';
      bindingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderEstimate();
    });
  });

  placeOrderBtn?.addEventListener('click', () => {
    const est = calculatePrintEstimate(state);
    const orderId = `#PR-${state.nextOrderNum++}`;
    const modeLabel = est.colorMode === 'color' ? 'Color' : 'B&W';
    const sideLabel = est.duplex ? 'Duplex' : 'Single';
    const bindLabel = est.binding === 'none' ? '' : ` · ${est.binding}`;

    const newJob = {
      id: orderId,
      desc: `Student_Upload.pdf · ${est.pages} pg × ${est.copies} · ${modeLabel} ${sideLabel}${bindLabel}`,
      total: `₹${est.total.toFixed(2)}`,
      status: 'Queued',
    };

    queueJobs = [newJob, ...queueJobs];
    renderQueue();
    showToast(`Order ${orderId} added to SmartPrint queue (${newJob.total}).`, 'success');

    // Step simulated job fluidly from Queued -> Printing -> Ready
    window.setTimeout(() => {
      newJob.status = 'Printing';
      renderQueue();
    }, 1400);

    window.setTimeout(() => {
      newJob.status = 'Ready';
      renderQueue();
    }, 3200);
  });

  renderEstimate();
  renderQueue();
}

/* ==========================================================================
   15. Interactive Expandable Timeline Disclosures
   ========================================================================== */

function initInteractiveTimeline() {
  const items = Array.from(document.querySelectorAll('.timeline-item'));
  const toggleAllBtn = document.getElementById('timeline-toggle-all');
  if (items.length === 0) return;

  function setItemExpanded(item, expanded) {
    item.classList.toggle('is-expanded', expanded);
    const btn = item.querySelector('.timeline-toggle');
    if (btn) {
      btn.setAttribute('aria-expanded', String(expanded));
      const span = btn.querySelector('span');
      if (span) span.textContent = expanded ? 'Hide details' : 'Show details';
    }
  }

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    const anyExpanded = items.some((item) => item.classList.contains('is-expanded'));
    toggleAllBtn.setAttribute('aria-expanded', String(anyExpanded));
    toggleAllBtn.textContent = anyExpanded ? 'Collapse Details' : 'Expand All Details';
  }

  items.forEach((item) => {
    const btn = item.querySelector('.timeline-toggle');
    btn?.addEventListener('click', () => {
      const next = !item.classList.contains('is-expanded');
      setItemExpanded(item, next);
      syncToggleAllLabel();
    });
  });

  toggleAllBtn?.addEventListener('click', () => {
    const shouldExpand = !items.some((item) => item.classList.contains('is-expanded'));
    items.forEach((item) => setItemExpanded(item, shouldExpand));
    syncToggleAllLabel();
  });

  syncToggleAllLabel();
}

/* ==========================================================================
   16. Accessible Quick-Jump Navigation Dialog (Press 'K' or Cmd/Ctrl+K)
   ========================================================================== */

function initQuickJumpModal() {
  const dialog = document.getElementById('quick-jump-modal');
  const closeBtn = document.getElementById('quick-jump-close');
  const triggers = [
    document.getElementById('open-quick-jump-hero'),
    document.getElementById('open-quick-jump-footer'),
  ].filter(Boolean);

  if (!dialog) return;

  let lastFocus = null;

  function openQuickJump(triggerEl) {
    lastFocus = triggerEl || document.activeElement;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.querySelector('.quick-jump-item')?.focus();
  }

  function closeQuickJump() {
    if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openQuickJump(btn));
  });

  closeBtn?.addEventListener('click', closeQuickJump);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeQuickJump();
      return;
    }

    const actionBtn = event.target.closest('[data-jump-action]');
    if (!actionBtn) return;

    const action = actionBtn.getAttribute('data-jump-action') || '';
    closeQuickJump();

    if (action.startsWith('section:')) {
      const selector = action.slice('section:'.length);
      document.querySelector(selector)?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      });
    } else if (action.startsWith('case-study:')) {
      const id = action.slice('case-study:'.length);
      if (typeof openCaseStudyModal === 'function') {
        openCaseStudyModal(id, actionBtn);
      }
    } else if (action === 'toggle-theme') {
      document.getElementById('theme-toggle')?.click();
    } else if (action === 'copy-email') {
      document.getElementById('copy-email-btn')?.click();
    }
  });

  document.addEventListener('keydown', (event) => {
    const tag = event.target?.tagName?.toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || event.target?.isContentEditable;
    const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    const isBareK = !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'k';

    if (isCmdK || isBareK) {
      event.preventDefault();
      if (dialog.open) {
        closeQuickJump();
      } else {
        openQuickJump();
      }
    }
  });
}

/* ==========================================================================
   17. Footer Year & Smooth Back to Top
   ========================================================================== */

function initFooter() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });
  });
}

/* ==========================================================================
   Initialize Application
   ========================================================================== */

function bootstrapPortfolio() {
  initThemeController();
  initScrollTracking();
  initMobileDrawer();
  initHeroCanvas();
  initPortraitFallback();
  initScrollReveal();
  initMagneticButtons();
  initSurfaceDynamics();
  initProjectsAndModal();
  initSkillExplorer();
  initSmartPrintLab();
  initInteractiveTimeline();
  initContactSection();
  initQuickJumpModal();
  initFooter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPortfolio);
} else {
  bootstrapPortfolio();
}
