import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('starts in Turkish and switches the full interface to English', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveURL(/\/plain-civic\/tr\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Kent terimleri,\s*sade dille\./);
  await expect(page.getByRole('status')).toHaveText('16 terim');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL(/\/plain-civic\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('status')).toHaveText('16 terms');
  await expect(page.locator('.hero-media img')).toBeVisible();
});

test('ranks Turkish matches, persists filters and preserves them across language changes', async ({ page }) => {
  await page.goto('./tr/?topic=planning&q=IMAR+PLANI');
  const results = page.locator('#term-cards');
  await expect(results.locator('li:visible').first().getByRole('link')).toHaveText('İmar planı');
  await expect(page.getByRole('button', { name: 'Kent planlama' })).toHaveAttribute('aria-pressed', 'true');
  const input = page.getByRole('searchbox', { name: 'Sözlükte ara' });
  await input.fill('zoning plan');
  await page.reload();
  await expect(input).toHaveValue('zoning plan');
  await expect(results.locator('li:visible').first().getByRole('link')).toHaveText('İmar planı');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.getByRole('searchbox', { name: 'Search the glossary' })).toHaveValue('zoning plan');
  await expect(page.getByRole('button', { name: 'Urban planning' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#term-cards li:visible').first().getByRole('link')).toHaveText('Zoning plan');
});

test('combines topic and text filtering, supports back, and clears empty results', async ({ page }) => {
  await page.goto('./en/');
  await page.getByRole('button', { name: 'Participation', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('4 terms');
  await page.goBack();
  await expect(page.getByRole('status')).toHaveText('16 terms');
  await page.getByRole('button', { name: 'Municipal services', exact: true }).click();
  const search = page.getByRole('searchbox');
  await search.fill('sofa');
  await expect(page.getByRole('link', { name: 'Bulky waste', exact: true })).toBeVisible();
  await search.fill('bulk waste');
  await expect(page.getByRole('status')).toHaveText('1 term');
  await expect(page.getByRole('link', { name: 'Bulky waste', exact: true })).toBeVisible();
  await search.fill('missing');
  await expect(page.getByRole('heading', { name: 'No terms found' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(search).toBeFocused();
  await expect(page.getByRole('status')).toHaveText('16 terms');
});

test('links translated detail pages, source references, and related entries', async ({ page }) => {
  await page.goto('./tr/imar-plani/');
  await expect(page.getByRole('heading', { level: 1, name: 'İmar planı' })).toBeVisible();
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/zoning-plan\/$/);
  await expect(page.getByRole('link', { name: /Çalışılan planlar/ })).toHaveAttribute('href', /^https:/);
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Zoning plan' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'In everyday life' })).toBeVisible();
  await page.getByRole('link', { name: 'Land parcel', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Land parcel' })).toBeVisible();
});

test('keeps every term readable without browser JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto(new URL('en/', baseURL).href);
    await expect(page.locator('#term-cards li:visible')).toHaveCount(16);
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await page.getByRole('link', { name: 'Accessibility', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'In everyday life' })).toBeVisible();
  } finally { await page.close(); }
});

test('supports keyboard search and passes automated accessibility checks at small widths', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./tr/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Ana içeriğe geç' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('/');
  await expect(page.getByRole('searchbox')).toBeFocused();
  for (const width of [320, 390, 540, 760, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect((await scan()).violations).toEqual([]);
  await page.goto('./en/municipal-budget/');
  expect((await scan()).violations).toEqual([]);
});

test('follows the system color scheme and remembers the theme toggle in both languages', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ colorScheme: 'dark', baseURL });
  const page = await context.newPage();
  try {
    await page.goto('./tr/');
    const root = page.locator('html');
    await expect(root).toHaveAttribute('data-theme', 'dark');
    const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect((await scan()).violations).toEqual([]);
    await page.getByRole('button', { name: 'Açık temaya geç' }).click();
    await expect(root).toHaveAttribute('data-theme', 'light');
    await page.getByRole('link', { name: 'English', exact: true }).click();
    await expect(root).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(root).toHaveAttribute('data-theme', 'dark');
    await page.goto('./en/municipal-budget/');
    await expect(root).toHaveAttribute('data-theme', 'dark');
    expect((await scan()).violations).toEqual([]);
  } finally { await context.close(); }
});
