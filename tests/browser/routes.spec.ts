import { expect, test } from '@playwright/test';

test('serves all 32 localized entry pages with reciprocal alternate links', async ({ page, request }) => {
  for (const locale of ['tr', 'en'] as const) {
    const other = locale === 'tr' ? 'en' : 'tr';
    await page.goto('./' + locale + '/');
    const routes = await page.locator('#term-cards h3 a').evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    expect(routes).toHaveLength(16);
    const results = await Promise.all(routes.map(async (route) => {
      const response = await request.get(route);
      expect(response.ok()).toBe(true);
      const html = await response.text();
      const reciprocal = html.match(new RegExp('<link rel="alternate" hreflang="' + other + '" href="([^"]+)"'))?.[1];
      expect(reciprocal).toBeDefined();
      expect(new URL(reciprocal!).pathname).toMatch(new RegExp('/plain-civic/' + other + '/[^/]+/$'));
      const counterpart = await request.get(new URL(new URL(reciprocal!).pathname, route).href);
      expect(counterpart.ok()).toBe(true);
      expect(await counterpart.text()).toContain('hreflang="' + locale + '" href="https://yunusemrekayadev.github.io' + new URL(route).pathname + '"');
      return reciprocal;
    }));
    expect(new Set(results).size).toBe(16);
  }
});
