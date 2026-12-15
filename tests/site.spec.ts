import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  '/', '/about', '/about/story', '/about/timeline', '/about/leadership',
  '/leadership', '/brands', '/brands/ar-perfumes', '/brands/femison',
  '/brands/neat-fresh', '/brands/future-beyond-technology', '/manufacturing-quality',
  '/business-with-us', '/contact', '/brochure', '/privacy', '/terms', '/thank-you',
];

for (const locale of ['en', 'ta', 'hi', 'te', 'kn']) {
  for (const route of routes) {
    const path = locale === 'en' ? route : `/${locale}${route === '/' ? '' : route}`;
    test(`${locale} ${route} renders a usable page`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(path);
      expect(response?.ok()).toBe(true);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      const main = page.getByRole('main');
      await expect(main).toHaveCount(1);
      await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(errors).toEqual([]);
    });
  }
}

test('navigation opens with the keyboard and closes with Escape', async ({ page, isMobile }) => {
  await page.goto('/');
  const trigger = page.locator(`button[aria-controls="${isMobile ? 'corporate-mobile-nav' : 'corporate-divisions-menu'}"]`);
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  if (isMobile) {
    await page.locator('#corporate-mobile-nav summary').click();
    await expect(page.locator('#corporate-mobile-nav').getByRole('link', { name: 'Femison' })).toBeVisible();
  } else {
    await expect(page.locator('#corporate-divisions-menu').getByRole('link', { name: 'Femison' })).toBeVisible();
  }
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});

