import { isTopic, type Locale, type Topic } from './taxonomy.ts';

export type SearchCard = {
  key: string;
  title: string;
  topic: Topic;
  summary: string;
  aliases: string[];
  example?: string;
};

export type SearchState = { query: string; topic: Topic | 'all' };
export const queryLimit = 120;

export function fold(value: string, locale: Locale) {
  return value.toLocaleLowerCase(locale).normalize('NFKD').replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function stateFrom(url: URL): SearchState {
  const topic = url.searchParams.get('topic');
  return { topic: isTopic(topic) ? topic : 'all', query: (url.searchParams.get('q') ?? '').slice(0, queryLimit) };
}

export function stateTo(url: URL, state: SearchState) {
  if (state.query.trim()) url.searchParams.set('q', state.query.trim());
  else url.searchParams.delete('q');
  if (state.topic === 'all') url.searchParams.delete('topic');
  else url.searchParams.set('topic', state.topic);
  return url;
}

export function findCards(index: readonly SearchCard[], state: SearchState, locale: Locale) {
  const query = fold(state.query, locale);
  const parts = query ? [...new Set(query.split(' '))] : [];
  const collator = new Intl.Collator(locale);
  const matched = [];
  for (const card of index) {
    if (state.topic !== 'all' && card.topic !== state.topic) continue;
    const title = fold(card.title, locale);
    const aliases = card.aliases.map((value) => fold(value, locale));
    const text = [title, ...aliases, fold(card.summary, locale), fold(card.example ?? '', locale)].join(' ');
    if (!parts.every((part) => text.includes(part))) continue;
    const score = !query ? 0 : title === query ? 4 : title.startsWith(query) ? 3 :
      title.includes(query) ? 2 : aliases.some((alias) => alias.includes(query)) ? 1 : 0;
    matched.push({ card, score });
  }
  return matched.sort((a, b) => b.score - a.score || collator.compare(a.card.title, b.card.title))
    .map(({ card }) => card);
}

export function embeddedJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
