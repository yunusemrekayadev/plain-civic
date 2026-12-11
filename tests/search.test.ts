import assert from 'node:assert/strict';
import { test } from 'node:test';
import { embeddedJson, findCards, fold, queryLimit, stateFrom, stateTo, type SearchCard } from '../src/domain/search.ts';

const cards: SearchCard[] = [
  { key: 'zoning', title: 'İmar planı', topic: 'planning', summary: 'Arazi kullanımını gösteren plan', aliases: ['zoning plan'] },
  { key: 'parcel', title: 'Parsel', topic: 'planning', summary: 'İmar planı haritasında gösterilebilir', aliases: ['ada parsel', 'land parcel'] },
  { key: 'budget', title: 'Belediye bütçesi', topic: 'government', summary: 'Gelir ve harcamaları gösterir', aliases: ['municipal budget'] },
  { key: 'plan', title: 'İmar planı süreci', topic: 'planning', summary: 'Duyuru ve hazırlık aşamaları', aliases: ['planning process'] },
  { key: 'notice', title: 'Nazım imar planı', topic: 'planning', summary: 'Nerede hangi kullanımın planlandığını gösterir', aliases: [] },
];

test('normalizes Turkish characters, dotless i, uppercase and punctuation', () => {
  assert.equal(fold(' İMAR—PLANI, ÇAĞRI! ', 'tr'), 'imar plani cagri');
  assert.equal(fold('IĞDIR ıslak', 'tr'), 'igdir islak');
  assert.equal(fold('Municipal—BUDGET', 'en'), 'municipal budget');
  assert.equal(fold('İmar Planı', 'en'), 'imar plani');
});

test('ranks exact, prefix, substring, alias and summary hits in order', () => {
  const state = { query: 'IMAR PLANI', topic: 'planning' } as const;
  assert.deepEqual(findCards(cards, state, 'tr').map(({ key }) => key), ['zoning', 'plan', 'notice', 'parcel']);
  assert.deepEqual(findCards(cards, { query: 'municipal budget', topic: 'all' }, 'tr').map(({ key }) => key), ['budget']);
  assert.deepEqual(findCards(cards, { query: 'zoning', topic: 'services' }, 'en'), []);
  assert.equal(findCards(cards, { query: '', topic: 'planning' }, 'tr').length, 4);
  assert.equal(findCards(cards, { query: 'Parsel parsel ada', topic: 'all' }, 'tr')[0].key, 'parcel');
});

test('round-trips bounded shareable query state and ignores unknown topics', () => {
  const url = new URL('https://example.com/plain-civic/tr/?unused=1#glossary');
  assert.deepEqual(stateFrom(url), { query: '', topic: 'all' });
  stateTo(url, { query: '  bütçe  ', topic: 'government' });
  assert.deepEqual(stateFrom(url), { query: 'bütçe', topic: 'government' });
  assert.equal(url.hash, '#glossary');
  assert.equal(url.searchParams.get('unused'), '1');
  url.searchParams.set('q', 'a'.repeat(queryLimit + 50));
  url.searchParams.set('topic', 'unknown');
  assert.equal(stateFrom(url).query.length, queryLimit);
  assert.equal(stateFrom(url).topic, 'all');
  stateTo(url, { query: '', topic: 'all' });
  assert.equal(url.search, '?unused=1');
});

test('embeds JSON without allowing content to close the script element', () => {
  const value = { title: '</script><strong>&' };
  const encoded = embeddedJson(value);
  assert.equal(encoded.includes('<'), false);
  assert.deepEqual(JSON.parse(encoded), value);
});