test('language switch keeps the current route and hash', async ({ page }) => {
  await page.goto('/brochure?source=qa#neat-fresh-products');
  await page.locator('header').getByRole('combobox').selectOption('ta');
  await expect(page).toHaveURL(/\/ta\/brochure\?source=qa#neat-fresh-products$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta');
});

test('catalogue can be filtered, cleared, expanded and switched to a table', async ({ page }) => {
  await page.goto('/brochure#femison-products');
  const catalogue = page.locator('#femison-products');
  const search = catalogue.getByRole('searchbox');
  await search.fill('no-such-fixture-xyz');
  await expect(catalogue.getByRole('status')).toContainText('No products match');
  await catalogue.getByRole('button', { name: 'Clear filters' }).click();
  await expect(catalogue.getByRole('status')).toContainText('Showing 29 of 29');
  const trigger = catalogue.getByRole('button', { name: 'View product: Oma Water', exact: true });
  await trigger.click();
  const detail = catalogue.getByRole('dialog');
  await expect(detail).toBeVisible();
  await expect(detail.getByRole('link', { name: 'Ask on WhatsApp' })).toHaveAttribute('href', /^https:\/\//);
  await page.keyboard.press('Escape');
  await expect(detail).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await catalogue.getByRole('button', { name: 'Femison list view' }).click();
  await expect(catalogue.getByRole('table').getByRole('row')).toHaveCount(30);
});

test('enquiry form shows validation and confirmation, without sending a real enquiry', async ({ page }) => {
  await page.route('**/api/enquiries', route => route.fulfill({ json: { ok: true } }));
  await page.goto('/contact');
  const form = page.locator('main form');
  await form.getByRole('button', { name: /send/i }).click();
  await expect(form.locator('input[name="name"], input[id$="-name"]')).toHaveAttribute('aria-invalid', 'true');
  await form.locator('input[id$="-name"]').fill('Site QA');
  await form.locator('input[type="email"]').fill('qa@example.com');
  await form.locator('textarea').fill('This is a test intercepted in the browser.');
  const [request] = await Promise.all([
    page.waitForRequest('**/api/enquiries'),
    form.getByRole('button', { name: /send/i }).click(),
  ]);
  expect(request.method()).toBe('POST');
  await expect(page.getByText('Enquiry received', { exact: true })).toBeVisible();
});


for (const path of ['/', '/about/timeline', '/ta/about/story', '/brands', '/brands/ar-perfumes', '/manufacturing-quality', '/contact', '/brochure', '/leadership', '/ta/about/leadership']) {
  test(`accessibility scan: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations.map(item => ({ id: item.id, targets: item.nodes.map(node => node.target) }))).toEqual([]);
  });
}

test('print catalogue opens with all 55 products', async ({ page }) => {
  await page.addInitScript(() => {
    const open = window.open.bind(window);
    window.open = (...args: Parameters<typeof open>) => {
      const popup = open(...args);
      if (popup) popup.print = () => {};
      return popup;
    };
  });
  await page.goto('/brochure#download');
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#download').getByRole('button', { name: /Print or save/i }).first().click(),
  ]);
  await expect(popup.getByRole('heading', { name: 'FIROSE Consumer Products Catalogue' })).toBeVisible();
  await expect(popup.locator('tbody tr')).toHaveCount(55);
  await popup.close();
});

test('Tamil Story and heritage timeline are localized', async ({ page }) => {
  await page.goto('/ta/about/story');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('எங்கள் கதை');
  await page.goto('/ta/about/timeline');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('வணிக மரபு');
});

test('home catalogue shortcut lands below the header without floating controls covering products', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'Explore the catalogue', exact: true }).click();
  await expect(page).toHaveURL(/\/brochure#neat-fresh-products$/);
  await expect(page.locator('#neat-fresh-products').getByRole('searchbox')).toBeVisible();
  await expect(page.locator('.fe-page-float:visible')).toHaveCount(0);
});


test('the photographed product shelf groups pack sizes and preserves the selected price and enquiry', async ({ page }) => {
  await page.goto('/brochure#neat-fresh-products');
  const shelf = page.locator('#neat-fresh-products');
  const washing = shelf.getByRole('article', { name: 'Washing Liquid', exact: true });
  await expect(shelf.getByRole('heading', { name: 'Neat & Fresh', exact: true })).toBeInViewport();
  await expect(washing).toHaveCount(1);
  await expect(washing.getByText('₹120').filter({ visible: true })).toBeVisible();
  const photo = washing.getByRole('button', { name: 'View Washing Liquid details' }).locator('img');
  await expect(photo).toHaveAttribute('src', /n01\.webp$/);
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await washing.getByRole('button', { name: '5 L', exact: true }).click();
  await expect(washing.getByText('Ask for price').filter({ visible: true })).toBeVisible();
  await expect(washing.getByText('Shown: 1 L', { exact: true }).first()).toBeVisible();
  await washing.getByRole('button', { name: 'View product: Washing Liquid' }).click();
  const wa = washing.getByRole('dialog').getByRole('link', { name: 'Ask on WhatsApp' });
  expect(decodeURIComponent(await wa.getAttribute('href') ?? '')).toContain('(5 L)');
  await washing.getByRole('dialog').getByRole('button', { name: '1 L', exact: true }).click();
  expect(decodeURIComponent(await wa.getAttribute('href') ?? '')).toContain('(1 L)');
  await washing.getByRole('button', { name: 'Close product details' }).click();
  await shelf.getByRole('button', { name: 'Kitchen', exact: true }).click();
  await expect(washing).toHaveCount(0);
  await expect(shelf.getByRole('article', { name: 'Dishwash Liquid', exact: true })).toHaveCount(1);
});

test('unphotographed products show an honest fallback instead of stock imagery', async ({ page }) => {
  await page.goto('/brochure#neat-fresh-products');
  const match = page.locator('#neat-fresh-products').getByRole('article', { name: 'Lyrizol Floor Cleaner', exact: true });
  await expect(match.getByRole('button', { name: 'View Lyrizol Floor Cleaner details' })).toContainText('Pack photo unavailable');
});

test('leadership makes the founder and each executive role easy to find', async ({ page }) => {
  await page.goto('/leadership');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Leadership & Vision' })).toBeVisible();
  await expect(main.getByRole('heading', { name: 'Sithic Basha', exact: true })).toBeVisible();
  await main.getByRole('link', { name: 'Meet the team' }).click();
  await expect(page).toHaveURL(/#leadership-team$/);
  await expect(main.getByRole('heading', { name: 'Executive team' })).toBeInViewport();
  for (const [name, role] of [
    ['Feroze Basha', /Chief Executive Officer/],
    ['Abdul Razak', /Marketing Executive Head/],
    ['Gorantla Srikanth', /Chief Technology Officer/],
  ] as const) {
    const card = main.getByRole('article', { name, exact: true });
    await expect(card.locator('header').getByText(role)).toBeVisible();
    const profile = card.locator('summary');
    await profile.focus();
    await page.keyboard.press('Enter');
    await expect(card.locator('details')).toHaveJSProperty('open', true);
    await page.keyboard.press('Enter');
    await expect(card.locator('details')).toHaveJSProperty('open', false);
  }
  await expect(main.getByRole('link', { name: 'Meet Our Divisions' })).toHaveAttribute('href', '/brands');
});

test('Tamil leadership works at the legacy About URL', async ({ page }) => {
  await page.goto('/ta/about/leadership');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toContainText('தலைமைத்துவம்');
  await expect(main.getByRole('heading', { name: 'சித்திக் பாஷா', exact: true })).toBeVisible();
  await main.getByRole('link', { name: 'தலைமைக் குழுவைப் பாருங்கள்' }).click();
  await expect(main.getByRole('heading', { name: 'நிர்வாகத் தலைமைக் குழு' })).toBeInViewport();
  await expect(main.getByRole('article')).toHaveCount(3);
  await expect(main.locator('a[href="/ta/brands"]')).toBeVisible();
});
