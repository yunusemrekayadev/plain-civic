import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultLocale, glossaryPath, isLocale, isTopic, otherLocale, pairTerms, type TermMetadata } from '../src/domain/taxonomy.ts';

const tr: TermMetadata = {
  key: 'map', locale: 'tr', slug: 'imar-plani', title: 'İmar planı', topic: 'planning', summary: 'Local planning map',
  aliases: [], related: ['parcel'],
};
const en: TermMetadata = { ...tr, locale: 'en', slug: 'zoning-plan' };
const parcel: TermMetadata = { ...tr, key: 'parcel', slug: 'parsel', related: ['map'] };
const otherParcel: TermMetadata = { ...parcel, locale: 'en', slug: 'land-parcel' };
const entries = (...data: TermMetadata[]) => data.map((item) => ({ data: item }));

test('builds subpath-safe locale links and validates known languages and topics', () => {
  assert.equal(defaultLocale, 'tr');
  assert.equal(glossaryPath('/', 'en'), '/en/');
  assert.equal(glossaryPath('/plain-civic/', 'tr', 'imar-plani'), '/plain-civic/tr/imar-plani/');
  assert.equal(otherLocale('tr'), 'en');
  assert.equal(otherLocale('en'), 'tr');
  assert.equal(isLocale('de'), false);
  assert.equal(isLocale('tr'), true);
  assert.equal(isTopic('planning'), true);
  assert.equal(isTopic('unlisted'), false);
});

test('pairs both languages and rejects malformed cross-entry relationships', () => {
  const pairs = pairTerms(entries(tr, parcel, en, otherParcel));
  assert.equal(pairs.get('map')?.tr.data.slug, 'imar-plani');
  assert.equal(pairs.get('map')?.en.data.slug, 'zoning-plan');
  assert.throws(() => pairTerms(entries(tr)), /Missing Turkish or English/);
  assert.throws(() => pairTerms(entries(tr, tr)), /Duplicate glossary route/);
  assert.throws(() => pairTerms(entries(tr, { ...tr, slug: 'other-slug' })), /Duplicate translation/);
  assert.throws(() => pairTerms(entries(tr, { ...en, topic: 'services' }, parcel, otherParcel)), /different topics/);
  assert.throws(() => pairTerms(entries({ ...tr, related: ['map'] }, en, parcel, otherParcel)), /links to itself/);
  assert.throws(() => pairTerms(entries(tr, en)), /Missing related term/);
});
