import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  TEAM_ERAS,
  UI_COPY,
  type Lang,
  type TeamEraSummary,
} from '../data/hamiltonData';
import { useReveal } from '../hooks/useScrollEffects';
import { TiltPortraitCard } from './TiltPortraitCard';
import { RevealItem } from './RevealItem';
import { ParallaxGhostNumber } from './ParallaxGhostNumber';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const { ref: erasRef, isVisible: erasVisible } = useReveal<HTMLDivElement>(0.1);
  const [selectedEra, setSelectedEra] = useState<TeamEraSummary | null>(null);

  const maxWins = Math.max(...TEAM_ERAS.map((e) => e.wins));

  useEffect(() => {
    if (!selectedEra) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEra(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedEra]);

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 lg:py-28 bg-transparent scroll-mt-16 overflow-x-clip"
    >
      <ParallaxGhostNumber text="44" align="right" />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative Heading + Verified Motto */}
          <RevealItem variant="left" className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-3">
              {UI_COPY.about.kicker[lang]}
            </p>
            <h2 className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.01em] mb-7 sm:mb-8">
              {UI_COPY.about.title[lang]}
            </h2>

            <div className="glass-panel-soft rounded-xl p-6 flex items-center gap-5">
              <img
                src="/assets/aistudio/LH_Monogram_1x_08583a53.png"
                alt="Lewis Hamilton LH Monogram"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-contain border border-[var(--border-gold-strong)] bg-[#0B0D10] shrink-0"
              />
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-[0.03em] text-[var(--accent-gold-text)] mb-1.5 leading-none">
                  {UI_COPY.about.motto}
                </p>
                <p className="text-xs sm:text-sm leading-[1.6] text-[var(--text-secondary)]">
                  {UI_COPY.about.mottoNote[lang]}
                </p>
              </div>
            </div>
          </RevealItem>

          {/* Right Editorial Prose */}
          <RevealItem
            variant="right"
            delayMs={100}
            className="lg:col-span-7 space-y-5 text-[15.5px] sm:text-base leading-[1.76] text-[var(--text-prose)] max-w-[66ch]"
          >
            <p>{UI_COPY.about.paragraph1[lang]}</p>
            <p>{UI_COPY.about.paragraph2[lang]}</p>
            <p>{UI_COPY.about.paragraph3[lang]}</p>

            {/* Unboxed quick factual metadata row */}
            <div className="pt-5 border-t border-[var(--border-gold)] flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-[var(--accent-gold-text)]">
              <span>
                {lang === 'tr' ? 'Doğum: 7 Ocak 1985' : 'Born: Jan 7, 1985'}
              </span>
              <span aria-hidden="true">·</span>
              <span>Stevenage, UK</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'tr' ? 'Şövalyelik: 2021' : 'Knighthood: 2021'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'tr' ? 'İlk F1 Yarışı: 2007' : 'F1 Debut: 2007'}</span>
            </div>
          </RevealItem>
        </div>

        {/* Three Team Eras — Original Copyright-Free Illustrated Animated Portrait Cards */}
        <div
          ref={erasRef}
          className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-[var(--border-gold)]"
        >
          <RevealItem variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                {lang === 'tr'
                  ? 'Üç Büyük Takım Dönemi · Özgün Çizim Serisi'
                  : 'Three Defining Eras · Original Illustration Series'}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {lang === 'tr'
                  ? 'Telifsiz, animasyon tarzı karakter çizimleri. Tam boyut için karta tıklayın.'
                  : 'Copyright-free animated character illustrations. Select any frame to inspect.'}
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--accent-gold-text)] shrink-0">
              {lang === 'tr'
                ? 'Galibiyet dağılımı · 21 + 84 + 1 = 106'
                : 'Victory share · 21 + 84 + 1 = 106'}
            </p>
          </RevealItem>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {TEAM_ERAS.map((era, index) => (
              <RevealItem key={era.id} variant="up" delayMs={index * 110} className="flex">
                <TiltPortraitCard
                  src={era.illustration}
                  alt={era.illustrationAlt[lang]}
                  objectPositionClass={era.objectPositionClass}
                  accentColor={era.accent}
                  topLabel={
                    lang === 'tr'
                      ? `Çizim 0${index + 1}`
                      : `Plate 0${index + 1}`
                  }
                  yearLabel={era.years}
                  title={era.team}
                  subtitle={era.summary[lang]}
                  statsLine={`${era.wins} ${
                    lang === 'tr' ? 'Galibiyet' : 'Wins'
                  } · ${era.poles} Pole · ${era.titles} ${
                    lang === 'tr' ? 'Şamp.' : 'Titles'
                  }`}
                  barRatio={Math.max(era.wins / maxWins, 0.05)}
                  isVisible={erasVisible}
                  delayMs={index * 100}
                  aspectClass="aspect-[3/4]"
                  viewLabel={lang === 'tr' ? 'Tam Boyut' : 'Inspect'}
                  onOpen={() => setSelectedEra(era)}
                />
              </RevealItem>
            ))}
          </div>
        </div>
      </div>

      {/* Illustrated Artwork Fullscreen Lightbox */}
      {selectedEra && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
          onClick={() => setSelectedEra(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="era-art-modal-title"
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--border-gold-strong)] bg-[var(--bg-modal)] backdrop-blur-xl animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-[var(--bg-modal)] backdrop-blur-md border-b border-[var(--border-gold)]">
              <span className="font-mono text-xs text-[var(--accent-gold-text)] truncate">
                {selectedEra.illustrationNote[lang]} · {selectedEra.years}
              </span>
              <button
                type="button"
                onClick={() => setSelectedEra(null)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-subtle-active)] hover:bg-[#E10600] hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
              >
                <span>{lang === 'tr' ? 'Kapat' : 'Close'}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-7 bg-[#0B0D10]/90 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedEra.illustration}
                  alt={selectedEra.illustrationAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[60vh] md:max-h-[70vh] object-contain animate-illustration-drift"
                />
              </div>

              <div className="md:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-[var(--border-gold)]">
                <div>
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-2">
                    {selectedEra.years}
                  </p>
                  <h3
                    id="era-art-modal-title"
                    className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-[1.04] mb-4"
                  >
                    {selectedEra.team}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[var(--text-prose)]">
                    {selectedEra.summary[lang]}
                  </p>
                </div>

                <div className="pt-5 border-t border-[var(--border-gold)] grid grid-cols-3 gap-4 font-mono tabular-nums">
                  <div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">
                      {selectedEra.wins}
                    </p>
                    <p className="text-[11px] text-[var(--accent-gold-text)]">
                      {lang === 'tr' ? 'Galibiyet' : 'Wins'}
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">
                      {selectedEra.poles}
                    </p>
                    <p className="text-[11px] text-[var(--accent-gold-text)]">Pole</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">
                      {selectedEra.titles}
                    </p>
                    <p className="text-[11px] text-[var(--accent-gold-text)]">
                      {lang === 'tr' ? 'Şamp.' : 'Titles'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
