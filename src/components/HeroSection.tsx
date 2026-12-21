import { useState } from 'react';
import { ArrowDownRight, Flag } from 'lucide-react';
import {
  CAREER_STATS,
  HERO_ILLUSTRATION,
  HERO_IMAGE,
  UI_COPY,
  type Lang,
} from '../data/hamiltonData';
import { useElementScrollProgress, useReveal } from '../hooks/useScrollEffects';
import { AnimatedCounter } from './AnimatedCounter';
import { RevealItem } from './RevealItem';

interface HeroSectionProps {
  lang: Lang;
}

type HeroVisualMode = 'illustration' | 'car';

export function HeroSection({ lang }: HeroSectionProps) {
  const [visualMode, setVisualMode] = useState<HeroVisualMode>('illustration');
  const [imageError, setImageError] = useState(false);
  const { ref: statsRef, isVisible: statsVisible } = useReveal<HTMLDivElement>(0.12);
  const { ref: heroRef, progress: heroProgress } =
    useElementScrollProgress<HTMLElement>();
  const heroParallaxY = Math.max(0, (heroProgress - 0.5) * 44);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSrc =
    visualMode === 'illustration' ? HERO_ILLUSTRATION : HERO_IMAGE;

  const activeAlt =
    visualMode === 'illustration'
      ? lang === 'tr'
        ? 'Kırmızı panjurlu villa önünde siyah paltolu Lewis Hamilton ve kırmızı spor otomobilin özgün animasyon tarzı illüstrasyonu'
        : 'Original animated cel-shaded illustration of Lewis Hamilton in a black overcoat outside a red-shuttered villa with a crimson sports car'
      : lang === 'tr'
        ? 'Karbon siyahı stüdyoda gümüş ışık altında kırmızı ve karbon fiber Formula 1 yarış aracı'
        : 'Crimson and exposed carbon fiber Formula 1 car lit by silver studio rim lights on obsidian floor';

  const activeCaption =
    visualMode === 'illustration'
      ? lang === 'tr'
        ? 'Özgün İllüstrasyon · Maranello 2025–2026'
        : 'Original Illustration · Maranello 2025–2026'
      : UI_COPY.hero.caption[lang];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative pt-24 pb-12 sm:pb-14 lg:pt-28 lg:pb-16 bg-transparent carbon-grid overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Split-screen hero matching container height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typographic Column */}
          <RevealItem
            variant="left"
            className="lg:col-span-6 flex flex-col justify-center py-2 sm:py-4 lg:py-8"
          >
            <p className="font-mono text-xs sm:text-sm tracking-[0.06em] text-[var(--accent-gold-text)] mb-4 sm:mb-5">
              {UI_COPY.hero.kicker[lang]}
            </p>

            <h1 className="font-display font-bold text-[var(--text-primary)] leading-[0.98] tracking-[-0.015em] text-[clamp(2.5rem,5.4vw,4.85rem)] max-w-xl mb-5 sm:mb-6">
              {UI_COPY.hero.title[lang]}
            </h1>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[var(--text-secondary)] max-w-[56ch] tracking-[0.01em] mb-7 sm:mb-8">
              {UI_COPY.hero.lead[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('works')}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-md bg-[#E10600] hover:bg-[#C60500] text-white text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)] focus-visible:ring-[#E10600]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md border border-[var(--border-gold-strong)] bg-[var(--bg-surface)] backdrop-blur-md hover:border-[#C8A96A] text-[var(--text-primary)] text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
              >
                {UI_COPY.hero.secondaryCta[lang]}
              </button>
            </div>
          </RevealItem>

          {/* Right Animated Media Column with gentle scroll parallax */}
          <RevealItem variant="right" delayMs={100} className="lg:col-span-6 flex">
            <div
              style={{
                transform: `translate3d(0, ${heroParallaxY.toFixed(1)}px, 0)`,
              }}
              className="group relative w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[var(--border-gold-strong)] bg-[var(--bg-media-frame)] backdrop-blur-md transition-colors duration-300 hover:border-[#C8A96A] will-change-transform"
            >
              {!imageError ? (
                <img
                  key={visualMode}
                  src={activeSrc}
                  alt={activeAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className={`w-full h-full object-cover animate-panel-in ${
                    visualMode === 'illustration'
                      ? 'object-[55%_28%] animate-illustration-drift'
                      : 'object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                  }`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C0A0C] via-[#12161C] to-[#0B0D10] p-8 text-center">
                  <Flag className="w-10 h-10 text-[#E10600] mb-4" />
                  <p className="font-display text-3xl font-bold tracking-wide text-[#F5F7FA]">
                    LH · 44
                  </p>
                  <p className="text-sm text-[#C2C8D2] mt-2">{activeCaption}</p>
                </div>
              )}

              {/* Subtle animated ink sweep beam on hover */}
              <div
                aria-hidden="true"
                className="ink-sweep-beam pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"
              />

              {/* Subtle top-right comic speed-line accent */}
              <svg
                viewBox="0 0 120 36"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 w-20 sm:w-24 h-7 opacity-85"
              >
                <path
                  d="M8 18H112M36 8H112M62 28H112"
                  stroke="#C8A96A"
                  strokeWidth="2"
                />
              </svg>

              {/* Soft bottom scrim with visual mode toggle (always dark over photography) */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D10]/92 via-[#0B0D10]/55 to-transparent p-3.5 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                  <span className="font-mono text-[11px] sm:text-xs text-[#F5F7FA] tracking-[0.04em]">
                    {activeCaption}
                  </span>

                  <div
                    role="tablist"
                    aria-label={
                      lang === 'tr' ? 'Görsel görünüm seçimi' : 'Visual mode switcher'
                    }
                    className="flex items-center gap-1 p-0.5 bg-[#0B0D10]/70 border border-[#C8A96A]/35 rounded-md backdrop-blur-md"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={visualMode === 'illustration'}
                      onClick={() => {
                        setImageError(false);
                        setVisualMode('illustration');
                      }}
                      className={`min-h-[32px] px-2.5 py-1 text-[11px] font-mono rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                        visualMode === 'illustration'
                          ? 'bg-[#E10600] text-white'
                          : 'text-[#C2C8D2] hover:text-[#F5F7FA]'
                      }`}
                    >
                      {lang === 'tr' ? 'Çizim' : 'Art'}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={visualMode === 'car'}
                      onClick={() => {
                        setImageError(false);
                        setVisualMode('car');
                      }}
                      className={`min-h-[32px] px-2.5 py-1 text-[11px] font-mono rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                        visualMode === 'car'
                          ? 'bg-[#E10600] text-white'
                          : 'text-[#C2C8D2] hover:text-[#F5F7FA]'
                      }`}
                    >
                      {lang === 'tr' ? 'F1 Aracı' : 'F1 Car'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </RevealItem>
        </div>

        {/* Full-width translucent 5-column KPI strip below hero split */}
        <div
          ref={statsRef}
          className={`mt-8 sm:mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 glass-panel rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-gold-soft)] overflow-hidden reveal reveal-up ${
            statsVisible ? 'is-visible' : ''
          }`}
        >
          {CAREER_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`p-4 sm:p-6 flex flex-col justify-between transition-all duration-500 hover:bg-[var(--bg-subtle-hover)] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              } ${
                statsVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-none mb-2">
                <AnimatedCounter
                  target={stat.value}
                  decimals={stat.decimals}
                  isVisible={statsVisible}
                  lang={lang}
                />
              </p>
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {stat.label[lang]}
                </p>
                <p className="text-xs text-[var(--accent-gold-text)] mt-0.5">
                  {stat.sublabel[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
