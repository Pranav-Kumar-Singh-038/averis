/**
 * Generates demo assets for the Averis site into ./demo:
 *   demo/screenshots/desktop/*.png   section screenshots (1440x900 @2x)
 *   demo/screenshots/mobile/*.png    mobile hero + full page (390x844 @2x)
 *   demo/averis-demo.mp4             scripted scroll-through tour (H.264)
 *   demo/averis-demo.webm            original Playwright recording
 *
 * Usage: npm run demo   (builds first, serves the production build on :4173)
 */
import { chromium } from '@playwright/test';
import { spawn, execFileSync } from 'node:child_process';
import { mkdir, rm, rename, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'demo');
const DESKTOP_DIR = path.join(OUT, 'screenshots', 'desktop');
const MOBILE_DIR = path.join(OUT, 'screenshots', 'mobile');
const TMP = path.join(OUT, '.tmp');
const BASE = 'http://127.0.0.1:4173';

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function waitForServer(url, tries = 80) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error(`Server at ${url} did not start`);
}

/* ---------- page interactions used by the demo video ---------- */
async function glideTo(page, y, ms = 1400) {
  await page.evaluate(
    ({ y, ms }) =>
      new Promise(resolve => {
        const start = window.scrollY;
        const diff = y - start;
        if (Math.abs(diff) < 2) return resolve();
        const t0 = performance.now();
        const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = now => {
          const p = Math.min(1, (now - t0) / ms);
          window.scrollTo({ top: start + diff * ease(p), behavior: 'instant' });
          if (p < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    { y, ms }
  );
}

async function yOf(page, selector, offset = 86, extra = 0) {
  return page.evaluate(
    ({ selector, offset, extra }) => {
      const el = document.querySelector(selector);
      if (!el) throw new Error(`Missing element: ${selector}`);
      return Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset + extra);
    },
    { selector, offset, extra }
  );
}

async function moveTo(page, selector, pause = 600) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return null;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y, { steps: 18 });
  if (pause) await sleep(pause);
  return { x, y };
}

/* ---------- cursor overlay so the recorded video shows interaction ---------- */
async function installCursor(context) {
  await context.addInitScript(() => {
    const boot = () => {
      const style = document.createElement('style');
      style.textContent = `
        #demo-cursor{position:fixed;left:-100px;top:-100px;width:24px;height:24px;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55));}
        #demo-cursor svg{display:block;width:24px;height:24px}
        #demo-cursor::after{content:'';position:absolute;left:2px;top:1px;width:34px;height:34px;margin:-17px 0 0 -15px;border-radius:50%;border:2px solid rgba(111,214,255,.95);opacity:0;transform:scale(.3);}
        #demo-cursor.click::after{animation:demo-ripple .5s ease-out}
        @keyframes demo-ripple{0%{opacity:.95;transform:scale(.3)}100%{opacity:0;transform:scale(1.7)}}
      `;
      document.head.appendChild(style);
      const cursor = document.createElement('div');
      cursor.id = 'demo-cursor';
      cursor.innerHTML =
        '<svg viewBox="0 0 24 24"><path d="M5 2.5l14.2 8.4-6.5 1.6-3.6 5.9z" fill="#fff" stroke="#0a1628" stroke-width="1.5" stroke-linejoin="round"/></svg>';
      document.body.appendChild(cursor);
      window.addEventListener(
        'mousemove',
        e => {
          cursor.style.left = `${e.clientX - 5}px`;
          cursor.style.top = `${e.clientY - 3}px`;
        },
        true
      );
      window.addEventListener(
        'mousedown',
        () => {
          cursor.classList.remove('click');
          void cursor.offsetWidth;
          cursor.classList.add('click');
        },
        true
      );
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  });
}

// Build the production site and serve it on :4173 for deterministic captures
console.log('Building site and starting preview server…');
execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'ignore' });
const server = spawn(
  path.join(ROOT, 'node_modules', '.bin', 'vite'),
  ['preview', '--port', '4173', '--host', '127.0.0.1'],
  { cwd: ROOT, stdio: 'ignore' }
);
const stopServer = () => { try { server.kill('SIGTERM'); } catch {} };
server.unref(); // don't keep the event loop alive after the work is done
process.on('exit', stopServer);
process.on('SIGINT', () => { stopServer(); process.exit(130); });
process.on('SIGTERM', () => { stopServer(); process.exit(143); });
await waitForServer(BASE);

