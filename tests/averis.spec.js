import { test, expect } from '@playwright/test';

async function openMobileNav(page) {
  const toggle = page.getByRole('button', { name: 'Open menu' });
  if (await toggle.isVisible().catch(() => false)) await toggle.click();
}

test.describe('Averis single-page website', () => {
  test('home: hero, badge and primary CTAs', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /Transforming Business Through Intelligent Technology\./ })).toBeVisible();
    await expect(page.getByText('Enterprise AI · Digital Transformation')).toBeVisible();
    await expect(page.getByRole('link', { name: /Let's Talk Business/ }).first()).toHaveAttribute('href', '#contact');
    await expect(page.getByRole('link', { name: /Explore Services/ })).toHaveAttribute('href', '#services');
    await expect(page).toHaveTitle(/Averis/);
  });

  test('single scroll page: all sections exist without route changes', async ({ page }) => {
    await page.goto('/');
    for (const id of ['top', 'about', 'services', 'industries', 'insights', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    const initialUrl = page.url();
    await page.getByRole('link', { name: /Explore Services/ }).click();
    await expect(page.locator('#services')).toBeInViewport();
    // still the same document — hash navigation, not a new route
    expect(new URL(page.url()).pathname).toBe(new URL(initialUrl).pathname);
    await expect(page.locator('#services')).toHaveClass(/section/);
  });

  test('deep links on first load scroll to the section below the header', async ({ page }) => {
    for (const [hash, selector] of [['#services', '#services'], ['#insights', '#insights'], ['#contact', '#contact']]) {
      await page.goto('about:blank'); // force a fresh document so this is a real first load of the deep link
      await page.goto(`/${hash}`);
      const section = page.locator(selector);
      await expect(section).toBeInViewport();
      const box = await section.boundingBox();
      // fixed header is 76px tall; the section should start just below it, not under it
      expect(box.y).toBeGreaterThanOrEqual(70);
      expect(box.y).toBeLessThanOrEqual(110);
    }
  });

  test('nav anchors scroll to each section and highlight the active link', async ({ page }) => {
    await page.goto('/');
    const targets = [
      ['About', '#about'],
      ['Services', '#services'],
      ['Industries', '#industries'],
      ['Insights', '#insights'],
      ['Contact', '#contact'],
    ];
    for (const [label, hash] of targets) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await openMobileNav(page);
      const nav = page.getByRole('navigation', { name: 'Primary' });
      const link = nav.getByRole('link', { name: label, exact: true });
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${hash}$`));
      await expect(page.locator(hash)).toBeInViewport();
      // use a CSS locator: on mobile the menu closes after click, hiding the link from role queries
      await expect(page.locator(`nav[aria-label="Primary"] a.nav-link[href="${hash}"]`)).toHaveClass(/active/);
    }
  });

  test('what we do: four capability pillars', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Technology that solves real business problems.' })).toBeVisible();
    for (const t of ['Artificial Intelligence', 'Business Automation', 'Software Engineering', 'Digital Transformation']) {
      await expect(page.getByRole('heading', { level: 3, name: t, exact: true })).toBeVisible();
    }
  });

  test('about: identity, vision and three principles', async ({ page }) => {
    await page.goto('/#about');
    await expect(page.getByText(/emerging technology and consulting company/i).first()).toBeVisible();
    await expect(page.getByText(/trusted technology partner for businesses in India/)).toBeVisible();
    for (const t of ['Understand the Business', 'Engineer the Right Solution', 'Deliver Measurable Value']) {
      await expect(page.getByRole('heading', { level: 3, name: t })).toBeVisible();
    }
  });

  test('services: five categories with react-icons (SVG) and no emojis', async ({ page }) => {
    await page.goto('/#services');
    const cards = page.locator('.service-card');
    await expect(cards).toHaveCount(5);
    const expected = [
      ['Enterprise AI Solutions', 'Intelligent document processing', 'AI assistants and enterprise agents'],
      ['Finance & Accounting Automation', 'Order-to-Cash automation', 'Accounts Receivable workflows'],
      ['Business Process Automation', 'Workflow automation', 'Approval management'],
      ['Software & Application Development', 'Custom enterprise software', 'API development and integrations'],
      ['Technology Consulting & Integration', 'Business analysis', 'Digital transformation'],
    ];
    for (const [title, ...points] of expected) {
      await expect(page.getByRole('heading', { level: 3, name: title, exact: true })).toBeVisible();
      for (const p of points) await expect(page.locator('.service-card').getByText(p, { exact: true })).toBeVisible();
    }
    // each service has an SVG icon tile from react-icons, no emoji glyphs in the services section
    await expect(page.locator('.service-card .icon-tile svg')).toHaveCount(5);
    const serviceText = await page.locator('#services').innerText();
    expect(serviceText).not.toMatch(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
  });

  test('industries: six target industries with focus areas', async ({ page }) => {
    await page.goto('/#industries');
    for (const t of ['Banking and Financial Services', 'Manufacturing and Industrial Enterprises',
      'Business Process Outsourcing', 'Logistics and Supply Chain', 'Healthcare', 'Professional Services']) {
      await expect(page.getByRole('heading', { level: 3, name: t })).toBeVisible();
    }
    await expect(page.locator('.industry-card')).toHaveCount(6);
    await expect(page.locator('#industries .fine-print')).toContainText('target industries and areas of focus');
  });

  test('insights: five articles toggle open and closed', async ({ page }) => {
    await page.goto('/#insights');
    const articles = page.locator('.insight');
    await expect(articles).toHaveCount(5);
    for (const t of ['How AI is Transforming Accounts Receivable Operations',
      'Five Finance Processes That Businesses Can Automate',
      'How AI Agents Can Improve Enterprise Workflows',
      'Why Businesses Need Better ERP Integrations',
      'From Manual Processes to Intelligent Automation']) {
      await expect(page.getByRole('heading', { level: 3, name: t })).toBeVisible();
    }
    const toggles = page.locator('.insight-toggle');
    await expect(toggles).toHaveCount(5);
    await expect(toggles.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await expect(toggles.nth(0)).toHaveAccessibleName(/Read article: How AI is Transforming Accounts Receivable Operations/);
    await toggles.nth(0).click();
    await expect(toggles.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await expect(toggles.nth(0)).toHaveAccessibleName(/Show less: How AI is Transforming Accounts Receivable Operations/);
    await expect(page.getByText(/days sales outstanding \(DSO\)/)).toBeVisible();
    // opening the second closes the first
    await toggles.nth(1).click();
    await expect(page.getByText(/days sales outstanding \(DSO\)/)).toHaveCount(0);
    await expect(toggles.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByText(/multi-level approval workflows/)).toBeVisible();
    // close the open one
    await toggles.nth(1).click();
    await expect(page.locator('.insight-body')).toHaveCount(0);
  });

  test('contact: details instead of a form', async ({ page }) => {
    await page.goto('/#contact');
    await expect(page.getByRole('heading', { name: "Let's Build Something Better." })).toBeVisible();
    const email = page.getByRole('link', { name: 'hello@averis.example' });
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('href', 'mailto:hello@averis.example');
    const phone = page.getByRole('link', { name: '+91 00000 00000' });
    await expect(phone).toHaveAttribute('href', 'tel:+910000000000');
    await expect(page.locator('.contact-card').getByText('India', { exact: true })).toBeVisible();
    await expect(page.locator('.contact-card').getByText('Serving clients across international markets')).toBeVisible();
    // no contact form anywhere on the page
    await expect(page.locator('form')).toHaveCount(0);
    await expect(page.locator('input, textarea, select')).toHaveCount(0);
  });

  test('footer links scroll to sections and services', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await footer.getByRole('link', { name: 'Insights' }).click();
    await expect(page.locator('#insights')).toBeInViewport();
    await footer.getByRole('link', { name: 'Finance & Accounting Automation' }).click();
    await expect(page.locator('#finance-automation')).toBeInViewport();
    await expect(page).toHaveURL(/#finance-automation$/);
  });

  test('no console or page errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto('/');
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise(r => requestAnimationFrame(r));
      }
      window.scrollTo(0, 0);
    });
    expect(errors).toEqual([]);
  });

  test('no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('screenshots for visual review', async ({ page }, testInfo) => {
    const name = testInfo.project.name;
    await page.goto('/');
    await page.waitForTimeout(300);
    await page.screenshot({ path: `test-results/full-${name}.png`, fullPage: true });
    await page.locator('#services').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `test-results/services-${name}.png` });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `test-results/contact-${name}.png` });
  });
});
