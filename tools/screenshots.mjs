import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const directory = new URL('../docs/screenshots/', import.meta.url);
const base = process.env.CIVIC_PREVIEW_URL ?? 'http://127.0.0.1:4183/plain-civic/';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1 });
  await desktop.goto(new URL('tr/', base).href, { waitUntil: 'networkidle' });
  await desktop.getByRole('searchbox').waitFor();
  await desktop.screenshot({ path: fileURLToPath(new URL('glossary-tr.png', directory)) });
  await desktop.goto(new URL('en/zoning-plan/', base).href, { waitUntil: 'networkidle' });
  await desktop.getByRole('heading', { name: 'Zoning plan', level: 1 }).waitFor();
  await desktop.screenshot({ path: fileURLToPath(new URL('entry-en.png', directory)) });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 1010 }, deviceScaleFactor: 1, isMobile: true });
  await mobile.goto(new URL('en/', base).href, { waitUntil: 'networkidle' });
  await mobile.getByRole('searchbox').waitFor();
  await mobile.screenshot({ path: fileURLToPath(new URL('glossary-mobile.png', directory)) });

  const dark = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1, colorScheme: 'dark' });
  await dark.goto(new URL('tr/', base).href, { waitUntil: 'networkidle' });
  await dark.getByRole('searchbox').waitFor();
  await dark.screenshot({ path: fileURLToPath(new URL('glossary-tr-dark.png', directory)) });
  await dark.goto(new URL('en/zoning-plan/', base).href, { waitUntil: 'networkidle' });
  await dark.getByRole('heading', { name: 'Zoning plan', level: 1 }).waitFor();
  await dark.screenshot({ path: fileURLToPath(new URL('entry-en-dark.png', directory)) });
} finally {
  await browser.close();
}
