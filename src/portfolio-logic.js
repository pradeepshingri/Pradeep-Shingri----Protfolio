/**
 * Pure portfolio domain logic and structured project catalog.
 * Decoupled from DOM APIs so core behaviors can be unit-tested deterministically.
 */

export const CONTACT_EMAIL = 'shingripradeep@gmail.com';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'web-dev', label: 'Web Dev' },
  { id: 'systems', label: 'Systems & CLI' },
  { id: 'design', label: 'UI/UX Design' },
];

export const PROJECTS = [
  {
    id: 'smartprint-printease',
    title: 'SmartPrint – PrintEase',
    category: 'web-dev',
    categoryLabel: 'Web Dev',
    year: '2026',
    role: 'Lead Developer & UI Designer',
    featured: true,
    tagline: 'College printing management system with instant PDF pricing and live order tracking.',
    summary:
      'A web-based college printing management system allowing students to upload PDF documents, configure print preferences, calculate exact costs, and place orders online while giving print-shop admins full pricing and queue control.',
    stack: ['Python', 'C', 'C++', 'HTML5', 'CSS3', 'Basic UI/UX'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
    metrics: [
      { label: 'Workflow', value: 'Online Queue' },
      { label: 'Core Modules', value: 'Student + Admin' },
      { label: 'Costing', value: 'Real-Time Calc' },
    ],
    caseStudy: {
      overview:
        'Campus print centers frequently face long physical queues, unclear per-page pricing, and manual USB file transfers during exam weeks. SmartPrint – PrintEase digitizes the entire lifecycle from PDF upload to pickup confirmation.',
      challenges: [
        'Designing an intuitive order form where students can switch between color, black-and-white, single/double-sided, and copy counts with immediate cost feedback.',
        'Structuring clean separation between student order submission and admin-side queue management, price updates, and order status transitions.',
        'Keeping the interface lightweight and fast enough to run smoothly on standard campus lab machines and budget student phones.',
      ],
      solution: [
        'Built a structured PDF submission flow with live page-cost estimation before order confirmation.',
        'Engineered an admin control panel to update per-page rates dynamically and move orders cleanly from Pending to Printing to Ready for Pickup.',
        'Applied foundational UI/UX hierarchy—clear visual grouping, readable typography, and zero clutter—to shorten order placement time.',
      ],
      outcomes: [
        'Eliminated repetitive manual USB transfers and front-desk price inquiries in prototype testing.',
        'Delivered a unified order status dashboard that keeps print queues organized during peak academic deadlines.',
        'Established a modular codebase ready for future payment gateway and campus ID integration.',
      ],
    },
  },
  {
    id: 'algotrace-benchmark',
    title: 'AlgoTrace – C++ & Python Benchmarker',
    category: 'systems',
    categoryLabel: 'Systems & CLI',
    year: '2025',
    role: 'Systems & Algorithms Author',
    featured: false,
    tagline: 'Command-line algorithm profiler comparing sorting and graph traversal runtimes.',
    summary:
      'An academic systems utility combining C++ algorithm implementations with Python timing scripts to compare runtime scaling across dataset distributions and output structured complexity reports.',
    stack: ['C++', 'C', 'Python', 'Data Structures'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
    metrics: [
      { label: 'Algorithms', value: '12+ Benchmarked' },
      { label: 'Precision', value: 'Microsecond' },
      { label: 'Output', value: 'CSV + Summary' },
    ],
    caseStudy: {
      overview:
        'Built during Computer Science coursework to bridge theoretical Big-O complexity with real-world memory and CPU performance across C, C++, and Python implementations.',
      challenges: [
        'Minimizing measurement noise across small and large input sizes from 1,000 to 500,000 elements.',
        'Presenting comparative timing results in a clean, readable tabular layout without external plotting bloat.',
      ],
      solution: [
        'Implemented iterative and recursive sorting, binary search, and shortest-path routines in clean C and C++.',
        'Wrote a Python harness that executes controlled warmup runs, aggregates median timings, and formats clean comparison tables.',
      ],
      outcomes: [
        'Demonstrated measurable cache-locality advantages of C++ contiguous structures over interpreted equivalents.',
        'Used as a repeatable lab study reference for data structures and algorithm analysis coursework.',
      ],
    },
  },
  {
    id: 'campusflow-uikit',
    title: 'CampusFlow – Student Portal UI System',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    year: '2026',
    role: 'UI/UX Designer & Frontend Developer',
    featured: false,
    tagline: 'Accessible component study and responsive wireframes for college utility apps.',
    summary:
      'A minimalist design language and responsive HTML/CSS component library crafted for student dashboards, print kiosks, and academic notice boards with strict WCAG AA legibility.',
    stack: ['Basic UI/UX', 'HTML5', 'CSS3', 'Design Tokens'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
    metrics: [
      { label: 'Contrast', value: 'WCAG AA+' },
      { label: 'Themes', value: 'Dark + Light' },
      { label: 'Footprint', value: 'Zero Frameworks' },
    ],
    caseStudy: {
      overview:
        'Many college utilities suffer from cluttered tables, inconsistent form validation, and poor mobile responsiveness. CampusFlow explores how disciplined typography and spacing make utilitarian tools effortless to use.',
      challenges: [
        'Ensuring form controls, fee tables, and order statuses remain scannable on 390px mobile screens.',
        'Supporting both high-contrast dark mode and bright daylight readability without broken contrast pairs.',
      ],
      solution: [
        'Authored a semantic CSS custom-property token sheet covering spacing, fluid clamp() typography, and neutral surfaces.',
        'Prototyped accessible form states, keyboard-focus outlines, and mobile drawer patterns using zero external UI libraries.',
      ],
      outcomes: [
        'Served as the visual and ergonomic foundation for the SmartPrint – PrintEase user interface.',
        'Achieved crisp keyboard navigation and consistent visual hierarchy across desktop and mobile breakpoints.',
      ],
    },
  },
  {
    id: 'pynote-cli',
    title: 'PyNote – Study & Snippet Organizer',
    category: 'systems',
    categoryLabel: 'Systems & CLI',
    year: '2025',
    role: 'Creator & Developer',
    featured: false,
    tagline: 'Fast Python terminal tool for organizing CS notes, lab code, and exam checklists.',
    summary:
      'A lightweight keyboard-first Python CLI utility that indexes markdown lecture notes, C/C++ lab snippets, and revision checklists by subject tag for rapid offline retrieval.',
    stack: ['Python', 'File I/O', 'CLI Design', 'Git'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
    metrics: [
      { label: 'Startup', value: '< 50ms' },
      { label: 'Storage', value: 'Local Plaintext' },
      { label: 'Dependencies', value: 'Stdlib Only' },
    ],
    caseStudy: {
      overview:
        'Created to keep semester lecture notes and C/Python lab exercises searchable directly from the terminal without heavy note-taking apps or cloud lock-in.',
      challenges: [
        'Making keyword search fast across hundreds of text files using only the Python standard library.',
        'Keeping CLI commands memorable and forgiving with helpful usage hints.',
      ],
      solution: [
        'Built an inverted keyword index serialized locally with clean JSON metadata per subject folder.',
        'Added concise subcommands for adding snippets, filtering by course code, and exporting revision summaries.',
      ],
      outcomes: [
        'Cut time spent hunting through scattered lab folders before practical exams.',
        'Zero third-party dependencies, ensuring reliable execution across Windows and Linux lab environments.',
      ],
    },
  },
];

/**
 * Filter portfolio projects by category identifier.
 * Returns all projects when category is 'all' or empty.
 */
export function filterProjects(projects, category = 'all') {
  if (!Array.isArray(projects)) {
    return [];
  }
  const normalized = String(category || 'all').trim().toLowerCase();
  if (normalized === 'all' || normalized === '') {
    return [...projects];
  }
  return projects.filter((project) => project.category === normalized);
}

/**
 * Find a single project record by its unique id.
 */
export function findProjectById(projects, id) {
  if (!Array.isArray(projects) || !id) {
    return null;
  }
  return projects.find((project) => project.id === id) || null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate an individual contact form field and return an error message or empty string.
 */
export function validateContactField(fieldName, rawValue) {
  const value = String(rawValue ?? '').trim();

  switch (fieldName) {
    case 'name':
      if (!value) return 'Please enter your name.';
      if (value.length < 2) return 'Name must be at least 2 characters.';
      if (value.length > 80) return 'Name must be 80 characters or fewer.';
      return '';

    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
      return '';

    case 'subject':
      if (!value) return 'Please add a short subject.';
      if (value.length < 3) return 'Subject must be at least 3 characters.';
      if (value.length > 120) return 'Subject must be 120 characters or fewer.';
      return '';

    case 'message':
      if (!value) return 'Please write a short message.';
      if (value.length < 15) return 'Message should be at least 15 characters so I have enough context.';
      if (value.length > 2000) return 'Message must be under 2,000 characters.';
      return '';

    default:
      return '';
  }
}

/**
 * Validate the entire contact form payload.
 * Returns { valid: boolean, errors: Record<string, string> }.
 */
export function validateContactForm(values = {}) {
  const fields = ['name', 'email', 'subject', 'message'];
  const errors = {};

  for (const field of fields) {
    const error = validateContactField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Resolve initial color theme with dark editorial mode as the default preference.
 */
export function resolveInitialTheme(storedTheme, prefersLight = false) {
  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }
  return prefersLight ? 'light' : 'dark';
}

/**
 * Return the opposite theme identifier.
 */
export function getNextTheme(currentTheme) {
  return currentTheme === 'light' ? 'dark' : 'light';
}

/**
 * Compute normalized scroll progress between 0 and 1.
 */
export function computeScrollProgress(scrollY, scrollHeight, clientHeight) {
  const scrollable = Math.max(0, Number(scrollHeight) - Number(clientHeight));
  if (scrollable <= 0) {
    return 0;
  }
  const ratio = Number(scrollY) / scrollable;
  return Math.min(1, Math.max(0, ratio));
}

/**
 * Determine which section id is currently active given ordered section top positions.
 */
export function determineActiveSection(sections, scrollPosition, headerOffset = 140) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return '';
  }
  const target = Number(scrollPosition) + Number(headerOffset);
  let activeId = sections[0].id;

  for (const section of sections) {
    if (section.top <= target) {
      activeId = section.id;
    }
  }
  return activeId;
}

/**
 * Structured skill catalog powering the interactive Skill Explorer in the Bento grid.
 */
export const SKILLS_DATA = {
  c: {
    id: 'c',
    name: 'C',
    group: 'Programming & Systems',
    level: 'Core Foundation',
    summary:
      'Strong grasp of procedural logic, pointers, arrays, memory layout, and structured file handling.',
    appliedIn: 'AlgoTrace Benchmarker & core SmartPrint backend utilities',
    projectId: 'algotrace-benchmark',
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    group: 'Programming & Systems',
    level: 'Core Foundation',
    summary:
      'Object-oriented modeling, STL containers, sorting/graph algorithms, and performance-conscious code.',
    appliedIn: 'AlgoTrace sorting suite & SmartPrint queue logic',
    projectId: 'algotrace-benchmark',
  },
  python: {
    id: 'python',
    name: 'Python',
    group: 'Programming & Systems',
    level: 'Primary Scripting & App Logic',
    summary:
      'Clean automation scripts, PDF/order workflow backend prototyping, and offline CLI tooling.',
    appliedIn: 'SmartPrint – PrintEase order engine & PyNote CLI',
    projectId: 'smartprint-printease',
  },
  dsa: {
    id: 'dsa',
    name: 'Problem Solving',
    group: 'Programming & Systems',
    level: 'Academic & Practical',
    summary:
      'Analyzing time/space complexity, trees, queues, and hashing to design predictable software.',
    appliedIn: 'Print queue ordering & algorithm runtime comparisons',
    projectId: 'algotrace-benchmark',
  },
  html5: {
    id: 'html5',
    name: 'HTML5',
    group: 'Web Engineering',
    level: 'Production Ready',
    summary:
      'Semantic landmarks, native dialogs, accessible form associations, and clean document outlines.',
    appliedIn: 'SmartPrint student portal & this portfolio architecture',
    projectId: 'smartprint-printease',
  },
  css3: {
    id: 'css3',
    name: 'CSS3',
    group: 'Web Engineering',
    level: 'Production Ready',
    summary:
      'Fluid clamp() typography, CSS Grid Bento layouts, dual-theme custom properties, and GPU transitions.',
    appliedIn: 'CampusFlow UI System & dual-theme portfolio tokens',
    projectId: 'campusflow-uikit',
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    group: 'Web Engineering',
    level: 'Interactive Frontends',
    summary:
      'Modular vanilla ES6+ state management, Canvas visuals, IntersectionObserver, and live validation.',
    appliedIn: 'SmartPrint live pricing calculator & interactive UI flows',
    projectId: 'smartprint-printease',
  },
  responsive: {
    id: 'responsive',
    name: 'Responsive Web',
    group: 'Web Engineering',
    level: 'Mobile-First',
    summary:
      'Zero-overflow layouts tested from 390px phones to 1440px widescreens with comfortable touch targets.',
    appliedIn: 'CampusFlow & student mobile print ordering screens',
    projectId: 'campusflow-uikit',
  },
  uiux: {
    id: 'uiux',
    name: 'Basic UI/UX Design',
    group: 'UI/UX & Workflow',
    level: 'Human-Centered Craft',
    summary:
      'Clear visual hierarchy, intuitive multi-step forms, and reducing cognitive friction for students.',
    appliedIn: 'SmartPrint – PrintEase student & admin workflows',
    projectId: 'smartprint-printease',
  },
  wireframing: {
    id: 'wireframing',
    name: 'Wireframing',
    group: 'UI/UX & Workflow',
    level: 'Flow Planning',
    summary:
      'Mapping end-to-end journeys before writing code so both student and admin paths stay obvious.',
    appliedIn: 'SmartPrint order lifecycle & CampusFlow layouts',
    projectId: 'campusflow-uikit',
  },
  git: {
    id: 'git',
    name: 'Git & GitHub',
    group: 'UI/UX & Workflow',
    level: 'Daily Workflow',
    summary:
      'Clean commit history, feature branching, issue tracking, and reproducible project documentation.',
    appliedIn: 'All academic repositories & versioned builds',
    projectId: 'pynote-cli',
  },
  accessibility: {
    id: 'accessibility',
    name: 'Accessibility',
    group: 'UI/UX & Workflow',
    level: 'WCAG AA Standards',
    summary:
      'Keyboard navigation, readable color contrast, live ARIA status announcements, and reduced-motion respect.',
    appliedIn: 'CampusFlow tokens & semantic portfolio components',
    projectId: 'campusflow-uikit',
  },
};

export function getSkillDetail(skillId) {
  if (!skillId || typeof skillId !== 'string') {
    return SKILLS_DATA.python;
  }
  return SKILLS_DATA[skillId.trim().toLowerCase()] || SKILLS_DATA.python;
}

/**
 * SmartPrint – PrintEase campus pricing rates (in INR).
 */
export const PRINT_RATES = {
  bwPerPage: 2,
  colorPerPage: 8,
  duplexDiscountRate: 0.15,
  bindingFees: {
    none: 0,
    staple: 5,
    spiral: 30,
  },
};

/**
 * Calculate live SmartPrint order cost and human-readable pricing breakdown.
 */
export function calculatePrintEstimate({
  pages = 12,
  copies = 1,
  colorMode = 'bw',
  duplex = true,
  binding = 'none',
} = {}) {
  const safePages = Math.min(200, Math.max(1, Math.round(Number(pages) || 1)));
  const safeCopies = Math.min(20, Math.max(1, Math.round(Number(copies) || 1)));
  const isColor = colorMode === 'color';
  const ratePerPage = isColor ? PRINT_RATES.colorPerPage : PRINT_RATES.bwPerPage;
  const bindingKey = Object.prototype.hasOwnProperty.call(PRINT_RATES.bindingFees, binding)
    ? binding
    : 'none';
  const bindingUnitFee = PRINT_RATES.bindingFees[bindingKey];

  const basePrintCost = safePages * safeCopies * ratePerPage;
  const duplexSavings = duplex && safePages >= 2
    ? Math.round(basePrintCost * PRINT_RATES.duplexDiscountRate * 100) / 100
    : 0;
  const bindingTotal = bindingUnitFee * safeCopies;
  const total = Math.round((basePrintCost - duplexSavings + bindingTotal) * 100) / 100;
  const physicalSheets = duplex ? Math.ceil(safePages / 2) * safeCopies : safePages * safeCopies;

  const modeLabel = isColor ? 'Color' : 'B&W';
  const breakdownParts = [`${safePages} pg × ${safeCopies} ${safeCopies === 1 ? 'copy' : 'copies'} × ₹${ratePerPage} (${modeLabel})`];
  if (duplexSavings > 0) {
    breakdownParts.push(`− ₹${duplexSavings.toFixed(2)} duplex savings`);
  }
  if (bindingTotal > 0) {
    const bindingLabel = bindingKey === 'spiral' ? 'Spiral' : 'Stapled';
    breakdownParts.push(`+ ₹${bindingTotal.toFixed(0)} ${bindingLabel}`);
  }

  return {
    pages: safePages,
    copies: safeCopies,
    colorMode: isColor ? 'color' : 'bw',
    duplex: Boolean(duplex),
    binding: bindingKey,
    ratePerPage,
    basePrintCost,
    duplexSavings,
    bindingTotal,
    total,
    physicalSheets,
    formula: breakdownParts.join(' '),
  };
}

/**
 * Compute live contact form readiness for instructive inline guidance.
 */
export function getContactReadiness(values = {}) {
  const fields = ['name', 'email', 'subject', 'message'];
  const status = {
    name: false,
    email: false,
    subject: false,
    message: false,
  };
  let readyCount = 0;

  for (const field of fields) {
    const ok = validateContactField(field, values[field]) === '';
    status[field] = ok;
    if (ok) readyCount += 1;
  }

  return {
    readyCount,
    totalCount: fields.length,
    allReady: readyCount === fields.length,
    status,
  };
}

