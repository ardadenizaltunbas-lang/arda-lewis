import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Trophy, X } from 'lucide-react';
import {
  UI_COPY,
  WORKS_DATA,
  type Lang,
  type WorkCategory,
  type WorkItem,
} from '../data/hamiltonData';
import { RevealItem } from './RevealItem';
import { ParallaxGhostNumber } from './ParallaxGhostNumber';

interface WorksSectionProps {
  lang: Lang;
}

const FILTER_KEYS: WorkCategory[] = ['all', 'track', 'fashion', 'impact', 'film'];

export function WorksSection({ lang }: WorksSectionProps) {
  const [filter, setFilter] = useState<WorkCategory>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredWorks =
    filter === 'all'
      ? WORKS_DATA
      : WORKS_DATA.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedWork) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedWork(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedWork]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="works"
      className="relative py-16 sm:py-20 lg:py-28 bg-transparent scroll-mt-16 overflow-x-clip"
    >
      <ParallaxGhostNumber text="106" align="left" />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        <RevealItem
          variant="up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-3">
              {UI_COPY.works.kicker[lang]}
            </p>
            <h2 className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.01em] mb-3">
              {UI_COPY.works.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.68]">
              {UI_COPY.works.subtitle[lang]}
            </p>
          </div>

          {/* Horizontal swipeable segmented filter tabs on mobile */}
          <div className="max-w-full overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            <div
              role="tablist"
              aria-label={lang === 'tr' ? 'Çalışma kategorileri' : 'Work categories'}
              className="inline-flex flex-nowrap items-center gap-1 p-1 glass-panel rounded-lg"
            >
              {FILTER_KEYS.map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(key)}
                    className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                      active
                        ? 'bg-[#E10600] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]'
                    }`}
                  >
                    {UI_COPY.works.filters[key][lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealItem>

        {/* Dynamic Translucent Bento Grid */}
        <div
          key={filter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 animate-panel-in"
        >
          {filteredWorks.map((work, idx) => {
            const isTopWide =
              filter === 'all' && work.featured === true && idx === 0;
            const isBottomWide =
              filter === 'all' && work.id === 'almave-venture';
            const isWide = isTopWide || isBottomWide;
            const hasImage = Boolean(work.image) && !failedImages[work.id];

            return (
              <RevealItem
                key={work.id}
                variant="up"
                delayMs={(idx % 3) * 80}
                className={`flex ${
                  isTopWide || isBottomWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <article
                  onClick={() => setSelectedWork(work)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedWork(work);
                    }
                  }}
                  className="group relative w-full rounded-xl overflow-hidden glass-panel flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-[var(--border-gold-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                >
                  {/* Media Container or Typographic Monograph Plate */}
                  <div
                    className={`relative overflow-hidden bg-[var(--bg-media-frame)] ${
                      isTopWide
                        ? 'aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:flex-1'
                        : isBottomWide
                        ? 'min-h-[220px] lg:flex-1'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {hasImage ? (
                      <img
                        src={work.image}
                        alt={work.imageAlt ? work.imageAlt[lang] : work.title[lang]}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(work.id)}
                        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                          work.id === 'mclaren-2008-title'
                            ? 'object-[50%_12%]'
                            : 'object-center'
                        } ${isTopWide ? 'lg:absolute lg:inset-0' : ''}`}
                      />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col justify-between p-6 sm:p-8"
                        style={{
                          backgroundImage:
                            'linear-gradient(135deg, var(--bg-plate-from), var(--bg-plate-via), var(--bg-plate-to))',
                        }}
                      >
                        <div className="flex items-center justify-between font-mono text-xs text-[var(--accent-gold-text)]">
                          <span>{work.plateCode ?? work.categoryLabel[lang]}</span>
                          <span className="tabular-nums">{work.year}</span>
                        </div>

                        <div className="my-auto py-4">
                          <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-none">
                            {work.plateStat ? work.plateStat[lang] : work.year}
                          </p>
                          <svg
                            viewBox="0 0 240 24"
                            className="w-40 h-6 mt-4 text-[var(--accent-gold-text)]"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M0 12H168L188 4H240"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <path
                              d="M0 18H132L148 12"
                              stroke="#E10600"
                              strokeWidth="1.5"
                            />
                          </svg>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <Trophy className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" />
                          <span>{work.categoryLabel[lang]}</span>
                        </div>
                      </div>
                    )}

                    {hasImage && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-[#0B0D10]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                      />
                    )}
                  </div>

                  {/* Clean Card Body — Zero Pill Metadata */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-gold-text)] mb-2">
                        <span>{work.categoryLabel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{work.year}</span>
                      </div>

                      <h3
                        className={`font-display font-bold text-[var(--text-primary)] leading-[1.08] mb-2 ${
                          isWide ? 'text-2xl sm:text-3xl' : 'text-2xl'
                        }`}
                      >
                        {work.title[lang]}
                      </h3>

                      <p className="text-sm leading-[1.64] text-[var(--text-secondary)] line-clamp-2">
                        {work.description[lang]}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border-gold-soft)] flex items-center justify-between text-xs font-medium text-[var(--text-primary)]">
                      <span className="group-hover:text-[#E10600] transition-colors">
                        {UI_COPY.works.openModal[lang]}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E10600]" />
                    </div>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox / Detail Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
          onClick={() => setSelectedWork(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--border-gold-strong)] bg-[var(--bg-modal)] backdrop-blur-xl animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top close bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 bg-[var(--bg-modal)] backdrop-blur-md border-b border-[var(--border-gold)]">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-gold-text)]">
                <span>{selectedWork.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedWork.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-subtle-active)] hover:bg-[#E10600] hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                aria-label={UI_COPY.works.closeModal[lang]}
              >
                <span>{UI_COPY.works.closeModal[lang]}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedWork.image && !failedImages[selectedWork.id] && (
              <div
                className={`w-full bg-[#0B0D10]/90 overflow-hidden ${
                  selectedWork.id === 'mclaren-2008-title'
                    ? 'max-h-[56vh] flex items-center justify-center'
                    : 'aspect-[16/9]'
                }`}
              >
                <img
                  src={selectedWork.image}
                  alt={
                    selectedWork.imageAlt
                      ? selectedWork.imageAlt[lang]
                      : selectedWork.title[lang]
                  }
                  referrerPolicy="no-referrer"
                  className={
                    selectedWork.id === 'mclaren-2008-title'
                      ? 'w-full max-h-[56vh] object-contain'
                      : 'w-full h-full object-cover object-center'
                  }
                />
              </div>
            )}

            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <h3
                  id="work-modal-title"
                  className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-[1.04] mb-2"
                >
                  {selectedWork.title[lang]}
                </h3>
                <p className="text-sm font-medium text-[var(--accent-gold-text)]">
                  {selectedWork.subtitle[lang]}
                </p>
              </div>

              <p className="text-[15px] sm:text-base leading-[1.74] text-[var(--text-prose)]">
                {selectedWork.details[lang]}
              </p>

              <div className="pt-5 border-t border-[var(--border-gold)]">
                <h4 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3">
                  {UI_COPY.works.highlightsTitle[lang]}
                </h4>
                <ul className="space-y-2.5">
                  {selectedWork.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-[var(--text-prose)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#C8A96A] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[var(--border-gold)] flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="font-mono text-[11px] text-[var(--accent-gold-text)]">
                    {lang === 'tr' ? 'Bilgi Kaynağı' : 'Reference Source'}
                  </p>
                  <p className="text-xs text-[var(--text-prose)]">
                    {selectedWork.sourceName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedWork(null);
                    setTimeout(() => {
                      document
                        .getElementById('references')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 80);
                  }}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-gold-strong)] bg-[var(--bg-subtle-hover)] hover:border-[#C8A96A] hover:bg-[var(--bg-subtle-active)] text-[var(--text-primary)] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                >
                  <span>{UI_COPY.works.sourceLink[lang]}</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
