export const locales = ['tr', 'en'] as const;
export type Locale = typeof locales[number];
export const topics = ['government', 'planning', 'services', 'participation'] as const;
export type Topic = typeof topics[number];
export const defaultLocale: Locale = 'tr';

export function isLocale(input: unknown): input is Locale {
  return locales.some((locale) => locale === input);
}

export function isTopic(input: unknown): input is Topic {
  return topics.some((topic) => topic === input);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'tr' ? 'en' : 'tr';
}

export function glossaryPath(base: string, locale: Locale, slug?: string) {
  const scope = base.replace(/\/+$/, '');
  return scope + '/' + locale + '/' + (slug ? slug + '/' : '');
}

export type TermMetadata = {
  key: string;
  locale: Locale;
  slug: string;
  title: string;
  topic: Topic;
  summary: string;
  aliases: string[];
  related: string[];
};

export function pairTerms<T extends { data: TermMetadata }>(entries: readonly T[]) {
  const pairs = new Map<string, Partial<Record<Locale, T>>>();
  const routes = new Set<string>();
  for (const entry of entries) {
    const { locale, key, slug } = entry.data;
    const route = locale + '/' + slug;
    if (routes.has(route)) throw new Error('Duplicate glossary route: ' + route);
    routes.add(route);
    const translations = pairs.get(key) ?? {};
    if (translations[locale]) throw new Error('Duplicate translation: ' + locale + '/' + key);
    translations[locale] = entry;
    pairs.set(key, translations);
  }

  const validated = new Map<string, Record<Locale, T>>();
  for (const [key, { tr, en }] of pairs) {
    if (!tr || !en) throw new Error('Missing Turkish or English translation for ' + key);
    if (tr.data.topic !== en.data.topic) throw new Error('Translations have different topics for ' + key);
    if (new Set([...tr.data.related, ...en.data.related]).has(key)) throw new Error('A term links to itself: ' + key);
    for (const related of [...tr.data.related, ...en.data.related]) {
      if (!pairs.has(related)) throw new Error('Missing related term ' + related + ' for ' + key);
    }
    validated.set(key, { tr, en });
  }
  return validated;
}
