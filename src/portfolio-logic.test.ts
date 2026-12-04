import test from 'node:test';
import assert from 'node:assert/strict';
import {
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
} from './portfolio-logic.js';

test('filterProjects returns all projects for "all" and filters accurately by category', () => {
  const all = filterProjects(PROJECTS, 'all');
  assert.equal(all.length, PROJECTS.length);

  const webDev = filterProjects(PROJECTS, 'web-dev');
  assert.equal(webDev.length, 1);
  assert.equal(webDev[0].id, 'smartprint-printease');

  const systems = filterProjects(PROJECTS, 'systems');
  assert.equal(systems.length, 2);
  assert.ok(systems.every((item) => item.category === 'systems'));

  const design = filterProjects(PROJECTS, 'design');
  assert.equal(design.length, 1);
  assert.equal(design[0].id, 'campusflow-uikit');
});

test('findProjectById resolves flagship SmartPrint – PrintEase and handles missing ids', () => {
  const flagship = findProjectById(PROJECTS, 'smartprint-printease');
  assert.ok(flagship);
  assert.equal(flagship.title, 'SmartPrint – PrintEase');
  assert.equal(findProjectById(PROJECTS, 'unknown-project'), null);
});

test('validateContactField catches missing and malformed values', () => {
  assert.notEqual(validateContactField('name', ''), '');
  assert.notEqual(validateContactField('name', 'A'), '');
  assert.equal(validateContactField('name', 'Pradeep S Shingri'), '');

  assert.notEqual(validateContactField('email', 'not-an-email'), '');
  assert.equal(validateContactField('email', 'shingripradeep@gmail.com'), '');

  assert.notEqual(validateContactField('subject', 'Hi'), '');
  assert.equal(validateContactField('subject', 'Internship opportunity'), '');

  assert.notEqual(validateContactField('message', 'Too short'), '');
  assert.equal(
    validateContactField('message', 'Hello Pradeep, I reviewed SmartPrint and would like to discuss an internship.'),
    ''
  );
});

test('validateContactForm aggregates errors and approves complete payloads', () => {
  const invalid = validateContactForm({ name: '', email: 'bad', subject: '', message: '' });
  assert.equal(invalid.valid, false);
  assert.equal(Object.keys(invalid.errors).length, 4);

  const valid = validateContactForm({
    name: 'Aarav Kulkarni',
    email: 'aarav@example.com',
    subject: 'Frontend Internship',
    message: 'Loved the SmartPrint project architecture. Let us connect next week.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('theme helpers honor stored value and toggle deterministically', () => {
  assert.equal(resolveInitialTheme('light', false), 'light');
  assert.equal(resolveInitialTheme('dark', true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'light');
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
});

test('computeScrollProgress clamps between 0 and 1 and handles zero scroll height', () => {
  assert.equal(computeScrollProgress(0, 1000, 1000), 0);
  assert.equal(computeScrollProgress(250, 2000, 1000), 0.25);
  assert.equal(computeScrollProgress(1500, 2000, 1000), 1);
  assert.equal(computeScrollProgress(-50, 2000, 1000), 0);
});

test('determineActiveSection selects the deepest section passed by viewport offset', () => {
  const sections = [
    { id: 'hero', top: 0 },
    { id: 'about', top: 700 },
    { id: 'projects', top: 1500 },
    { id: 'contact', top: 2400 },
  ];
  assert.equal(determineActiveSection(sections, 0, 140), 'hero');
  assert.equal(determineActiveSection(sections, 600, 140), 'about');
  assert.equal(determineActiveSection(sections, 1400, 140), 'projects');
  assert.equal(determineActiveSection(sections, 2500, 140), 'contact');
});

test('calculatePrintEstimate computes B&W, Color, duplex discount, binding, and sheet count accurately', () => {
  const bwDuplex = calculatePrintEstimate({
    pages: 24,
    copies: 1,
    colorMode: 'bw',
    duplex: true,
    binding: 'none',
  });
  // 24 * 2 = 48; 15% duplex savings = 7.20 -> 40.80
  assert.equal(bwDuplex.basePrintCost, 48);
  assert.equal(bwDuplex.duplexSavings, 7.2);
  assert.equal(bwDuplex.total, 40.8);
  assert.equal(bwDuplex.physicalSheets, 12);

  const colorSpiral = calculatePrintEstimate({
    pages: 10,
    copies: 2,
    colorMode: 'color',
    duplex: false,
    binding: 'spiral',
  });
  // 10 * 2 * 8 = 160 + (30 * 2) = 220
  assert.equal(colorSpiral.total, 220);
  assert.equal(colorSpiral.physicalSheets, 20);
  assert.match(colorSpiral.formula, /Spiral/);

  // Boundary clamping
  const clamped = calculatePrintEstimate({ pages: 500, copies: 0, colorMode: 'bw', duplex: false });
  assert.equal(clamped.pages, 200);
  assert.equal(clamped.copies, 1);
});

test('getSkillDetail resolves known skills and safely falls back for unknown ids', () => {
  const py = getSkillDetail('python');
  assert.equal(py.name, 'Python');
  assert.equal(py.projectId, 'smartprint-printease');

  const fallback = getSkillDetail('non-existent');
  assert.equal(fallback.id, 'python');
});

test('getContactReadiness tracks field completion count cleanly', () => {
  const empty = getContactReadiness({ name: '', email: '', subject: '', message: '' });
  assert.equal(empty.readyCount, 0);
  assert.equal(empty.allReady, false);

  const partial = getContactReadiness({
    name: 'Pradeep',
    email: 'shingripradeep@gmail.com',
    subject: '',
    message: 'Too short',
  });
  assert.equal(partial.readyCount, 2);
  assert.equal(partial.status.name, true);
  assert.equal(partial.status.email, true);
  assert.equal(partial.status.message, false);

  const ready = getContactReadiness({
    name: 'Pradeep',
    email: 'shingripradeep@gmail.com',
    subject: 'Web Internship',
    message: 'Hello, I would like to discuss a software engineering internship.',
  });
  assert.equal(ready.readyCount, 4);
  assert.equal(ready.allReady, true);
});

