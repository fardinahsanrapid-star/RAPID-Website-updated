/**
 * RAPID static-site handoff check.
 * Verifies the real homepage loader, hero frame, local assets, and JS syntax.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const problems = [];
const warnings = [];

function read(relativePath) {
  const fullPath = path.join(root, relativePath);
  if (!fs.existsSync(fullPath)) {
    problems.push(`Missing required file: ${relativePath}`);
    return '';
  }
  return fs.readFileSync(fullPath, 'utf8');
}

function walk(directory, predicate, results = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath, predicate, results);
    else if (predicate(fullPath)) results.push(fullPath);
  }
  return results;
}

const index = read('index.html');
const homepage = read('homepage.html');
const navbar = read('navbar.html');
const heroScript = read('homepage.js');
const tickerScript = read('latest-news.js');
const tailwindCss = read('css/tailwind.css');

const requiredFiles = [
  'navbar.html',
  'homepage.html',
  'homepage.js',
  'latest-news.js',
  'development-partners.js',
  'publications-slider.js',
  'rapid-spotlight-player.js',
  'images/rapid-research-workshop-hero.jpg',
  'images/session-1.png',
  'images/workshop-1.png',
  'images/workshop-2.png',
];
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) problems.push(`Missing required file: ${file}`);
}

// Verify the dynamic homepage mounts and the source sections they receive.
const mounts = [
  ['section1-mount', 'section1'],
  ['section4-mount', 'section4'],
  ['section3-mount', 'section3'],
  ['publications-mount', 'section4-publications'],
  ['partners-mount', 'section-development-partners'],
  ['spotlight-mount', 'section-spotlight'],
];
let previousMountPosition = -1;
for (const [mountId, sectionId] of mounts) {
  const mountPosition = index.indexOf(`id="${mountId}"`);
  if (mountPosition < 0) problems.push(`Homepage mount not found: #${mountId}`);
  else if (mountPosition <= previousMountPosition) problems.push(`Homepage mount order is incorrect at #${mountId}`);
  previousMountPosition = mountPosition;
  if (!homepage.includes(`id="${sectionId}"`)) problems.push(`Homepage source section not found: #${sectionId}`);
}

// The hero uses a responsive 16:9 frame on small screens and fits the stacked
// photo + navy information panel inside the visible desktop viewport.
if (!homepage.includes('aspect-ratio: 16 / 9 !important')) problems.push('Hero photo frame is not configured for 16:9.');
if (!homepage.includes('object-fit: cover !important')) problems.push('Hero photos are not configured to fill the frame.');
if (!homepage.includes('data-rapid-photo="0"')) problems.push('Primary hero photo is missing.');
if (!heroScript.includes('"16 / 9"')) problems.push('Hero slider JavaScript does not preserve the 16:9 frame.');
if (heroScript.includes('naturalWidth / photo.naturalHeight')) problems.push('Old natural-ratio hero sizing is still active.');
if (!heroScript.includes('Math.min(...viewportCandidates)')) problems.push('Hero does not use the visible viewport height for desktop fitting.');
if (!index.includes('hero-visible-panel-fix2')) problems.push('Homepage hero script cache-buster is not updated.');

// Horizontal overflow is clipped, while the page keeps its normal vertical scroll.
if (!index.includes('rapid-horizontal-overflow-guard')) problems.push('Homepage horizontal-overflow guard is missing.');
if (!homepage.includes('overflow-x: clip !important')) problems.push('Homepage source is missing the horizontal-overflow guard.');
if (!homepage.includes('height: clamp(440px, 48vh, 490px)')) problems.push('Featured News compact sizing is missing.');
// Validate the approved split Publications control instead of a retired CSS utility.
if (!navbar.includes('class="rapid-nav-button rapid-pubs-direct"') ||
    !navbar.includes('href="./publications/index.html"') ||
    !navbar.includes('id="rapid-publications-panel"')) {
  problems.push('Publications direct link or categories dropdown is missing.');
}
if (navbar.includes('All Publications')) problems.push('Retired All Publications dropdown option remains.');
const rapidProfileLabels = [
  'RAPID At a Glance', 'Our Team', 'Policies', 'Contact Us'
];
const rapidProfilePanel = navbar.match(/id="rapid-profile-panel"[\s\S]*?<\/div>/)?.[0] || '';
if (!rapidProfileLabels.every((label, i) =>
  rapidProfilePanel.includes(label) &&
  (i === 0 || rapidProfilePanel.indexOf(rapidProfileLabels[i - 1]) < rapidProfilePanel.indexOf(label)))) {
  problems.push('RAPID Profile dropdown order or items do not match approved structure.');
}
if (!tickerScript.includes('requestAnimationFrame')) problems.push('RAPID News ticker animation is missing.');

// The homepage and all other pages should use the bundled stylesheet, not a remote Tailwind runtime.
const htmlFiles = walk(root, (file) => file.endsWith('.html'));
let cdnCount = 0;
for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  if (source.includes('@tailwindcss/browser')) {
    cdnCount += 1;
    problems.push(`Remote Tailwind browser runtime remains in ${path.relative(root, file)}`);
  }
}
if (!index.includes('href="./css/tailwind.css"')) problems.push('index.html does not load the local Tailwind stylesheet.');
if (!tailwindCss.includes('/*! tailwindcss')) problems.push('Compiled Tailwind stylesheet is missing or invalid.');
for (const candidate of ['.w-full', '.object-cover', '.aspect-\\[1\\.86\\/1\\]', '.bg-\\[\\#08295b\\]']) {
  if (!tailwindCss.includes(candidate)) warnings.push(`Compiled stylesheet may be missing expected utility ${candidate}`);
}

// Validate literal local href/src references across full HTML pages. The project uses
// <base href="../"> on nested pages, so resolve paths from that declared base URL.
let checkedReferences = 0;
for (const file of htmlFiles) {
  const relativeFile = path.relative(root, file);
  if (relativeFile.startsWith(`sections${path.sep}`)) continue; // Legacy HTML fragments are injected into the root page.
  const source = fs.readFileSync(file, 'utf8');
  const baseMatch = source.match(/<base\s+[^>]*href=["']([^"']+)["']/i);
  const documentBase = baseMatch
    ? path.resolve(path.dirname(file), baseMatch[1])
    : path.dirname(file);
  for (const match of source.matchAll(/\b(?:href|src|poster)\s*=\s*(["'])(.*?)\1/gi)) {
    const raw = match[2].trim();
    if (!raw || raw.includes('${') || raw.startsWith('#') || /^(?:https?:|mailto:|tel:|data:|blob:|javascript:|\/\/)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/, 1)[0];
    if (!clean) continue;
    let decoded = clean;
    try { decoded = decodeURIComponent(clean); } catch { /* Keep the literal path for validation. */ }
    const target = decoded.startsWith('/')
      ? path.join(root, decoded.slice(1))
      : path.resolve(documentBase, decoded);
    checkedReferences += 1;
    if (!fs.existsSync(target)) problems.push(`Broken local reference in ${relativeFile}: ${raw}`);
  }
}

