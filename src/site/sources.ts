export const sourceKeys = [
  'council', 'budget', 'plan', 'reports', 'zoning', 'cadastre', 'public-space', 'web-access',
  'service-desk', 'waste', 'bulky', 'facilities', 'participation', 'planning-meeting', 'open-data',
] as const;
type SourceKey = typeof sourceKeys[number];
type Reference = { url: string; lang: 'tr' | 'en'; tr: string; en: string };

export const references: Record<SourceKey, Reference> = {
  council: {
    url: 'https://ibb.istanbul/ibb/buyuksehir-belediye-meclisi/meclis-kararlari-ve-karar-ozetleri/',
    lang: 'tr', tr: 'İBB · Meclis kararları ve özetleri', en: 'Istanbul Metropolitan Municipality · Council decisions',
  },
  budget: {
    url: 'https://ibb.istanbul/ibb/butce-ve-yatirimlar/',
    lang: 'tr', tr: 'İBB · Bütçe ve yatırımlar', en: 'Istanbul Metropolitan Municipality · Budget and investment',
  },
  plan: {
    url: 'https://uploads.ibb.istanbul/uploads/2025_2029_IBB_Stratejik_Plani_7e6cb685d8.pdf',
    lang: 'tr', tr: 'İBB · Stratejik plan örneği (PDF)', en: 'Istanbul Metropolitan Municipality · Example strategic plan (PDF)',
  },
  reports: {
    url: 'https://ibb.istanbul/ibb/faaliyet-raporlari/',
    lang: 'tr', tr: 'İBB · Faaliyet raporları', en: 'Istanbul Metropolitan Municipality · Annual activity reports',
  },
  zoning: {
    url: 'https://sehirplanlama.ibb.istanbul/calisilan-planlar/',
    lang: 'tr', tr: 'İBB Şehir Planlama Müdürlüğü · Çalışılan planlar', en: 'Istanbul planning department · Plans in progress',
  },
  cadastre: {
    url: 'https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama',
    lang: 'tr', tr: 'Tapu ve Kadastro Genel Müdürlüğü · Parsel sorgulama', en: 'Türkiye’s Land Registry and Cadastre · Parcel lookup',
  },
  'public-space': {
    url: 'https://unhabitat.org/what-we-do/programmes/global-public-space-programme',
    lang: 'en', tr: 'BM Habitat · Kamusal Alan Programı', en: 'UN-Habitat · Global Public Space Programme',
  },
  'web-access': {
    url: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
    lang: 'en', tr: 'W3C · Web erişilebilirliğine giriş', en: 'W3C · Introduction to Web Accessibility',
  },
  'service-desk': {
    url: 'https://cozummerkezi.ibb.istanbul/',
    lang: 'tr', tr: 'İBB · Çözüm Merkezi', en: 'Istanbul Metropolitan Municipality · Municipal service desk',
  },
  waste: {
    url: 'https://www.nyc.gov/site/dsny/collection/residents/trash.page',
    lang: 'en', tr: 'New York Temizlik Dairesi · Evsel atık toplama örneği', en: 'NYC Department of Sanitation · Residential collection example',
  },
  bulky: {
    url: 'https://www.nyc.gov/site/dsny/collection/get-rid-of/large-items.page',
    lang: 'en', tr: 'New York Temizlik Dairesi · Büyük eşyaların toplanması', en: 'NYC Department of Sanitation · Large items',
  },
  facilities: {
    url: 'https://tesisler.ibb.istanbul/List/index',
    lang: 'tr', tr: 'İBB · Belediye tesisleri rehberi', en: 'Istanbul Metropolitan Municipality · Facilities directory',
  },
  participation: {
    url: 'https://www.oecd.org/en/publications/oecd-guidelines-for-citizen-participation-processes_f765caf6-en.html',
    lang: 'en', tr: 'OECD · Yurttaş katılımı rehberi', en: 'OECD · Guidelines for Citizen Participation Processes',
  },
  'planning-meeting': {
    url: 'https://sehirplanlama.ibb.istanbul/beyoglunun-gelecegine-yon-verecek-plan-calismalari-katilimci-planlama-sureci-kamuoyu-tanitim-toplantisi-ile-basladi/',
    lang: 'tr', tr: 'İBB Şehir Planlama Müdürlüğü · Beyoğlu’nda katılımcı planlama toplantısı',
    en: 'Istanbul planning department · Participatory planning meeting in Beyoğlu',
  },
  'open-data': {
    url: 'https://acikveri.bizizmir.com/tr/about',
    lang: 'tr', tr: 'İzmir Büyükşehir Belediyesi · Açık Veri Portalı',
    en: 'Izmir Metropolitan Municipality · Open Data Portal',
  },
};
