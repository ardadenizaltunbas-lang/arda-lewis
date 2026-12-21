import { ArrowDown, CloudRain, Flag, MapPin, Trophy } from 'lucide-react';
import { type Lang } from '../data/hamiltonData';
import { RevealItem } from './RevealItem';

interface IstanbulParkCardProps {
  lang: Lang;
}

export function IstanbulParkCard({ lang }: IstanbulParkCardProps) {
  const scrollToReferences = () => {
    document
      .getElementById('references')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const races = [
    {
      id: 'tr-2010',
      year: '2010',
      date: lang === 'tr' ? '30 Mayıs 2010' : 'May 30, 2010',
      title:
        lang === 'tr' ? '2010 Türkiye GP Galibiyeti' : '2010 Turkish GP Victory',
      team: 'McLaren',
      badgeIcon: Trophy,
      accent: '#C8A96A',
      metrics: [
        {
          label: lang === 'tr' ? 'Başlangıç' : 'Grid',
          value: 'P2',
        },
        {
          label: lang === 'tr' ? 'Bitiş' : 'Finish',
          value: 'P1',
        },
        {
          label: lang === 'tr' ? 'Tur' : 'Laps',
          value: '58',
        },
      ],
      time: '1:28:47.620',
      summary:
        lang === 'tr'
          ? 'İkinci cepten başladığı 58 turluk yarışta, orta bölümdeki pit stoplar ve ön sıradaki temasın ardından liderliği aldı ve takım arkadaşı Jenson Button ile mücadelesini kazanarak İstanbul Park’taki ilk galibiyetini elde etti.'
          : 'Starting from P2 in the 58-lap race, he inherited the lead following mid-race pit stops and an incident ahead, then held off teammate Jenson Button to secure his first victory at Istanbul Park.',
    },
    {
      id: 'tr-2020',
      year: '2020',
      date: lang === 'tr' ? '15 Kasım 2020' : 'November 15, 2020',
      title:
        lang === 'tr'
          ? 'Islak Zeminde 7. Şampiyonluk Zaferi'
          : 'Wet-Weather 7th World Title',
      team: 'Mercedes',
      badgeIcon: CloudRain,
      accent: '#E10600',
      metrics: [
        {
          label: lang === 'tr' ? 'Başlangıç' : 'Grid',
          value: 'P6',
        },
        {
          label: lang === 'tr' ? 'Bitiş' : 'Finish',
          value: 'P1',
        },
        {
          label: lang === 'tr' ? 'Tur' : 'Laps',
          value: '58',
        },
      ],
      time: '1:42:19.313',
      summary:
        lang === 'tr'
          ? 'Yağmurlu ve ıslak zeminde 6. sıradan başladı; 8. turda yağmur lastiğinden geçiş (intermediate) lastiğine geçip kalan 50 turu tek setle tamamladı. Bu galibiyetle 7. Formula 1 Dünya Sürücüler Şampiyonluğu’nu resmen ilan etti.'
          : 'Starting from P6 on a wet track, he switched from full wets to intermediates on lap 8 and completed the final 50 laps on a single set. The win officially clinched his 7th Formula 1 World Drivers’ Championship.',
    },
  ];

  return (
    <section
      id="istanbul-park"
      aria-labelledby="istanbul-park-heading"
      className="pb-16 sm:pb-20 lg:pb-24 bg-transparent scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <RevealItem variant="scale" threshold={0.1}>
          <article className="relative glass-panel rounded-2xl border-[var(--border-gold-strong)] overflow-hidden min-w-0">
            {/* Subtle top crimson-to-gold hairline bar */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#E10600] via-[#C8A96A] to-transparent"
            />

            {/* Minimal decorative corner-line SVG (abstract geometry, zero logos/photos) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 120"
              fill="none"
              className="pointer-events-none absolute top-4 right-0 w-56 sm:w-80 h-auto opacity-20"
            >
              <path
                d="M12 96 C 68 96, 86 24, 152 24 S 214 82, 272 64 S 322 18, 356 26"
                stroke="#C8A96A"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle cx="152" cy="24" r="3.5" fill="#E10600" />
              <circle cx="272" cy="64" r="3.5" fill="#C8A96A" />
            </svg>

            <div className="relative p-5 sm:p-8 lg:p-10 space-y-8 min-w-0">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 min-w-0">
                <div className="max-w-2xl min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--accent-gold-text)] mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                      <span>
                        {lang === 'tr' ? 'Özel Pist Vurgusu' : 'Circuit Spotlight'}
                      </span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>İstanbul, TR</span>
                  </div>

                  <h2
                    id="istanbul-park-heading"
                    className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[44px] leading-[1.02] tracking-[-0.01em] mb-3 break-words"
                  >
                    {lang === 'tr'
                      ? 'İstanbul Park & Türkiye GP'
                      : 'Istanbul Park & Turkish GP'}
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.68]">
                    {lang === 'tr'
                      ? 'Lewis Hamilton’ın Türkiye Grand Prix tarihindeki iki resmi galibiyeti: 2010 zaferi ve 15 Kasım 2020’de ıslak zeminde kazanılan 7. dünya şampiyonluğu yarışı.'
                      : 'Lewis Hamilton’s two official Turkish Grand Prix victories: his 2010 triumph and the wet-weather race on November 15, 2020 that sealed his 7th world title.'}
                  </p>
                </div>

                {/* Compact factual summary */}
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-primary)] shrink-0">
                  <span className="inline-flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                    <span className="tabular-nums">
                      {lang === 'tr' ? '2 Resmi Galibiyet' : '2 Official Wins'}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--accent-gold-text)]">
                    ·
                  </span>
                  <span className="text-[var(--accent-gold-text)] tabular-nums">
                    2010 & 2020
                  </span>
                </div>
              </div>

              {/* Two Official Race Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 min-w-0">
                {races.map((race, idx) => {
                  const Icon = race.badgeIcon;
                  const is2020 = race.id === 'tr-2020';
                  return (
                    <RevealItem
                      key={race.id}
                      variant="up"
                      delayMs={idx * 90}
                      className="flex min-w-0"
                    >
                      <div
                        className={`w-full min-w-0 rounded-xl p-5 sm:p-6 border flex flex-col justify-between gap-5 transition-colors duration-300 ${
                          is2020
                            ? 'bg-[var(--bg-subtle-active)] border-[#E10600]/35'
                            : 'bg-[var(--bg-surface-soft)] border-[var(--border-gold)]'
                        }`}
                      >
                        <div className="space-y-4 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 font-semibold tabular-nums ${
                                is2020
                                  ? 'text-[#E10600]'
                                  : 'text-[var(--accent-gold-text)]'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" />
                              <span>{race.date}</span>
                            </span>
                            <span className="text-[var(--text-secondary)]">
                              {race.team}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[var(--text-primary)] leading-[1.08] break-words">
                            {race.title}
                          </h3>

                          <p className="text-sm leading-[1.68] text-[var(--text-prose)]">
                            {race.summary}
                          </p>
                        </div>

                        {/* Official race metrics */}
                        <div className="pt-4 border-t border-[var(--border-gold-soft)] grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums min-w-0">
                          {race.metrics.map((metric) => (
                            <div key={metric.label} className="min-w-0">
                              <p className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-none mb-1">
                                {metric.value}
                              </p>
                              <p className="text-[11px] text-[var(--accent-gold-text)] truncate">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                          <div className="min-w-0">
                            <p className="text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] leading-tight mb-1 break-words">
                              {race.time}
                            </p>
                            <p className="text-[11px] text-[var(--accent-gold-text)] truncate">
                              {lang === 'tr' ? 'Yarış Süresi' : 'Race Time'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </RevealItem>
                  );
                })}
              </div>

              {/* Driver Assessment / Weekend Note requested by user */}
              <div className="border-l-2 border-[#C8A96A] pl-4 sm:pl-5 py-1 max-w-4xl min-w-0">
                <p className="font-mono text-[11px] tracking-[0.05em] text-[var(--accent-gold-text)] mb-1.5">
                  {lang === 'tr'
                    ? '2020 Hafta Sonu Değerlendirmesi'
                    : '2020 Weekend Assessment'}
                </p>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-[var(--text-primary)] break-words">
                  {lang === 'tr'
                    ? "2020 Türkiye GP'sini o sezonun favori yarışı olarak andı, ancak hafta sonu boyunca yeni asfaltın kayganlığı nedeniyle sert eleştiriler de getirdi."
                    : 'He named the 2020 Turkish GP his favourite race of that season, while also voicing sharp criticism throughout the weekend over the lack of grip on the newly resurfaced asphalt.'}
                </p>
              </div>

              {/* Official Reference Attribution Footer */}
              <div className="pt-5 border-t border-[var(--border-gold-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] max-w-2xl break-words">
                  {lang === 'tr'
                    ? 'Kaynakça notu: Yarış sonuçları, tur ve başlangıç sırası verileri Formula 1® Resmi Yarış Arşivi ve ansiklopedi kayıtları (Wikipedia) üzerinden doğrulanmıştır.'
                    : 'Reference note: Race results, laps, and grid data are verified against the Formula 1® Official Race Archive and encyclopedia records (Wikipedia).'}
                </p>

                <button
                  type="button"
                  onClick={scrollToReferences}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-gold-strong)] bg-[var(--bg-subtle-hover)] hover:border-[#C8A96A] text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                >
                  <span>
                    {lang === 'tr' ? 'Kaynakçada Gör' : 'View in References'}
                  </span>
                  <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" />
                </button>
              </div>
            </div>
          </article>
        </RevealItem>
      </div>
    </section>
  );
}
