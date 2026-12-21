import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  REFERENCE_ITEMS,
  UI_COPY,
  type Lang,
  type RefCategory,
} from '../data/hamiltonData';
import { RevealItem } from './RevealItem';

interface ReferencesSectionProps {
  lang: Lang;
}

const REF_FILTER_KEYS: RefCategory[] = ['all', 'stats', 'bio', 'projects', 'media'];

export function ReferencesSection({ lang }: ReferencesSectionProps) {
  const [category, setCategory] = useState<RefCategory>('all');

  const visibleRefs =
    category === 'all'
      ? REFERENCE_ITEMS
      : REFERENCE_ITEMS.filter((item) => item.category === category);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="references"
        className="py-16 sm:py-20 lg:py-28 bg-transparent scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <RevealItem
            variant="up"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-3">
                {UI_COPY.references.kicker[lang]}
              </p>
              <h2 className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.01em] mb-3">
                {UI_COPY.references.title[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.68]">
                {UI_COPY.references.subtitle[lang]}
              </p>
            </div>

            <div className="max-w-full overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              <div
                role="tablist"
                aria-label={
                  lang === 'tr' ? 'Kaynak kategorileri' : 'Reference categories'
                }
                className="inline-flex flex-nowrap items-center gap-1 p-1 glass-panel rounded-lg"
              >
                {REF_FILTER_KEYS.map((key) => {
                  const active = category === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(key)}
                      className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                        active
                          ? 'bg-[#E10600] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]'
                      }`}
                    >
                      {UI_COPY.references.filters[key][lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealItem>

          {/* Translucent hairline bibliography rows */}
          <RevealItem variant="up" delayMs={80}>
            <div
              key={category}
              className="glass-panel rounded-xl divide-y divide-[var(--border-gold-soft)] overflow-hidden animate-panel-in"
            >
              {visibleRefs.map((refItem) => (
                <div
                  key={refItem.id}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center transition-colors duration-200 hover:bg-[var(--bg-subtle-hover)]"
                >
                  <div className="md:col-span-1 font-mono text-sm font-semibold text-[var(--accent-gold-text)] tabular-nums">
                    {refItem.index}
                  </div>

                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--accent-gold-text)] mb-1">
                      <span>{refItem.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{refItem.publisher}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{refItem.year}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-tight mb-1">
                      {refItem.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {refItem.note[lang]}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right space-y-0.5">
                    <p className="font-mono text-[11px] text-[var(--accent-gold-text)]">
                      {refItem.publisher}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)] break-all md:break-normal">
                      {refItem.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealItem>
        </div>
      </section>

      {/* Clean Minimal Translucent Footer */}
      <footer className="border-t border-[var(--border-gold)] bg-[var(--bg-footer)] backdrop-blur-md transition-colors duration-300">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-9 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5 max-w-xl">
            <img
              src="/assets/aistudio/LH_Monogram_1x_08583a53.png"
              alt="Lewis Hamilton LH Monogram"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-contain border border-[var(--border-gold-strong)] bg-[#0B0D10] shrink-0"
            />
            <div className="space-y-1.5">
              <p className="font-display text-lg font-bold tracking-[0.07em] text-[var(--accent-gold-text)]">
                {UI_COPY.brand}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {UI_COPY.footer.note[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-gold-strong)] bg-[var(--bg-subtle-hover)] hover:border-[#C8A96A] text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </>
  );
}
