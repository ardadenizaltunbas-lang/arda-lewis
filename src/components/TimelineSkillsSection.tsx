import { useState } from 'react';
import {
  TIMELINE_EVENTS,
  UI_COPY,
  VERIFIED_RECORDS,
  type EraFilter,
  type Lang,
} from '../data/hamiltonData';
import { useElementScrollProgress, useReveal } from '../hooks/useScrollEffects';
import { RevealItem } from './RevealItem';
import { ParallaxGhostNumber } from './ParallaxGhostNumber';

interface TimelineSkillsSectionProps {
  lang: Lang;
}

const ERA_KEYS: EraFilter[] = ['all', 'early', 'mclaren', 'mercedes', 'ferrari'];

export function TimelineSkillsSection({ lang }: TimelineSkillsSectionProps) {
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [activeRecordId, setActiveRecordId] = useState<string>(
    VERIFIED_RECORDS[0].id
  );

  const { ref: recordsRef, isVisible: recordsVisible } =
    useReveal<HTMLDivElement>(0.1);
  const { ref: railRef, progress: railProgress } =
    useElementScrollProgress<HTMLDivElement>();

  const visibleEvents =
    eraFilter === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((event) => event.era === eraFilter);

  const activeRecord =
    VERIFIED_RECORDS.find((r) => r.id === activeRecordId) ?? VERIFIED_RECORDS[0];

  return (
    <section
      id="timeline"
      className="relative py-16 sm:py-20 lg:py-28 bg-transparent scroll-mt-16 overflow-x-clip"
    >
      <ParallaxGhostNumber text="07" align="right" />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <RevealItem variant="up" className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-3">
            {UI_COPY.timeline.kicker[lang]}
          </p>
          <h2 className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.01em] mb-3">
            {UI_COPY.timeline.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.68]">
            {UI_COPY.timeline.subtitle[lang]}
          </p>
        </RevealItem>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Filterable Career Timeline with Warm Gold Line */}
          <div className="lg:col-span-7">
            <div className="max-w-full overflow-x-auto no-scrollbar pb-1 mb-7">
              <div
                role="tablist"
                aria-label={lang === 'tr' ? 'Kariyer dönemleri' : 'Career eras'}
                className="inline-flex flex-nowrap items-center gap-1 p-1 glass-panel rounded-lg"
              >
                {ERA_KEYS.map((key) => {
                  const active = eraFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setEraFilter(key)}
                      className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                        active
                          ? 'bg-[#E10600] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]'
                      }`}
                    >
                      {UI_COPY.timeline.eraFilters[key][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={eraFilter}
              ref={railRef}
              className="relative pl-6 sm:pl-8 animate-panel-in"
            >
              {/* Warm metallic gold base rail */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-2 bottom-2 w-px bg-[#C8A96A]/32 overflow-hidden"
              >
                {/* Dynamic scroll-linked crimson progress fill */}
                <div
                  className="w-full h-full bg-gradient-to-b from-[#C8A96A] via-[#E10600] to-[#E10600] origin-top transition-transform duration-150 ease-out"
                  style={{
                    transform: `scaleY(${Math.min(Math.max((railProgress - 0.12) * 1.35, 0), 1).toFixed(3)})`,
                  }}
                />
              </div>

              <ol className="space-y-6">
                {visibleEvents.map((event, idx) => {
                  const isFerrari = event.era === 'ferrari';
                  return (
                    <li key={event.id} className="relative">
                      <RevealItem variant="left" delayMs={(idx % 4) * 55}>
                        {/* Diamond node on gold rail */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[21px] sm:-left-[29px] top-2 h-2.5 w-2.5 rotate-45 ${
                            isFerrari
                              ? 'bg-[#E10600] ring-4 ring-[var(--node-ring)]'
                              : 'bg-[#C8A96A] ring-4 ring-[var(--node-ring)]'
                          }`}
                        />

                        <div className="pb-6 border-b border-[var(--border-gold-soft)] last:border-b-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--text-secondary)]">
                              <span
                                className={`font-semibold tabular-nums ${
                                  isFerrari
                                    ? 'text-[#E10600]'
                                    : 'text-[var(--accent-gold-text)]'
                                }`}
                              >
                                {event.year}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{event.eraLabel[lang]}</span>
                              <span aria-hidden="true">·</span>
                              <span>{event.location[lang]}</span>
                            </div>
                            <span className="font-mono text-xs text-[var(--text-primary)] tabular-nums">
                              {event.metric[lang]}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1.5">
                            {event.title[lang]}
                          </h3>
                          <p className="text-sm leading-[1.68] text-[var(--text-secondary)] max-w-[60ch]">
                            {event.description[lang]}
                          </p>
                        </div>
                      </RevealItem>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right Column: Verified Official Records & Ratios (ZERO invented scores) */}
          <div ref={recordsRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <RevealItem variant="right" delayMs={80}>
              <div className="glass-panel rounded-xl p-5 sm:p-7">
                <div className="mb-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-1.5">
                    {UI_COPY.timeline.recordsHeading[lang]}
                  </h3>
                  <p className="text-xs text-[var(--accent-gold-text)]">
                    {UI_COPY.timeline.recordsNote[lang]}
                  </p>
                </div>

                <div className="space-y-3">
                  {VERIFIED_RECORDS.map((record, idx) => {
                    const isSelected = record.id === activeRecord.id;
                    return (
                      <button
                        key={record.id}
                        type="button"
                        onClick={() => setActiveRecordId(record.id)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                          isSelected
                            ? 'bg-[var(--bg-subtle-active)] border-[var(--border-gold-strong)]'
                            : 'bg-transparent border-transparent hover:bg-[var(--bg-subtle-hover)] hover:border-[var(--border-gold)]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <span
                            className={`text-sm font-medium ${
                              isSelected
                                ? 'text-[var(--text-primary)]'
                                : 'text-[var(--text-prose)]'
                            }`}
                          >
                            {record.title[lang]}
                          </span>
                          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)] shrink-0">
                            {record.displayValue}
                          </span>
                        </div>

                        <div className="h-1.5 w-full bg-[var(--bg-track)] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full origin-left transition-transform duration-1000 ease-out"
                            style={{
                              backgroundColor: isSelected ? '#E10600' : '#C8A96A',
                              transform: recordsVisible
                                ? `scaleX(${record.ratio})`
                                : 'scaleX(0)',
                              transitionDelay: `${idx * 70 + 140}ms`,
                            }}
                          />
                        </div>

                        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                          <span className="truncate">{record.shortNote[lang]}</span>
                          <span className="font-mono text-[11px] text-[var(--accent-gold-text)] shrink-0">
                            {record.ratioLabel[lang]}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active verified record detail panel */}
                <div
                  key={activeRecord.id}
                  className="mt-6 pt-5 border-t border-[var(--border-gold)] animate-panel-in"
                >
                  <p className="font-mono text-xs text-[var(--accent-gold-text)] mb-1.5">
                    {UI_COPY.timeline.benchmarkLabel[lang]} ·{' '}
                    {activeRecord.benchmarkRace[lang]}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    {activeRecord.title[lang]} ({activeRecord.displayValue})
                  </p>
                  <p className="text-xs sm:text-[13px] leading-[1.68] text-[var(--text-prose)] mb-2">
                    {activeRecord.details[lang]}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {activeRecord.sourceName}
                  </p>
                </div>
              </div>
            </RevealItem>
          </div>
        </div>
      </div>
    </section>
  );
}
