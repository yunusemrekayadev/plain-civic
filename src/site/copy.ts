import type { Locale, Topic } from '../domain/taxonomy.ts';

const english = {
  home: 'Glossary', about: 'About', skip: 'Skip to main content', language: 'Language',
  heroLabel: 'The municipal glossary', heroTitle: ['City terms,', 'in plain words.'],
  heroDescription: 'Understand the words you see in local budgets, planning notices, and everyday municipal services.',
  photoAlt: 'People walking past a public library and its tree-lined plaza',
  searchLabel: 'Search the glossary', searchPlaceholder: 'Try zoning plan or budget', searchButton: 'Search',
  popular: 'Start with', browse: 'Browse the glossary', all: 'All topics', filter: 'Filter by topic',
  termOne: 'term', termOther: 'terms', emptyTitle: 'No terms found',
  emptyHelp: 'Try another word or clear the topic filter.', clear: 'Clear filters',
  noScript: 'All terms are listed below. Enable JavaScript for live search and topic filters.',
  aboutTitle: 'About Plain Civic',
  aboutBody: 'Plain Civic explains everyday municipal language in Turkish and English. It uses examples from Türkiye and international references to show where each term appears in practice.',
  aboutNote: 'Local service names and processes vary by municipality.',
  back: 'Back to the glossary', breadcrumbs: 'Breadcrumb', translation: 'Turkish translation',
  related: 'Related terms', sources: 'Sources and examples', tr: 'Türkçe', en: 'English',
  notFound: 'Page not found', notFoundHelp: 'Use the glossary to find the term or topic you were looking for.',
  themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme',
};
type Copy = typeof english;
const turkish: Copy = {
  home: 'Sözlük', about: 'Hakkında', skip: 'Ana içeriğe geç', language: 'Dil',
  heroLabel: 'Belediye terimleri sözlüğü', heroTitle: ['Kent terimleri,', 'sade dille.'],
  heroDescription: 'Belediye bütçelerinde, imar duyurularında ve günlük hizmetlerde karşınıza çıkan terimleri öğrenin.',
  photoAlt: 'Ağaçlı bir meydanın yanındaki halk kütüphanesinin önünden geçen insanlar',
  searchLabel: 'Sözlükte ara', searchPlaceholder: 'Örn. imar planı veya bütçe', searchButton: 'Ara',
  popular: 'Başlangıç için', browse: 'Sözlüğe göz at', all: 'Tüm konular', filter: 'Konuya göre filtrele',
  termOne: 'terim', termOther: 'terim', emptyTitle: 'Terim bulunamadı',
  emptyHelp: 'Başka bir kelime deneyin veya konu filtresini temizleyin.', clear: 'Filtreleri temizle',
  noScript: 'Tüm terimler aşağıda listelenir. Arama ve konu filtreleri için JavaScript’i etkinleştirin.',
  aboutTitle: 'Plain Civic hakkında',
  aboutBody: 'Plain Civic, belediyelerde kullanılan terimleri Türkçe ve İngilizce olarak açıklar. Her terimin günlük hayatta nerede karşınıza çıkabileceğini Türkiye’den ve uluslararası kaynaklardan örneklerle gösterir.',
  aboutNote: 'Hizmet adları ve süreçler belediyeye göre değişebilir.',
  back: 'Sözlüğe dön', breadcrumbs: 'Gezinme yolu', translation: 'İngilizce karşılığı',
  related: 'İlgili terimler', sources: 'Kaynaklar ve örnekler', tr: 'Türkçe', en: 'English',
  notFound: 'Sayfa bulunamadı', notFoundHelp: 'Aradığınız terimi veya konuyu sözlükte bulabilirsiniz.',
  themeToDark: 'Koyu temaya geç', themeToLight: 'Açık temaya geç',
};
export const copy: Record<Locale, Copy> = { en: english, tr: turkish };
export const topicNames: Record<Locale, Record<Topic, string>> = {
  en: { government: 'Local government', planning: 'Urban planning', services: 'Municipal services', participation: 'Participation' },
  tr: { government: 'Yerel yönetim', planning: 'Kent planlama', services: 'Belediye hizmetleri', participation: 'Katılım' },
};
