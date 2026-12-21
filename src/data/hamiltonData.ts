export type Lang = 'tr' | 'en';

export type WorkCategory = 'all' | 'track' | 'fashion' | 'impact' | 'film';
export type EraFilter = 'all' | 'early' | 'mclaren' | 'mercedes' | 'ferrari';
export type RefCategory = 'all' | 'stats' | 'bio' | 'projects' | 'media';

export interface VideoResource {
  id: string;
  index: string;
  categoryLabel: LocalizedText;
  title: string;
  description: LocalizedText;
  channel: string;
  url: string;
  accent: string;
  cover: string;
  coverAlt: LocalizedText;
}

export interface QuoteEntry {
  id: string;
  type: 'self' | 'about';
  text: LocalizedText;
  author: string;
  context?: LocalizedText;
}

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface StatItem {
  id: string;
  value: number;
  decimals?: number;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface TeamEraSummary {
  id: string;
  team: string;
  years: string;
  accent: string;
  wins: number;
  poles: number;
  titles: number;
  illustration: string;
  illustrationAlt: LocalizedText;
  illustrationNote: LocalizedText;
  objectPositionClass: string;
  summary: LocalizedText;
}

export interface WorkItem {
  id: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
  highlights: { tr: string[]; en: string[] };
  image?: string;
  imageAlt?: LocalizedText;
  plateCode?: string;
  plateStat?: LocalizedText;
  featured?: boolean;
  sourceUrl: string;
  sourceName: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  era: Exclude<EraFilter, 'all'>;
  eraLabel: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  metric: LocalizedText;
}

export interface VerifiedRecordItem {
  id: string;
  title: LocalizedText;
  displayValue: string;
  ratio: number; // Strictly derived from real official career percentages/ratios (0..1)
  ratioLabel: LocalizedText;
  shortNote: LocalizedText;
  details: LocalizedText;
  benchmarkRace: LocalizedText;
  sourceName: string;
}

export interface ReferenceItem {
  id: string;
  index: string;
  category: Exclude<RefCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: string;
  publisher: string;
  year: string;
  url: string;
  note: LocalizedText;
}

export const HERO_IMAGE = '/src/assets/images/hero_f1_crimson_1797771342017.jpg';
export const HERO_ILLUSTRATION =
  '/src/assets/images/lh_illustrated_ferrari_1797771946543.jpg';

export const UI_COPY = {
  brand: 'LEWIS HAMILTON',
  nav: {
    home: { tr: 'Ana Sayfa', en: 'Home' },
    about: { tr: 'Hakkında', en: 'About' },
    works: { tr: 'Çalışmalar', en: 'Works' },
    timeline: { tr: 'Kariyer', en: 'Career' },
    inspiration: { tr: 'İlham', en: 'Inspiration' },
    references: { tr: 'Kaynakça', en: 'Sources' },
  },
  hero: {
    kicker: {
      tr: '7× Formula 1 Dünya Şampiyonu · Numara 44',
      en: '7× Formula 1 World Champion · Car 44',
    },
    title: {
      tr: 'Hızın Sınırlarını Yeniden Çizen Miras',
      en: 'A Legacy That Redefined Racing Speed',
    },
    lead: {
      tr: "Formula 1 ve Hamilton tutkunları için doğrulanmış bir hayran sayfası. Stevenage'den Maranello'ya uzanan 403 yarışlık yolculuğu, rekorları ve pist dışı projeleri tek bir çatı altında keşfedin.",
      en: 'A verified fan hub for Formula 1 and Lewis Hamilton enthusiasts. Explore his 403-race journey from Stevenage to Maranello, official records, and off-track projects in one place.',
    },
    primaryCta: {
      tr: 'Çalışmaları İncele',
      en: 'Explore Works',
    },
    secondaryCta: {
      tr: 'Çizim Galerisi',
      en: 'Art Gallery',
    },
    caption: {
      tr: 'Scuderia Ferrari Dönemi · 2025 – 2026 Sezonları',
      en: 'Scuderia Ferrari Era · 2025 – 2026 Seasons',
    },
  },
  marqueeOne: {
    tr: [
      '7 Dünya Şampiyonluğu',
      '106 Grand Prix Galibiyeti',
      '105 Pole Pozisyonu',
      '209 Podyum',
      '70 En Hızlı Tur',
      '9 Britanya GP Zaferi',
      'McLaren · Mercedes · Ferrari',
    ],
    en: [
      '7 World Championships',
      '106 Grand Prix Wins',
      '105 Pole Positions',
      '209 Podiums',
      '70 Fastest Laps',
      '9 British GP Wins',
      'McLaren · Mercedes · Ferrari',
    ],
  },
  marqueeTwo: {
    tr: [
      'Mission 44',
      'Dawn Apollo Films',
      'APXGP F1 Filmi',
      'TommyXLewis',
      'Dior Kapsül',
      'Plus 44',
      'Almave',
    ],
    en: [
      'Mission 44',
      'Dawn Apollo Films',
      'APXGP F1 Film',
      'TommyXLewis',
      'Dior Capsule',
      'Plus 44',
      'Almave',
    ],
  },
  about: {
    kicker: { tr: '01 · Biyografi ve Hikaye', en: '01 · Biography & Story' },
    title: {
      tr: 'Karting Pistlerinden Küresel İkonluğa',
      en: 'From Karting Tracks to Global Icon',
    },
    paragraph1: {
      tr: '7 Ocak 1985’te İngiltere’nin Stevenage kentinde doğan Lewis Carl Davidson Hamilton, babası Anthony Hamilton’ın desteğiyle uzaktan kumandalı arabalardan geçerek karting kariyerine 1993 yılında, 8 yaşındayken İngiltere’deki Rye House pistinde başladı. 1998 yılında henüz 13 yaşındayken McLaren Genç Sürücü Programı’na dahil edilerek tarihe geçen ilk büyük adımını attı.',
      en: 'Born on January 7, 1985, in Stevenage, England, Lewis Carl Davidson Hamilton progressed from radio-controlled cars with his father Anthony Hamilton’s support and began his karting career in 1993, at age 8, at the Rye House circuit in England. At age 13 in 1998, he joined the McLaren Young Driver Programme.',
    },
    paragraph2: {
      tr: '2007’de çaylak sezonunda dört Grand Prix kazanıp şampiyonluğu yalnızca bir puanla kaçırdıktan sonra, 2008’de Brezilya Grand Prix’sinin son virajında tarih yazarak 98 puanla Formula 1’in ilk siyahi dünya şampiyonu oldu. Mercedes-AMG Petronas ile 2014–2020 arasında altı şampiyonluk daha kazanarak Michael Schumacher’in yedi şampiyonluk rekoruna ortak oldu ve Aralık 2021’de Windsor Kalesi’nde şövalyelik unvanını aldı.',
      en: 'After winning four Grands Prix and missing the 2007 title by one point as a rookie, he clinched his maiden crown at the final corner of the 2008 Brazilian Grand Prix with 98 points—becoming Formula 1’s first Black world champion. Six more titles with Mercedes-AMG Petronas (2014–2020) tied Michael Schumacher’s record of seven, and he was knighted at Windsor Castle in December 2021.',
    },
    paragraph3: {
      tr: '2025’te Scuderia Ferrari’ye geçişiyle kariyerinin yeni bölümünü açan Hamilton, 2026 sezonunda Barselona-Katalonya Grand Prix’sinde kırmızı tulumla ilk zaferini kazandı ve sezonu 283 puan ve 7 podyumla 5. sırada tamamladı.',
      en: 'Moving to Scuderia Ferrari in 2025, Hamilton secured his milestone first victory in Ferrari red at the 2026 Barcelona-Catalunya Grand Prix, finishing 5th in the standings with 283 points and 7 podiums.',
    },
    motto: '“Still I Rise”',
    mottoNote: {
      tr: 'Maya Angelou’nun aynı adlı şiirinden esinlenen ve Hamilton’ın kasklarında yer alan imza mottosu. Kaynak: Formula 1® Resmi Arşivi.',
      en: 'Hamilton’s signature motto inspired by Maya Angelou’s poem, famously featured across his helmets. Source: Formula 1® Official.',
    },
  },
  works: {
    kicker: { tr: '02 · Seçilmiş Çalışmalar', en: '02 · Selected Works' },
    title: {
      tr: 'Pist İçi Zaferler ve Pist Dışı Projeler',
      en: 'On-Track Triumphs & Off-Track Ventures',
    },
    subtitle: {
      tr: 'Kategorilere göre filtreleyerek doğrulanmış Formula 1 başarılarını, moda koleksiyonlarını, sosyal etki ve sinema projelerini inceleyin.',
      en: 'Filter by category to explore verified Formula 1 achievements, fashion lines, social impact initiatives, and cinema projects.',
    },
    filters: {
      all: { tr: 'Tümü', en: 'All' },
      track: { tr: 'Pist İçi', en: 'On-Track' },
      fashion: { tr: 'Moda ve Tarz', en: 'Fashion' },
      impact: { tr: 'Sosyal Etki', en: 'Social Impact' },
      film: { tr: 'Sinema ve Girişim', en: 'Film & Ventures' },
    },
    openModal: { tr: 'Detayı Gör', en: 'View Details' },
    closeModal: { tr: 'Kapat', en: 'Close' },
    highlightsTitle: { tr: 'Doğrulanmış Başlıklar', en: 'Verified Highlights' },
    sourceLink: { tr: 'Kaynakçada Gör', en: 'View in Sources' },
  },
  timeline: {
    kicker: {
      tr: '03 · Zaman Çizelgesi ve Resmi Rekorlar',
      en: '03 · Timeline & Official Records',
    },
    title: {
      tr: 'Kronolojik Yolculuk ve Doğrulanmış Veriler',
      en: 'Career Chronology & Verified Records',
    },
    subtitle: {
      tr: '1993’ten 2026’ya dönüm noktalarını takım dönemine göre filtreleyin. Sağdaki panelde keyfi puanlar yerine yalnızca resmi Wikipedia ve Formula 1 istatistikleri yer alır.',
      en: 'Filter milestones from 1993 to 2026 by team era. The right panel displays strictly verified official Formula 1 and Wikipedia figures—no arbitrary ratings.',
    },
    eraFilters: {
      all: { tr: 'Tüm Yıllar', en: 'All Eras' },
      early: { tr: 'Gençlik', en: 'Early Years' },
      mclaren: { tr: 'McLaren', en: 'McLaren' },
      mercedes: { tr: 'Mercedes', en: 'Mercedes' },
      ferrari: { tr: 'Ferrari', en: 'Ferrari' },
    },
    recordsHeading: {
      tr: 'Resmi Rekorlar ve Oranlar',
      en: 'Official Records & Rates',
    },
    recordsNote: {
      tr: '403 yarışlık toplam kariyer üzerinden gerçek yüzdeler ve F1 rekorları',
      en: 'Verified ratios and F1 records across 403 career Grand Prix entries',
    },
    benchmarkLabel: {
      tr: 'Doğrulanmış Referans',
      en: 'Verified Benchmark',
    },
  },
  inspiration: {
    kicker: {
      tr: '04 · İlham, Videolar ve Sözler',
      en: '04 · Inspiration, Videos & Quotes',
    },
    title: {
      tr: 'Hayatını Anlatan Videolar ve Sözler',
      en: 'Inspiring Videos & Memorable Quotes',
    },
    subtitle: {
      tr: 'Gençlere ve çocuklara ilham veren belgeseller, kariyer anları ve Vikisöz’den derlenen sözler tek sekmede. Videolar doğrudan YouTube üzerinde açılır.',
      en: 'Documentaries, defining race moments that inspire young fans, and curated quotes from Wikiquote. Video cards open directly on YouTube.',
    },
    tabs: {
      all: { tr: 'Tümü', en: 'All' },
      videos: { tr: 'Videolar', en: 'Videos' },
      quotes: { tr: 'Sözler', en: 'Quotes' },
    },
    videosHeading: {
      tr: 'Seçilmiş YouTube Videoları',
      en: 'Curated YouTube Videos',
    },
    watchOnYoutube: {
      tr: 'YouTube’da İzle',
      en: 'Watch on YouTube',
    },
    selfQuotesHeading: {
      tr: 'Kendi Sözleri',
      en: 'In His Own Words',
    },
    aboutQuotesHeading: {
      tr: 'Hakkında Söylenenler',
      en: 'What Legends Said',
    },
    wikiquoteAttribution: {
      tr: 'Sözlerin kaynağı: Vikisöz (tr.wikiquote.org) · Tüm video ve söz kaynakları Kaynakça bölümünde listelenmiştir.',
      en: 'Quotes source: Vikisöz / Wikiquote (tr.wikiquote.org) · All video and quote citations appear in the Sources section.',
    },
  },
  references: {
    kicker: { tr: '05 · Kaynakça ve Doğrulama', en: '05 · Sources & Verification' },
    title: {
      tr: 'Doğrulanmış Bilgi Kaynakları',
      en: 'Verified Research Sources',
    },
    subtitle: {
      tr: 'Bu hayran sayfasındaki tüm yarış istatistikleri, kronolojik tarihler, video referansları ve sözler aşağıdaki resmi ve güvenilir kaynaklardan kontrol edilmiştir.',
      en: 'Every race statistic, timeline milestone, video reference, and quote on this fan page is verified against the official and public sources listed below.',
    },
    filters: {
      all: { tr: 'Tüm Kaynaklar', en: 'All Sources' },
      stats: { tr: 'İstatistikler', en: 'Statistics' },
      bio: { tr: 'Biyografi', en: 'Biography' },
      projects: { tr: 'Projeler', en: 'Projects' },
      media: { tr: 'Videolar ve Sözler', en: 'Videos & Quotes' },
    },
    openSource: { tr: 'Kaynak Künyesi', en: 'Citation' },
  },
  footer: {
    note: {
      tr: 'Formula 1 ve Sir Lewis Hamilton tutkunları için hazırlanmış bağımsız hayran sayfası. Tüm veriler 2026 sezon sonu itibarıyla Wikipedia ve Formula 1 resmi kayıtlarıyla karşılaştırılmıştır.',
      en: 'Independent fan page built for Formula 1 and Sir Lewis Hamilton enthusiasts. Data cross-checked with Wikipedia and official Formula 1 records through the 2026 season.',
    },
    backToTop: { tr: 'Yukarı Çık', en: 'Back to Top' },
  },
};

export const CAREER_STATS: StatItem[] = [
  {
    id: 'titles',
    value: 7,
    label: { tr: 'Dünya Şampiyonluğu', en: 'World Titles' },
    sublabel: { tr: 'M. Schumacher ile ortak rekor', en: 'Joint record with M. Schumacher' },
  },
  {
    id: 'wins',
    value: 106,
    label: { tr: 'Grand Prix Galibiyeti', en: 'Race Wins' },
    sublabel: { tr: '%26,3 galibiyet oranı (403 yarış)', en: '26.3% win rate (403 entries)' },
  },
  {
    id: 'poles',
    value: 105,
    label: { tr: 'Pole Pozisyonu', en: 'Pole Positions' },
    sublabel: { tr: '%26,1 pole oranı', en: '26.1% pole rate' },
  },
  {
    id: 'podiums',
    value: 209,
    label: { tr: 'Podyum Derecesi', en: 'Podium Finishes' },
    sublabel: { tr: '70 en hızlı tur ile', en: 'Alongside 70 fastest laps' },
  },
  {
    id: 'points',
    value: 5301.5,
    decimals: 1,
    label: { tr: 'Kariyer Puanı', en: 'Career Points' },
    sublabel: { tr: '403 Grand Prix başlangıcı', en: '403 Grand Prix entries' },
  },
];

export const TEAM_ERAS: TeamEraSummary[] = [
  {
    id: 'mclaren',
    team: 'McLaren-Mercedes',
    years: '2007 – 2012',
    accent: '#C8A96A',
    wins: 21,
    poles: 26,
    titles: 1,
    illustration: '/src/assets/images/lh_illustrated_mclaren_1797771947722.jpg',
    illustrationAlt: {
      tr: 'Beyaz-kırmızı yarış tulumu ve sarı kaskıyla genç Lewis Hamilton illüstrasyonu',
      en: 'Original cel-shaded illustration of young rookie Lewis Hamilton holding a yellow helmet',
    },
    illustrationNote: {
      tr: 'Özgün Çizim · Telifsiz Çaylak Dönemi Portresi',
      en: 'Original Artwork · Copyright-Free Rookie Era Portrait',
    },
    objectPositionClass: 'object-top',
    summary: {
      tr: 'Tarihi çaylak sezonu (2007) ve 2008’de Interlagos’ta 98 puanla gelen ilk Dünya Şampiyonluğu.',
      en: 'Historic 2007 rookie debut and his maiden 2008 World Championship clinched with 98 points at Interlagos.',
    },
  },
  {
    id: 'mercedes',
    team: 'Mercedes-AMG Petronas',
    years: '2013 – 2024',
    accent: '#F5F7FA',
    wins: 84,
    poles: 78,
    titles: 6,
    illustration: '/src/assets/images/lh_illustrated_mercedes_1797771946986.jpg',
    illustrationAlt: {
      tr: 'Siyah yarış tulumu ve güneş gözlüğüyle profil Lewis Hamilton illüstrasyonu',
      en: 'Original cel-shaded side-profile illustration of Lewis Hamilton in dark racing suit and sunglasses',
    },
    illustrationNote: {
      tr: 'Özgün Çizim · Telifsiz Hibrit Çağ Profili',
      en: 'Original Artwork · Copyright-Free Hybrid Era Profile',
    },
    objectPositionClass: 'object-top',
    summary: {
      tr: '2014–2020 arasında 6 dünya şampiyonluğu ve 12 sezonda toplam 84 Grand Prix zaferi.',
      en: 'Six World Championships between 2014 and 2020 and 84 Grand Prix wins across 12 seasons.',
    },
  },
  {
    id: 'ferrari',
    team: 'Scuderia Ferrari',
    years: '2025 – 2026',
    accent: '#E10600',
    wins: 1,
    poles: 1,
    titles: 0,
    illustration: '/src/assets/images/lh_illustrated_ferrari_1797771946543.jpg',
    illustrationAlt: {
      tr: 'Kırmızı panjurlu beyaz villa önünde siyah paltosuyla Lewis Hamilton ve kırmızı spor otomobil illüstrasyonu',
      en: 'Original cel-shaded illustration of Lewis Hamilton in a black overcoat outside a red-shuttered villa with a crimson sports car',
    },
    illustrationNote: {
      tr: 'Özgün Çizim · Telifsiz Maranello Sahnesi',
      en: 'Original Artwork · Copyright-Free Maranello Scene',
    },
    objectPositionClass: 'object-[68%_22%]',
    summary: {
      tr: '2025 geçiş sezonunun (156 puan) ardından 2026’da Barselona-Katalonya’da gelen ilk Ferrari zaferi ve 7 podyum.',
      en: 'Following a 2025 adaptation season (156 pts), secured his maiden Ferrari victory at Barcelona-Catalunya and 7 podiums in 2026.',
    },
  },
];

export const WORKS_DATA: WorkItem[] = [
  {
    id: 'ferrari-barcelona-2026',
    category: 'track',
    categoryLabel: { tr: 'Pist İçi', en: 'On-Track' },
    year: '2026',
    title: {
      tr: 'Ferrari ile İlk Zafer: Barselona-Katalonya',
      en: 'Maiden Ferrari Victory: Barcelona-Catalunya',
    },
    subtitle: {
      tr: 'Kariyerinin 106. galibiyeti ve 105. pole pozisyonu',
      en: '106th career victory alongside his 105th pole position',
    },
    description: {
      tr: '2025’teki uyum sezonunun ardından 2026’da Ferrari ile 283 puan toplayıp İspanya’da kırmızı tulumla ilk Grand Prix zaferine ulaştı.',
      en: 'After his 2025 adaptation season, Hamilton scored 283 points in 2026 and earned his milestone first victory for Scuderia Ferrari in Spain.',
    },
    details: {
      tr: '2025 sezonunu 24 yarış sonunda 156 puanla podyumsuz 6. sırada tamamlayan Hamilton, 2026 sezonunda 23 yarışta 283 puan, 7 podyum, 1 pole pozisyonu ve Barselona-Katalonya Grand Prix galibiyetiyle şampiyona sıralamasında 5. sıraya yükseldi.',
      en: 'After ending 2025 winless with 156 points in 6th place across 24 races, Hamilton improved in 2026 to finish 5th overall with 283 points, 7 podiums, 1 pole, and victory at the Barcelona-Catalunya Grand Prix.',
    },
    highlights: {
      tr: [
        '2026 sezonunda 283 puan, 1 galibiyet ve 7 podyum',
        'Kariyer toplamında 106 galibiyet, 105 pole ve 209 podyum',
        'McLaren, Mercedes ve Ferrari olmak üzere 3 farklı takımla galibiyet',
      ],
      en: [
        '283 points, 1 victory, and 7 podiums in 2026',
        'Raised career totals to 106 wins, 105 poles, and 209 podiums',
        'Grand Prix winner with McLaren, Mercedes, and Ferrari',
      ],
    },
    image: '/src/assets/images/work_ferrari_barcelona_1797771340010.jpg',
    imageAlt: {
      tr: 'Alacakaranlıkta Barselona virajında yüksek hızda ilerleyen kırmızı Formula 1 aracı',
      en: 'Crimson Formula 1 car cornering through a dusk circuit with glowing brake discs',
    },
    featured: true,
    sourceUrl: 'https://www.ferrari-stat.com',
    sourceName: 'Ferrari-Stat / Formula 1®',
  },
  {
    id: 'mercedes-dynasty',
    category: 'track',
    categoryLabel: { tr: 'Pist İçi', en: 'On-Track' },
    year: '2014 – 2020',
    title: {
      tr: 'Gümüş Oklar Çağı: 6 Şampiyonluk',
      en: 'Silver Arrows Dynasty: 6 World Titles',
    },
    subtitle: {
      tr: '2014, 2015, 2017, 2018, 2019 ve 2020 şampiyonlukları',
      en: 'World titles in 2014, 2015, 2017, 2018, 2019, and 2020',
    },
    description: {
      tr: 'Mercedes-AMG Petronas ile 12 sezonda 84 Grand Prix galibiyeti ve 78 pole pozisyonu elde ederek rekorlara imza attı.',
      en: 'Collected 84 Grand Prix victories and 78 pole positions across 12 seasons with Mercedes-AMG Petronas.',
    },
    details: {
      tr: '2013’te McLaren’dan Mercedes’e geçişi motor sporları tarihinin en etkili transferlerinden biri oldu. 2020 Türkiye Grand Prix’sinde 7. şampiyonluğunu ilan ederek Michael Schumacher’in rekoruna ortak oldu. Silverstone’da ise toplam 9 kez Britanya Grand Prix’sini kazanarak tüm zamanların rekorunu kırdı.',
      en: 'His 2013 switch from McLaren to Mercedes became one of motorsport’s defining eras. He matched Michael Schumacher’s record of 7 titles at the 2020 Turkish Grand Prix and holds the all-time record of 9 British Grand Prix victories at Silverstone.',
    },
    highlights: {
      tr: [
        '2014–2020 arasında 7 sezonda 6 dünya şampiyonluğu',
        '2020 Türkiye GP’siyle 7. şampiyonluk (ortak rekor)',
        'Silverstone’da rekor 9 Britanya Grand Prix galibiyeti',
      ],
      en: [
        '6 championships in 7 seasons (2014–2020)',
        'Clinched record-tying 7th title at the 2020 Turkish GP',
        'All-time record 9 wins at the British Grand Prix',
      ],
    },
    image: '/src/assets/images/work_mercedes_silver_1797771342343.jpg',
    imageAlt: {
      tr: 'Gece yağmuru altında stadyum ışıklarıyla yarışan gümüş-siyah Formula 1 aracı',
      en: 'Metallic silver and black Formula 1 car speeding through heavy night rain spray',
    },
    sourceUrl: 'https://www.formula1.com/en/drivers/lewis-hamilton',
    sourceName: 'Formula 1® Official',
  },
  {
    id: 'mission-44',
    category: 'impact',
    categoryLabel: { tr: 'Sosyal Etki', en: 'Social Impact' },
    year: '2021 – Günümüz',
    title: {
      tr: 'Mission 44 ve Hamilton Komisyonu',
      en: 'Mission 44 & The Hamilton Commission',
    },
    subtitle: {
      tr: '20 milyon £ başlangıç bağışıyla kurulan eğitim vakfı',
      en: 'Foundation launched with a £20M personal donation',
    },
    description: {
      tr: 'Yetersiz temsil edilen gençlerin STEM eğitimi ve motor sporları kariyerlerine erişimini artırmayı hedefleyen hayır vakfı.',
      en: 'A charitable foundation advancing inclusive education and STEM motorsport pathways for underrepresented youth.',
    },
    details: {
      tr: 'Kraliyet Mühendislik Akademisi (Royal Academy of Engineering) ile yürütülen The Hamilton Commission raporu Temmuz 2021’de yayımlandı. Bu bulgular ışığında kurulan Mission 44; burs programları, kapsayıcı eğitim girişimleri ve F1 takımlarıyla ortaklıklarla çeşitliliği destekliyor.',
      en: 'Built on the July 2021 findings of The Hamilton Commission with the Royal Academy of Engineering, Mission 44 funds scholarships, educator support, and direct diversity partnerships across motorsport.',
    },
    highlights: {
      tr: [
        '20 milyon £ kişisel başlangıç fonlaması',
        'Royal Academy of Engineering ortak araştırması',
        'Motorsport Scholars burs ve mentorluk programları',
      ],
      en: [
        '£20 million founding personal commitment',
        'Joint research with the Royal Academy of Engineering',
        'Motorsport Scholars education and career pathways',
      ],
    },
    image: '/src/assets/images/work_mission44_stem_1797771343528.jpg',
    imageAlt: {
      tr: 'Koyu çalışma masasında duran gümüş-karbon aerodinamik rüzgar tüneli ölçek modeli',
      en: 'Precision silver carbon-fiber aerodynamic race car scale model in a modern engineering lab',
    },
    sourceUrl: 'https://mission44.org',
    sourceName: 'Mission 44 Official',
  },
  {
    id: 'dawn-apollo-f1-movie',
    category: 'film',
    categoryLabel: { tr: 'Sinema ve Girişim', en: 'Film & Ventures' },
    year: '2022 – 2025',
    title: {
      tr: 'Dawn Apollo Films ve F1 Filmi (APXGP)',
      en: 'Dawn Apollo Films & The F1 Movie',
    },
    subtitle: {
      tr: 'Apple Original Films yapımı sinema prodüksiyonu',
      en: 'Feature film production with Apple Original Films',
    },
    description: {
      tr: 'Dawn Apollo Films çatısı altında Brad Pitt başrollü APXGP F1 filminin yapımcılığı ve teknik gerçekçilik danışmanlığı.',
      en: 'Produced via Dawn Apollo Films, contributing technical authenticity and creative oversight to the APXGP feature film.',
    },
    details: {
      tr: 'Yönetmen Joseph Kosinski ve yapımcı Jerry Bruckheimer ile birlikte çalışan Hamilton, kurgusal APXGP takımını konu alan filmde senaryo, oyuncu seçimi ve pist üstü gerçekçiliği yakından denetledi.',
      en: 'Working alongside director Joseph Kosinski and producer Jerry Bruckheimer, Hamilton oversaw racing accuracy, script details, and casting for the APXGP feature film starring Brad Pitt and Damson Idris.',
    },
    highlights: {
      tr: [
        'Brad Pitt ve Damson Idris ile APXGP takımı kurgusu',
        'Gerçek Formula 1 hafta sonlarında çekim süreci',
        'Teknik danışmanlık ve yapımcı katkısı',
      ],
      en: [
        'Fictional APXGP team starring Brad Pitt & Damson Idris',
        'Filmed during real Formula 1 Grand Prix weekends',
        'Producer credit and technical accuracy oversight',
      ],
    },
    image: '/src/assets/images/work_film_cinema_1797771341970.jpg',
    imageAlt: {
      tr: 'Alacakaranlıkta F1 pit garajında karbon yarış aracı yanında sinema kamerası düzeneği',
      en: 'Cinema camera rig beside a matte black open-wheel race car inside a Formula 1 garage at dusk',
    },
    sourceUrl: 'https://www.gpfans.com',
    sourceName: 'GPFans / Apple Original Films',
  },
  {
    id: 'fashion-tommy-dior',
    category: 'fashion',
    categoryLabel: { tr: 'Moda ve Tarz', en: 'Fashion' },
    year: '2018 – Günümüz',
    title: {
      tr: 'TommyXLewis, Dior ve Plus 44',
      en: 'TommyXLewis, Dior & Plus 44',
    },
    subtitle: {
      tr: 'Moda evleri ve bağımsız sokak giyimi projeleri',
      en: 'Luxury capsules and independent streetwear design',
    },
    description: {
      tr: 'Tommy Hilfiger kapsül serileri, Dior ile sürdürülebilir koleksiyon ve kendi kurduğu Plus 44 (+44) yaşam tarzı markası.',
      en: 'Multi-season TommyXLewis collaborations, a sustainable Dior capsule, and his independent apparel brand Plus 44 (+44).',
    },
    details: {
      tr: 'Uzun yıllar Tommy Hilfiger ile TommyXLewis koleksiyonlarına imza atan Hamilton, ardından Dior ile sürdürülebilirlik ve Afrofütürist çizgiler taşıyan bir kapsül seri hazırladı. Kurucusu olduğu +44 (Plus 44) markası ise sınırlı üretim sokak modası ve sanatsal iş birlikleri yürütüyor.',
      en: 'After multi-season TommyXLewis collections, Hamilton partnered with Dior on an Afrofuturist, sustainability-focused capsule. His label Plus 44 (+44) focuses on limited-run streetwear and creative collaborations.',
    },
    highlights: {
      tr: [
        'TommyXLewis çok sezonlu kapsül serileri',
        'Dior ile sürdürülebilir kapsül koleksiyon',
        'Bağımsız yaşam tarzı markası Plus 44 (+44)',
      ],
      en: [
        'Multi-season TommyXLewis capsule collections',
        'Sustainability-focused Dior capsule partnership',
        'Independent creative and apparel house Plus 44 (+44)',
      ],
    },
    image: '/src/assets/images/work_fashion_editorial_1797771341880.jpg',
    imageAlt: {
      tr: 'Karanlık galeride sergilenen bordo deri ve antrasit yün yarış ceket kombini',
      en: 'Sculptural crimson leather and charcoal wool racing-inspired outerwear in a dark gallery',
    },
    sourceUrl: 'https://www.gentlemanturkiye.com',
    sourceName: 'Gentleman Türkiye',
  },
  {
    id: 'mclaren-2008-title',
    category: 'track',
    categoryLabel: { tr: 'Pist İçi', en: 'On-Track' },
    year: '2008',
    title: {
      tr: 'İlk Şampiyonluk: Interlagos Son Virajı',
      en: 'Maiden Title: Final Corner at Interlagos',
    },
    subtitle: {
      tr: '23 yaşında 98 puanla kazanılan tarihi şampiyonluk',
      en: 'Historic first title won at age 23 with 98 points',
    },
    description: {
      tr: '2008 Brezilya Grand Prix’sinin son turunda Timo Glock’u geçerek 5. oldu ve tek puan farkla dünya şampiyonluğuna ulaştı.',
      en: 'Passed Timo Glock in the closing corners of the rain-hit 2008 Brazilian GP to claim 5th and win the title by one point.',
    },
    details: {
      tr: 'McLaren ile çıktığı 2008 sezonunda 5 galibiyet, 7 pole pozisyonu ve 10 podyum elde eden Hamilton, toplam 98 puanla Felipe Massa’nın bir puan önünde Formula 1’in ilk siyahi dünya şampiyonu oldu.',
      en: 'Across the 2008 season with McLaren he achieved 5 wins, 7 pole positions, and 10 podiums—finishing with 98 points, one ahead of Felipe Massa, as Formula 1’s first Black world champion.',
    },
    highlights: {
      tr: [
        '98 puanla tek puan farkla şampiyonluk',
        '2008’de 5 galibiyet, 7 pole ve 10 podyum',
        '2008 Britanya GP’sinde 68 saniyeyi aşan farkla zafer',
      ],
      en: [
        'Clinched the 2008 crown with 98 points (1-point margin)',
        '5 wins, 7 pole positions, and 10 podiums in 2008',
        'Won the 2008 British GP by over 68 seconds',
      ],
    },
    image: '/src/assets/images/lh_illustrated_mclaren_1797771947722.jpg',
    imageAlt: {
      tr: 'Beyaz ve kırmızı yarış tulumu ile sarı kask tutan genç pilot illüstrasyonu',
      en: 'Cel-shaded illustration of the young rookie champion holding his yellow helmet',
    },
    plateCode: '2008 · BR',
    plateStat: { tr: '98 PTS · +1', en: '98 PTS · +1' },
    sourceUrl: 'https://en.wikipedia.org/wiki/2008_Formula_One_World_Championship',
    sourceName: 'Wikipedia / FIA Archive',
  },
  {
    id: 'almave-venture',
    category: 'film',
    categoryLabel: { tr: 'Sinema ve Girişim', en: 'Film & Ventures' },
    year: '2023 – 2025',
    title: {
      tr: 'Almave — Alkolsüz Agave Markası',
      en: 'Almave — Non-Alcoholic Agave Spirit',
    },
    subtitle: {
      tr: 'Iván Saldaña ve Casa Lumbre ortaklığında geliştirildi',
      en: 'Co-founded with Iván Saldaña & Casa Lumbre',
    },
    description: {
      tr: 'Geleneksel mavi agave üretimini alkolsüz kategoriye taşıyan ve 2025’te Almave Humo ile genişleyen girişim.',
      en: 'Bringing authentic blue agave craftsmanship to zero-proof spirits, expanded in 2025 with Almave Humo.',
    },
    details: {
      tr: '2023 sonunda kurulan Almave, geleneksel Meksika mavi agave işleme tekniğini alkolsüz olarak sunuyor. 2025 yılında tütsülenmiş karakterli Almave Humo alternatifi ve içime hazır çeşitleriyle uluslararası pazara yayıldı.',
      en: 'Launched in late 2023, Almave applies traditional Mexican blue agave techniques to a non-alcoholic spirit, expanding in 2025 with the smoky Almave Humo expression.',
    },
    highlights: {
      tr: [
        'Mavi agave bazlı geleneksel damıtım yöntemi',
        '2025’te piyasaya çıkan Almave Humo serisi',
        'Iván Saldaña ve Casa Lumbre iş birliği',
      ],
      en: [
        'Traditional Mexican blue agave production',
        'Expanded in 2025 with Almave Humo',
        'Co-created with master distiller Iván Saldaña',
      ],
    },
    plateCode: 'ALMAVE',
    plateStat: { tr: '0.0% · 2023–25', en: '0.0% · 2023–25' },
    sourceUrl: 'https://www.forbes.com',
    sourceName: 'Forbes',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-1993',
    year: '1993',
    era: 'early',
    eraLabel: { tr: 'Gençlik', en: 'Early Years' },
    title: { tr: 'Karting Başlangıcı', en: 'First Karting Steps' },
    location: { tr: 'Rye House Pisti, İngiltere', en: 'Rye House Circuit, England' },
    description: {
      tr: 'Karting kariyerine 1993 yılında, 8 yaşındayken İngiltere’deki Rye House pistinde başladı ve ulusal karting şampiyonluklarıyla hızla yükseldi.',
      en: 'Started his karting career in 1993 at age 8 at the Rye House circuit in England, rapidly climbing national karting ranks.',
    },
    metric: { tr: '8 yaşında başlangıç', en: 'Started at age 8' },
  },
  {
    id: 't-1998',
    year: '1998',
    era: 'early',
    eraLabel: { tr: 'Gençlik', en: 'Early Years' },
    title: { tr: 'McLaren Genç Sürücü Programı', en: 'McLaren Young Driver Programme' },
    location: { tr: 'Woking, İngiltere', en: 'Woking, England' },
    description: {
      tr: '1998 yılında henüz 13 yaşındayken McLaren-Mercedes gelişim programına dahil edilerek Formula 1 yolundaki en büyük adımı attı.',
      en: 'Joined the McLaren-Mercedes Young Driver Programme at age 13 in 1998.',
    },
    metric: { tr: '13 yaşında anlaşma', en: 'Signed at age 13' },
  },
  {
    id: 't-2007',
    year: '2007',
    era: 'mclaren',
    eraLabel: { tr: 'McLaren', en: 'McLaren' },
    title: { tr: 'Formula 1 İlk Sezon', en: 'Formula 1 Debut Season' },
    location: { tr: 'Melbourne, Avustralya', en: 'Melbourne, Australia' },
    description: {
      tr: 'Çaylak sezonunda 4 Grand Prix kazandı ve şampiyonluğu yalnızca 1 puan farkla 2. sırada tamamladı.',
      en: 'Won 4 Grands Prix in his debut season and finished runner-up in the championship by just 1 point.',
    },
    metric: { tr: '4 Galibiyet · 2. Sıra', en: '4 Wins · Runner-up' },
  },
  {
    id: 't-2008',
    year: '2008',
    era: 'mclaren',
    eraLabel: { tr: 'McLaren', en: 'McLaren' },
    title: { tr: 'İlk Dünya Şampiyonluğu', en: 'Maiden World Championship' },
    location: { tr: 'Interlagos, Brezilya', en: 'Interlagos, Brazil' },
    description: {
      tr: 'Brezilya GP’sinin son virajında tarih yazarak 98 puanla Formula 1’in ilk siyahi dünya şampiyonu oldu.',
      en: 'Clinched his maiden title at the final corner in Brazil with 98 points, becoming F1’s first Black world champion.',
    },
    metric: { tr: '1. Şampiyonluk · 98 Puan', en: 'Title #1 · 98 Pts' },
  },
  {
    id: 't-2013',
    year: '2013',
    era: 'mercedes',
    eraLabel: { tr: 'Mercedes', en: 'Mercedes' },
    title: { tr: 'Mercedes-AMG Petronas’a Transfer', en: 'Move to Mercedes-AMG Petronas' },
    location: { tr: 'Brackley, İngiltere', en: 'Brackley, England' },
    description: {
      tr: 'Emekliye ayrılan Michael Schumacher’in yerine Mercedes’e geçerek 12 sezonluk tarihi bir dönem başlattı.',
      en: 'Replaced retiring Michael Schumacher at Mercedes, beginning a landmark 12-season run.',
    },
    metric: { tr: '2013 – 2024', en: '2013 – 2024' },
  },
  {
    id: 't-2014-2020',
    year: '2014–20',
    era: 'mercedes',
    eraLabel: { tr: 'Mercedes', en: 'Mercedes' },
    title: { tr: 'Altı Şampiyonluk ve Ortak Rekor', en: 'Six Titles & Joint Record' },
    location: { tr: 'Küresel Şampiyona', en: 'Global Championship' },
    description: {
      tr: '2014, 2015, 2017, 2018, 2019 ve 2020 şampiyonluklarıyla 7 kez dünya şampiyonu olarak tüm zamanların rekoruna ortak oldu.',
      en: 'Titles in 2014, 2015, 2017, 2018, 2019, and 2020 tied Michael Schumacher’s all-time record of 7.',
    },
    metric: { tr: '7. Şampiyonluk (2020)', en: 'Title #7 (2020)' },
  },
  {
    id: 't-2021',
    year: '2021',
    era: 'mercedes',
    eraLabel: { tr: 'Mercedes', en: 'Mercedes' },
    title: { tr: 'Şövalyelik, São Paulo ve Mission 44', en: 'Knighthood, São Paulo & Mission 44' },
    location: { tr: 'İngiltere / Brezilya', en: 'UK / Brazil' },
    description: {
      tr: 'São Paulo’da sprintte P20→P5, yarışta P10→P1’e yükselerek kazandı. Aynı yıl Mission 44 kuruldu ve Aralık 2021’de Sir unvanını aldı.',
      en: 'Climbed P20→P5 in the São Paulo Sprint and P10→P1 in the Grand Prix; launched Mission 44 and received his Knighthood in December 2021.',
    },
    metric: { tr: 'Sir unvanı · £20M fon', en: 'Knighted · £20M fund' },
  },
  {
    id: 't-2025',
    year: '2025',
    era: 'ferrari',
    eraLabel: { tr: 'Ferrari', en: 'Ferrari' },
    title: { tr: 'Scuderia Ferrari Başlangıcı', en: 'Joining Scuderia Ferrari' },
    location: { tr: 'Maranello, İtalya', en: 'Maranello, Italy' },
    description: {
      tr: 'Charles Leclerc’in takım arkadaşı olarak Ferrari’deki ilk sezonunda 24 yarış sonunda 156 puanla 6. sırada yer aldı.',
      en: 'Partnered Charles Leclerc in his debut Ferrari campaign, placing 6th with 156 points across 24 races.',
    },
    metric: { tr: '156 Puan · 6. Sıra', en: '156 Pts · 6th Place' },
  },
  {
    id: 't-2026',
    year: '2026',
    era: 'ferrari',
    eraLabel: { tr: 'Ferrari', en: 'Ferrari' },
    title: { tr: 'Ferrari ile İlk Zafer', en: 'Maiden Ferrari Victory' },
    location: { tr: 'Barselona-Katalonya, İspanya', en: 'Barcelona-Catalunya, Spain' },
    description: {
      tr: '23 yarışlık 2026 sezonunda Barselona-Katalonya GP’sini kazanarak 106. galibiyetine ulaştı; sezonu 7 podyum ve 283 puanla 5. bitirdi.',
      en: 'Won the Barcelona-Catalunya GP for his 106th victory, closing the 23-race 2026 season 5th with 7 podiums and 283 points.',
    },
    metric: { tr: '106. Galibiyet · 283 Puan', en: 'Win #106 · 283 Pts' },
  },
];

// Strictly real, verifiable ratios/records from Wikipedia & Formula 1 Official (NO invented /100 ratings)
export const VERIFIED_RECORDS: VerifiedRecordItem[] = [
  {
    id: 'podium-rate',
    title: { tr: 'Podyum Oranı', en: 'Podium Conversion Rate' },
    displayValue: '%51,9',
    ratio: 209 / 403,
    ratioLabel: { tr: '209 / 403 yarış', en: '209 / 403 entries' },
    shortNote: {
      tr: 'Kariyerindeki her iki yarıştan fazlasında podyum',
      en: 'Finished on the podium in over half his entries',
    },
    details: {
      tr: '403 Grand Prix başlangıcında toplam 209 podyum derecesi elde ederek modern Formula 1 tarihinin en istikrarlı podyum serilerinden birine imza attı.',
      en: 'Across 403 Grand Prix entries, Hamilton has stood on the podium 209 times—a 51.9% career podium rate.',
    },
    benchmarkRace: {
      tr: 'Formula 1® Kariyer Toplamı (2007–2026)',
      en: 'Formula 1® Career Total (2007–2026)',
    },
    sourceName: 'Wikipedia / Formula 1®',
  },
  {
    id: 'win-rate',
    title: { tr: 'Galibiyet Oranı', en: 'Race Win Rate' },
    displayValue: '%26,3',
    ratio: 106 / 403,
    ratioLabel: { tr: '106 / 403 yarış', en: '106 / 403 entries' },
    shortNote: {
      tr: 'Tüm zamanların en yüksek galibiyet sayısı (106)',
      en: 'All-time record for most Grand Prix victories (106)',
    },
    details: {
      tr: 'McLaren (21), Mercedes (84) ve Scuderia Ferrari (1) ile toplam 106 Grand Prix kazanarak sporun galibiyet rekorunu elinde bulunduruyor.',
      en: '106 victories spread across McLaren (21), Mercedes (84), and Scuderia Ferrari (1), setting the all-time F1 record.',
    },
    benchmarkRace: {
      tr: '106. Galibiyet: Barselona-Katalonya GP 2026',
      en: 'Win #106: Barcelona-Catalunya GP 2026',
    },
    sourceName: 'Wikipedia / Ferrari-Stat',
  },
  {
    id: 'pole-rate',
    title: { tr: 'Pole Pozisyonu Oranı', en: 'Pole Position Rate' },
    displayValue: '%26,1',
    ratio: 105 / 403,
    ratioLabel: { tr: '105 / 403 yarış', en: '105 / 403 entries' },
    shortNote: {
      tr: 'Formula 1 tarihinde 100 pole barajını aşan tek pilot',
      en: 'Only driver in F1 history past 100 pole positions',
    },
    details: {
      tr: 'Sıralama turlarında elde ettiği 105 pole pozisyonuyla Formula 1 tarihinin en çok ilk sıradan başlayan sürücüsüdür.',
      en: 'With 105 career pole positions, Hamilton leads Formula 1’s all-time qualifying records.',
    },
    benchmarkRace: {
      tr: 'McLaren (26) · Mercedes (78) · Ferrari (1)',
      en: 'McLaren (26) · Mercedes (78) · Ferrari (1)',
    },
    sourceName: 'Wikipedia / Formula 1®',
  },
  {
    id: 'fastest-laps',
    title: { tr: 'En Hızlı Tur Sayısı', en: 'Fastest Laps' },
    displayValue: '70',
    ratio: 70 / 403,
    ratioLabel: { tr: '70 / 403 yarış (%17,4)', en: '70 / 403 entries (17.4%)' },
    shortNote: {
      tr: 'Yarış içi tempo ve lastik yönetiminin resmi göstergesi',
      en: 'Verified metric of sustained in-race pace',
    },
    details: {
      tr: 'Kariyeri boyunca 70 kez yarışın en hızlı turunu kaydetti; bu oran yaklaşık her altı yarışta bir en hızlı tura denk geliyor.',
      en: 'Recorded 70 fastest laps over 403 Grand Prix entries, roughly one every six starts.',
    },
    benchmarkRace: {
      tr: 'Kariyer Toplamı · 2007–2026',
      en: 'Career Total · 2007–2026',
    },
    sourceName: 'BigDataF1 / Wikipedia',
  },
  {
    id: 'british-gp',
    title: { tr: 'Britanya GP Rekoru', en: 'British GP Record' },
    displayValue: '9 Zafer',
    ratio: 9 / 12,
    ratioLabel: { tr: 'Silverstone rekoru', en: 'Silverstone all-time record' },
    shortNote: {
      tr: 'Aynı Grand Prix’de en çok kazanma rekoru',
      en: 'All-time record at a single Grand Prix venue',
    },
    details: {
      tr: 'Kendi evi Silverstone’da 9 kez Britanya Grand Prix’sini kazanarak bir yarışta en fazla galibiyet rekorunu kırarken, 2008 yağmurlu yarışını 68 saniyeyi aşan farkla kazandı.',
      en: 'Won his home race at Silverstone 9 times—including the rain-soaked 2008 British Grand Prix by a margin of over 68 seconds.',
    },
    benchmarkRace: {
      tr: '2008 Britanya GP (+68 sn fark)',
      en: '2008 British GP (68s+ margin)',
    },
    sourceName: 'Wikipedia / Formula 1®',
  },
  {
    id: 'sao-paulo-2021',
    title: { tr: '2021 São Paulo Hafta Sonu', en: '2021 São Paulo Drive' },
    displayValue: 'P20 → P1',
    ratio: 19 / 19,
    ratioLabel: { tr: 'Sprint P20→P5 · Yarış P10→P1', en: 'Sprint P20→P5 · Race P10→P1' },
    shortNote: {
      tr: 'Sıralama diskalifiyesi ve motor cezası sonrası zafer',
      en: 'Victory after qualifying DSQ and engine grid penalty',
    },
    details: {
      tr: 'DRS ihlali nedeniyle Cuma sıralamalarından diskalifiye edilip Sprint yarışına 20. sıradan başlayan Hamilton, 24 turda 5. sıraya çıktı. 5 sıra motor cezasıyla ana yarışa 10. sıradan başlayıp yarışı 1. tamamladı.',
      en: 'After a DRS qualifying disqualification sent him to P20 for the 24-lap Sprint, he climbed to P5, took a 5-place engine penalty to start P10 on Sunday, and won the Grand Prix.',
    },
    benchmarkRace: {
      tr: 'Interlagos, 2021',
      en: 'Interlagos, 2021',
    },
    sourceName: 'Formula 1® Official / Wikipedia',
  },
];

export const REFERENCE_ITEMS: ReferenceItem[] = [
  {
    id: 'ref-1',
    index: '01',
    category: 'stats',
    categoryLabel: { tr: 'İstatistikler', en: 'Statistics' },
    title: 'Formula 1 Official Driver Profile — Lewis Hamilton',
    publisher: 'Formula 1® Official',
    year: '2026',
    url: 'https://www.formula1.com/en/drivers/lewis-hamilton',
    note: {
      tr: 'Resmi kariyer toplamları, sezon dereceleri, yarış geçmişi ve Grand Prix arşivi.',
      en: 'Official career totals, season standings, race history, and Grand Prix archive.',
    },
  },
  {
    id: 'ref-2',
    index: '02',
    category: 'stats',
    categoryLabel: { tr: 'İstatistikler', en: 'Statistics' },
    title: 'Lewis Hamilton — Career Statistics & Records (2007–2026)',
    publisher: 'Wikipedia',
    year: '2026',
    url: 'https://en.wikipedia.org/wiki/Lewis_Hamilton',
    note: {
      tr: '106 galibiyet, 105 pole, 209 podyum, 70 en hızlı tur, 403 yarış ve 5.301,5 puan kayıtları.',
      en: 'Records of 106 wins, 105 poles, 209 podiums, 70 fastest laps, 403 entries, and 5,301.5 points.',
    },
  },
  {
    id: 'ref-3',
    index: '03',
    category: 'stats',
    categoryLabel: { tr: 'İstatistikler', en: 'Statistics' },
    title: '2021 São Paulo GP & 2008 British GP Official Archives',
    publisher: 'Wikipedia / Formula 1®',
    year: '2008–2021',
    url: 'https://en.wikipedia.org/wiki/2008_Formula_One_World_Championship',
    note: {
      tr: '2008 şampiyonluğu (98 puan), Britanya GP 68+ sn fark ve 2021 São Paulo (P20→P5, P10→P1) doğrulaması.',
      en: 'Verification for 2008 title (98 pts), 2008 British GP margin, and 2021 São Paulo weekend.',
    },
  },
  {
    id: 'ref-4',
    index: '04',
    category: 'stats',
    categoryLabel: { tr: 'İstatistikler', en: 'Statistics' },
    title: 'Ferrari Career Summary & 2026 Barcelona-Catalunya Win',
    publisher: 'Ferrari-Stat / BigDataF1',
    year: '2026',
    url: 'https://www.ferrari-stat.com',
    note: {
      tr: '2025 (24 yarış, 156 puan, 6. sıra) ve 2026 (23 yarış, 283 puan, 1 galibiyet, 7 podyum) Ferrari verileri.',
      en: '2025 (24 races, 156 pts, 6th) and 2026 (23 races, 283 pts, 1 win, 7 podiums) Ferrari metrics.',
    },
  },
  {
    id: 'ref-5',
    index: '05',
    category: 'bio',
    categoryLabel: { tr: 'Biyografi', en: 'Biography' },
    title: 'Sir Lewis Hamilton — Biography & Career Overview',
    publisher: 'Encyclopaedia Britannica',
    year: '2025',
    url: 'https://www.britannica.com',
    note: {
      tr: 'Doğum tarihi, 1993 Rye House karting başlangıcı, 2008 şampiyonluğu ve 2021 şövalyelik bilgileri.',
      en: 'Biographical record covering Stevenage roots, 1993 Rye House karting start, 2008 title, and 2021 Knighthood.',
    },
  },
  {
    id: 'ref-6',
    index: '06',
    category: 'bio',
    categoryLabel: { tr: 'Biyografi', en: 'Biography' },
    title: 'The Hamilton Commission & Mission 44 Equity Initiative',
    publisher: 'Mission 44 / Royal Academy of Engineering',
    year: '2021–2025',
    url: 'https://mission44.org',
    note: {
      tr: 'Motor sporlarında çeşitlilik araştırması, £20M başlangıç bağışı ve STEM eğitim bursları.',
      en: 'Diversity research report, £20M launch donation, and STEM motorsport scholarship programs.',
    },
  },
  {
    id: 'ref-7',
    index: '07',
    category: 'projects',
    categoryLabel: { tr: 'Projeler', en: 'Projects' },
    title: 'Off-Track Ventures: Dawn Apollo Films, F1 Movie & Plus 44',
    publisher: 'GPFans',
    year: '2025',
    url: 'https://www.gpfans.com',
    note: {
      tr: 'Apple Original Films yapımı APXGP filmi, Dawn Apollo Films ve yaratıcı projeler.',
      en: 'Reporting on Apple Original Films’ APXGP movie, Dawn Apollo Films, and Plus 44.',
    },
  },
  {
    id: 'ref-8',
    index: '08',
    category: 'projects',
    categoryLabel: { tr: 'Projeler', en: 'Projects' },
    title: 'Almave Non-Alcoholic Blue Agave & Dior Capsule',
    publisher: 'Forbes / Gentleman Türkiye',
    year: '2025',
    url: 'https://www.forbes.com',
    note: {
      tr: 'Almave’in 2025 Almave Humo çıkışı ve sürdürülebilir moda kapsül koleksiyonu kaynakları.',
      en: 'Coverage of Almave’s 2025 Humo launch and sustainable fashion capsule collaborations.',
    },
  },
  {
    id: 'ref-9',
    index: '09',
    category: 'media',
    categoryLabel: { tr: 'Videolar ve Sözler', en: 'Videos & Quotes' },
    title: 'Lewis Hamilton — Vikisöz (Kendi Sözleri ve Michael Schumacher)',
    publisher: 'Vikisöz (Wikiquote Türkçe)',
    year: '2001–2025',
    url: 'https://tr.wikiquote.org/wiki/Lewis_Hamilton',
    note: {
      tr: 'Hamilton’ın kendi sözleri (yarış tutkusu, vegan yaşam tarzı) ve Michael Schumacher’in 2001 karting sözü.',
      en: 'Hamilton’s own quotes (racing drive, plant-based lifestyle) and Michael Schumacher’s 2001 karting praise.',
    },
  },
  {
    id: 'ref-10',
    index: '10',
    category: 'media',
    categoryLabel: { tr: 'Videolar ve Sözler', en: 'Videos & Quotes' },
    title: 'The Story of Lewis Hamilton | Documentary',
    publisher: 'YouTube',
    year: '2024',
    url: 'https://youtu.be/AzAzi0sqKcU',
    note: {
      tr: 'Lewis Hamilton’ın çocukluktan Formula 1 dünya şampiyonluklarına uzanan ilham verici hayat hikayesi.',
      en: 'Documentary tracing Lewis Hamilton’s inspiring journey from childhood to world championships.',
    },
  },
  {
    id: 'ref-11',
    index: '11',
    category: 'media',
    categoryLabel: { tr: 'Videolar ve Sözler', en: 'Videos & Quotes' },
    title: 'Top 10 Moments of Lewis Hamilton Brilliance',
    publisher: 'YouTube / Formula 1®',
    year: '2024',
    url: 'https://youtu.be/we4VBW99LoU',
    note: {
      tr: 'Formula 1 kariyerinin en dikkat çekici 10 unutulmaz anı ve geçiş performansı.',
      en: 'Ten standout moments highlighting Lewis Hamilton’s skill and composure on track.',
    },
  },
  {
    id: 'ref-12',
    index: '12',
    category: 'media',
    categoryLabel: { tr: 'Videolar ve Sözler', en: 'Videos & Quotes' },
    title: 'Mission 44 & Motorsport Scholars + Ultimate Onboard Collection',
    publisher: 'YouTube',
    year: '2024–2025',
    url: 'https://www.youtube.com/watch?v=CxV5AspqCFc',
    note: {
      tr: 'Çocuklara ve gençlere ilham veren Mission 44 Silverstone buluşması ve kariyer araç içi (onboard) arşivi.',
      en: 'Mission 44 Silverstone youth showcase and the Ultimate Onboard career collection.',
    },
  },
  {
    id: 'ref-13',
    index: '13',
    category: 'stats',
    categoryLabel: { tr: 'İstatistikler', en: 'Statistics' },
    title: 'Formula 1® Official Race Results — 2010 & 2020 Turkish Grand Prix',
    publisher: 'Formula 1® Official',
    year: '2010 & 2020',
    url: 'https://www.formula1.com/en/results',
    note: {
      tr: 'İstanbul Park’taki 30 Mayıs 2010 (P2→P1, 58 tur) ve 15 Kasım 2020 (P6→P1, 58 tur, 7. şampiyonluk) resmi yarış sonuçları ve hafta sonu açıklamaları.',
      en: 'Official results and weekend statements from Istanbul Park: May 30, 2010 (P2→P1, 58 laps) and November 15, 2020 (P6→P1, 58 laps, 7th title).',
    },
  },
];

export const INSPIRATION_VIDEOS: VideoResource[] = [
  {
    id: 'vid-story-doc',
    index: '01',
    categoryLabel: { tr: 'Belgesel · Hayat Hikayesi', en: 'Documentary · Life Story' },
    title: 'The Story of Lewis Hamilton | Documentary',
    description: {
      tr: 'Rye House karting pistinden Formula 1 tarihine uzanan azim dolu yolculuğunu ve gençlere ilham veren yükselişini anlatan belgesel.',
      en: 'A documentary exploring his determined rise from Rye House karting to rewriting Formula 1 history.',
    },
    channel: 'YouTube',
    url: 'https://youtu.be/AzAzi0sqKcU?si=hzue1ABBeu_Lhnji',
    accent: '#E10600',
    cover: '/src/assets/images/vid_cover_story_doc_1797786356678.jpg',
    coverAlt: {
      tr: 'Yağmurlu akşam pistinde sarı kaskını tutan genç yarışçının illüstrasyonu',
      en: 'Illustrated young racing driver holding a golden helmet on a rain-slicked circuit at dusk',
    },
  },
  {
    id: 'vid-top-10',
    index: '02',
    categoryLabel: { tr: 'Pist İçi Anlar', en: 'Track Highlights' },
    title: 'Top 10 Moments of Lewis Hamilton Brilliance',
    description: {
      tr: 'Yağmur altındaki sürüşlerden son tur geçişlerine kadar Hamilton’ın yeteneğini ve soğukkanlılığını özetleyen en iyi 10 an.',
      en: 'Ten defining moments showcasing wet-weather precision, late overtakes, and championship poise.',
    },
    channel: 'YouTube · Formula 1®',
    url: 'https://youtu.be/we4VBW99LoU?si=ckpJVsV4lK2YTJ8C',
    accent: '#C8A96A',
    cover: '/src/assets/images/vid_cover_top_10_1797786355627.jpg',
    coverAlt: {
      tr: 'Alacakaranlıkta yağmur spreyi içinde viraj alan kırmızı karbon Formula 1 aracı illüstrasyonu',
      en: 'Illustrated crimson carbon Formula 1 car carving through rain spray at twilight',
    },
  },
  {
    id: 'vid-mission44-scholars',
    index: '03',
    categoryLabel: { tr: 'Çocuklar ve İlham · Mission 44', en: 'Youth & Inspiration · Mission 44' },
    title: 'Lewis Hamilton on Mission 44 & Motorsport Scholars at Silverstone',
    description: {
      tr: 'Hamilton’ın genç öğrenciler ve bursiyerlerle Silverstone’da buluşup mühendislik ve motor sporları hayallerini desteklediği ilham verici sohbet.',
      en: 'Lewis Hamilton meets young Motorsport Scholars at Silverstone to share how Mission 44 opens doors into STEM and racing.',
    },
    channel: 'YouTube · Mission 44',
    url: 'https://www.youtube.com/watch?v=CxV5AspqCFc',
    accent: '#E10600',
    cover: '/src/assets/images/vid_cover_mission44_1797786357804.jpg',
    coverAlt: {
      tr: 'Gün batımında modern yarış atölyesinde aerodinamik kanat modelini inceleyen genç öğrenciler illüstrasyonu',
      en: 'Illustrated young students examining a carbon aerodynamic wing in a modern racing garage at sunset',
    },
  },
  {
    id: 'vid-onboard-collection',
    index: '04',
    categoryLabel: { tr: 'Araç İçi · Kariyer Seçkisi', en: 'Onboard · Career Collection' },
    title: 'Lewis Hamilton: The Ultimate Onboard Collection',
    description: {
      tr: 'Kokpit içi kameradan ikonik virajları, sıralama turlarını ve ikili mücadeleleri doğrudan sürücü gözünden deneyimleyin.',
      en: 'Experience iconic corners, pole laps, and wheel-to-wheel battles straight from Lewis Hamilton’s cockpit camera.',
    },
    channel: 'YouTube · Formula 1®',
    url: 'https://www.youtube.com/watch?v=ZrlQpkGNfuk',
    accent: '#C8A96A',
    cover: '/src/assets/images/vid_cover_onboard_1797786357906.jpg',
    coverAlt: {
      tr: 'Gece yarışında karbon kokpit ve direksiyon üzerinden araç içi (onboard) hız illüstrasyonu',
      en: 'Illustrated first-person cockpit POV racing under gold floodlights at night',
    },
  },
];

export const HAMILTON_QUOTES: QuoteEntry[] = [
  {
    id: 'q-1',
    type: 'self',
    text: {
      tr: 'Elbette her sürücünün bir değer verdiği bir şey vardır ve bu konu hakkında saygı görmek istersiniz ama benim için bu harekete geçiren şey para değil.',
      en: 'Elbette her sürücünün bir değer verdiği bir şey vardır ve bu konu hakkında saygı görmek istersiniz ama benim için bu harekete geçiren şey para değil.',
    },
    author: 'Lewis Hamilton',
    context: { tr: 'Vikisöz (Kaynak: [1])', en: 'Wikiquote TR (Source: [1])' },
  },
  {
    id: 'q-2',
    type: 'self',
    text: {
      tr: 'Bir bariyere bodoslama girmek aslında oldukça heyecan verici. Çakıllara takılıp hava aldığınız ilk kısım oldukça eğlenceli fakat sonra ne olacağını fark ettiğiniz zaman "Ah, bu acıtacak!" diye düşünüyorsunuz.',
      en: 'Bir bariyere bodoslama girmek aslında oldukça heyecan verici. Çakıllara takılıp hava aldığınız ilk kısım oldukça eğlenceli fakat sonra ne olacağını fark ettiğiniz zaman "Ah, bu acıtacak!" diye düşünüyorsunuz.',
    },
    author: 'Lewis Hamilton',
    context: { tr: 'Vikisöz (Kaynak: [2])', en: 'Wikiquote TR (Source: [2])' },
  },
  {
    id: 'q-3',
    type: 'self',
    text: {
      tr: 'Hepimiz harika hissetmek istiyoruz. Hepimiz harika görünmek, daha fazla enerjiye sahip olmak istiyoruz. En önemli şey, vücudunuzda doğru yakıtın bulunmasıdır. 32 yıllık hayatım boyunca bu kadar harika hissettiğimi hatırlamıyorum.',
      en: 'Hepimiz harika hissetmek istiyoruz. Hepimiz harika görünmek, daha fazla enerjiye sahip olmak istiyoruz. En önemli şey, vücudunuzda doğru yakıtın bulunmasıdır. 32 yıllık hayatım boyunca bu kadar harika hissettiğimi hatırlamıyorum.',
    },
    author: 'Lewis Hamilton',
    context: {
      tr: 'Vegan yaşam tarzı hakkında · Vikisöz',
      en: 'On his vegan lifestyle · Wikiquote TR',
    },
  },
  {
    id: 'q-4',
    type: 'self',
    text: {
      tr: 'Yarışmak ve kazanmak için doğdum.',
      en: 'Yarışmak ve kazanmak için doğdum.',
    },
    author: 'Lewis Hamilton',
    context: { tr: 'Vikisöz', en: 'Wikiquote TR' },
  },
  {
    id: 'q-schumacher',
    type: 'about',
    text: {
      tr: 'Henüz sadece 16 yaşında olmasına rağmen gerçekten kaliteli ve güçlü bir pilot. Eğer böyle devam ederse Formula 1’de yarışacağına eminim. Pistte onun yaşında bir çocuğu görmek gerçekten çok özel bir şey. O, kesinlikle bir yarışçı mentalitesine sahip.',
      en: 'Henüz sadece 16 yaşında olmasına rağmen gerçekten kaliteli ve güçlü bir pilot. Eğer böyle devam ederse Formula 1’de yarışacağına eminim. Pistte onun yaşında bir çocuğu görmek gerçekten çok özel bir şey. O, kesinlikle bir yarışçı mentalitesine sahip.',
    },
    author: 'Michael Schumacher',
    context: {
      tr: 'Özel olarak katıldığı ve Lewis Hamilton ile yarıştığı 2001 Dünya Karting Şampiyonası’nın son yarışında · Vikisöz',
      en: 'At the 2001 World Karting Championship final race, competing alongside Hamilton · Wikiquote TR',
    },
  },
];