// Every HTML page with Tailwind must use the bundled local stylesheet.
for (const file of htmlFiles) {
  const relativeFile = path.relative(root, file);
  if (relativeFile.startsWith(`sections${path.sep}`)) continue;
  const source = fs.readFileSync(file, 'utf8');
  if (!source.includes('tailwind.css')) continue;
  const baseMatch = source.match(/<base\s+[^>]*href=["']([^"']+)["']/i);
  const documentBase = baseMatch
    ? path.resolve(path.dirname(file), baseMatch[1])
    : path.dirname(file);
  const cssMatch = source.match(/<link\s+[^>]*href=["']([^"']*tailwind\.css)["']/i);
  if (!cssMatch) {
    problems.push(`Local Tailwind stylesheet link missing in ${relativeFile}`);
    continue;
  }
  const cssPath = path.resolve(documentBase, cssMatch[1]);
  if (!fs.existsSync(cssPath)) problems.push(`Local Tailwind stylesheet path is broken in ${relativeFile}: ${cssMatch[1]}`);
}

// Syntax-check every standalone JavaScript file without executing browser code.
const jsFiles = walk(root, (file) => file.endsWith('.js'));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) {
    const detail = (result.stderr || result.stdout || 'Unknown syntax error').trim();
    problems.push(`JavaScript syntax error in ${path.relative(root, file)}: ${detail}`);
  }
}

if (problems.length) {
  console.error(problems.map((problem) => `FAIL: ${problem}`).join('\n'));
  if (warnings.length) console.warn(warnings.map((warning) => `WARN: ${warning}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`PASS: ${htmlFiles.length} HTML files, ${jsFiles.length} JavaScript files, and ${checkedReferences} local references checked.`);
  if (warnings.length) console.warn(warnings.map((warning) => `WARN: ${warning}`).join('\n'));
}