const browser = await chromium.launch();

/* =====================================================================
   1. Screenshots (desktop + mobile)
   ===================================================================== */
await rm(OUT, { recursive: true, force: true });
await mkdir(DESKTOP_DIR, { recursive: true });
await mkdir(MOBILE_DIR, { recursive: true });
await mkdir(TMP, { recursive: true });

const desktopShots = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
  reducedMotion: 'reduce',
  colorScheme: 'dark',
});
const dp = await desktopShots.newPage();
await dp.goto(BASE, { waitUntil: 'networkidle' });
await dp.evaluate(() => document.fonts.ready);
await sleep(400);

const shot = async (name, fn) => {
  await fn();
  await dp.screenshot({ path: path.join(DESKTOP_DIR, name) });
  console.log(`  screenshot desktop/${name}`);
};

// hero viewport (includes the sticky header)
await shot('01-home-hero.png', async () => {
  await dp.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(250);
});

// The header is position:fixed, so it gets baked into stitched element screenshots.
// Hide it while capturing full-section images; it is restored for the full-page shot.
const hideHeader = await dp.addStyleTag({ content: '.site-header{display:none !important}' });

// each section as a full-height element capture
const sections = [
  ['02-what-we-do.png', '.pillars-section'],
  ['03-about.png', '#about'],
  ['04-services.png', '#services'],
  ['05-industries.png', '#industries'],
  ['06-insights.png', '#insights'],
  ['07-contact.png', '#contact'],
  ['08-footer.png', '.site-footer'],
];
for (const [name, selector] of sections) {
  await dp.locator(selector).scrollIntoViewIfNeeded();
  await dp.evaluate(() => window.scrollTo({ top: window.scrollY, behavior: 'instant' }));
  await dp.locator(selector).screenshot({ path: path.join(DESKTOP_DIR, name) });
  console.log(`  screenshot desktop/${name}`);
}

// insights with an article expanded
await dp.locator('.insight-toggle').first().click();
await sleep(400);
await dp.evaluate(() => window.scrollTo({ top: window.scrollY, behavior: 'instant' }));
await dp.locator('#insights').screenshot({ path: path.join(DESKTOP_DIR, '06b-insights-expanded.png') });
console.log('  screenshot desktop/06b-insights-expanded.png');
await dp.locator('.insight-toggle').first().click();

// full page (header visible again, as a visitor sees it at the top)
await hideHeader.evaluate(el => el.remove());
await dp.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await sleep(250);
await dp.screenshot({ path: path.join(DESKTOP_DIR, '09-full-page.png'), fullPage: true });
console.log('  screenshot desktop/09-full-page.png');
await desktopShots.close();

const mobileShots = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  reducedMotion: 'reduce',
  colorScheme: 'dark',
});
const mp = await mobileShots.newPage();
await mp.goto(BASE, { waitUntil: 'networkidle' });
await mp.evaluate(() => document.fonts.ready);
await sleep(400);
await mp.screenshot({ path: path.join(MOBILE_DIR, '01-home-hero.png') });
console.log('  screenshot mobile/01-home-hero.png');
await mp.getByRole('button', { name: 'Open menu' }).click();
await sleep(300);
await mp.screenshot({ path: path.join(MOBILE_DIR, '02-menu-open.png') });
console.log('  screenshot mobile/02-menu-open.png');
await mp.getByRole('button', { name: 'Close menu' }).click();
await sleep(250);
await mp.screenshot({ path: path.join(MOBILE_DIR, '03-full-page.png'), fullPage: true });
console.log('  screenshot mobile/03-full-page.png');
await mobileShots.close();

/* =====================================================================
   2. Demo video — scripted tour of the single-page site
   ===================================================================== */
console.log('  recording demo video…');
const videoCtx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: TMP, size: { width: 1440, height: 900 } },
  colorScheme: 'dark',
});
await installCursor(videoCtx);
const vp = await videoCtx.newPage();
await vp.goto(BASE, { waitUntil: 'networkidle' });
await vp.evaluate(() => document.fonts.ready);
await sleep(600);
await vp.mouse.move(1180, 620, { steps: 10 }).catch(() => {});
await sleep(2200); // hero hold

// hover the primary CTA
await moveTo(vp, '.hero-actions .btn-primary', 500);
await sleep(350);

// What we do
await glideTo(vp, await yOf(vp, '.pillars-section'), 1500);
await sleep(1900);
await vp.mouse.move(1120, 700, { steps: 14 });
await sleep(400);

// About
await glideTo(vp, await yOf(vp, '#about'), 1500);
await sleep(2500);
await moveTo(vp, '.vision-card', 500);
await sleep(700);

// Services
await glideTo(vp, await yOf(vp, '#services'), 1600);
await sleep(2600);
await moveTo(vp, '#finance-automation .icon-tile', 450);
await sleep(400);
await glideTo(vp, (await yOf(vp, '#services')) + 640, 900);
await sleep(1700);

// Industries
await glideTo(vp, await yOf(vp, '#industries'), 1600);
await sleep(2300);
await moveTo(vp, '.industry-card:nth-child(2) .icon-tile', 450);
await glideTo(vp, (await yOf(vp, '#industries')) + 430, 800);
await sleep(1300);

// Insights — open the first article
await glideTo(vp, await yOf(vp, '#insights'), 1500);
await sleep(1900);
const togglePos = await moveTo(vp, '.insight-toggle', 500);
if (togglePos) {
  await vp.mouse.click(togglePos.x, togglePos.y);
  await sleep(2900);
  // move the cursor away from the toggle while the article is open
  await vp.mouse.move(1050, 760, { steps: 14 });
  await sleep(900);
}

// Contact
await glideTo(vp, await yOf(vp, '#contact'), 1700);
await sleep(2500);
await moveTo(vp, 'a.contact-row', 500);
await sleep(900);

// Footer → back to top
await glideTo(vp, await vp.evaluate(() => document.documentElement.scrollHeight), 1200);
await sleep(1700);
await glideTo(vp, 0, 2200);
await sleep(1900);

const video = vp.video();
await videoCtx.close();
const rawPath = await video.path();
const webmOut = path.join(OUT, 'averis-demo.webm');
const mp4Out = path.join(OUT, 'averis-demo.mp4');
await rename(rawPath, webmOut);

execFileSync(
  'ffmpeg',
  // -ss 0.2 trims the blank frame(s) before the page first paints
  ['-y', '-loglevel', 'error', '-ss', '0.2', '-i', webmOut, '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4Out],
  { stdio: 'inherit' }
);
await rm(TMP, { recursive: true, force: true });
await browser.close();
stopServer();

/* ---------- summary ---------- */
const list = async dir =>
  (await readdir(dir)).filter(f => f.endsWith('.png')).sort().map(async f => `${path.relative(ROOT, path.join(dir, f))}  (${Math.round((await stat(path.join(dir, f))).size / 1024)} KB)`);
console.log('\nGenerated demo assets:');
for (const line of await Promise.all([...await list(DESKTOP_DIR), ...await list(MOBILE_DIR)])) console.log(`  ${line}`);
for (const f of [mp4Out, webmOut]) console.log(`  ${path.relative(ROOT, f)}  (${Math.round((await stat(f)).size / 1024)} KB)`);
