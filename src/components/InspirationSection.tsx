import { useState } from 'react';
import { ExternalLink, Play, Quote } from 'lucide-react';
import {
  HAMILTON_QUOTES,
  INSPIRATION_VIDEOS,
  UI_COPY,
  type Lang,
} from '../data/hamiltonData';
import { RevealItem } from './RevealItem';
import { ParallaxGhostNumber } from './ParallaxGhostNumber';

interface InspirationSectionProps {
  lang: Lang;
}

type InspirationTab = 'all' | 'videos' | 'quotes';

export function InspirationSection({ lang }: InspirationSectionProps) {
  const [activeTab, setActiveTab] = useState<InspirationTab>('all');
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const selfQuotes = HAMILTON_QUOTES.filter((q) => q.type === 'self');
  const aboutQuotes = HAMILTON_QUOTES.filter((q) => q.type === 'about');

  const tabs: { key: InspirationTab; label: string }[] = [
    { key: 'all', label: UI_COPY.inspiration.tabs.all[lang] },
    { key: 'videos', label: UI_COPY.inspiration.tabs.videos[lang] },
    { key: 'quotes', label: UI_COPY.inspiration.tabs.quotes[lang] },
  ];

  const showVideos = activeTab === 'all' || activeTab === 'videos';
  const showQuotes = activeTab === 'all' || activeTab === 'quotes';

  return (
    <section
      id="inspiration"
      className="relative py-16 sm:py-20 lg:py-28 bg-transparent scroll-mt-16 overflow-x-clip"
    >
      <ParallaxGhostNumber text="LH" align="left" />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header + Sub-tabs */}
        <RevealItem
          variant="up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-3">
              {UI_COPY.inspiration.kicker[lang]}
            </p>
            <h2 className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.01em] mb-3">
              {UI_COPY.inspiration.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.68]">
              {UI_COPY.inspiration.subtitle[lang]}
            </p>
          </div>

          <div className="max-w-full overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            <div
              role="tablist"
              aria-label={lang === 'tr' ? 'İçerik görünümü' : 'Content view'}
              className="inline-flex flex-nowrap items-center gap-1 p-1 glass-panel rounded-lg"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.key)}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                      active
                        ? 'bg-[#E10600] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealItem>

        <div key={activeTab} className="space-y-14 sm:space-y-16 animate-panel-in">
          {/* Curated YouTube Videos */}
          {showVideos && (
            <div>
              <RevealItem variant="up">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                  {UI_COPY.inspiration.videosHeading[lang]}
                </h3>
              </RevealItem>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {INSPIRATION_VIDEOS.map((video, idx) => (
                  <RevealItem
                    key={video.id}
                    variant="up"
                    delayMs={(idx % 2) * 100}
                    className="flex"
                  >
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full group glass-panel rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[var(--border-gold-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                    >
                      {/* Illustrated 16:9 Video Cover matching site aesthetic */}
                      <div className="relative aspect-[16/9] bg-[#0B0D10] overflow-hidden border-b border-[var(--border-gold)]">
                        {!failedCovers[video.id] ? (
                          <img
                            src={video.cover}
                            alt={video.coverAlt[lang]}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedCovers((prev) => ({
                                ...prev,
                                [video.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#161B24] via-[#0F1218] to-[#1E0E0E]" />
                        )}

                        {/* Measured scrim for crisp metadata readability */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D10]/70 via-[#0B0D10]/15 to-[#0B0D10]/65"
                        />

                        <div className="absolute inset-x-4 top-3.5 sm:inset-x-5 sm:top-4 flex items-center justify-between font-mono text-xs text-[#F5F7FA]">
                          <span className="truncate pr-3 drop-shadow">
                            {video.categoryLabel[lang]}
                          </span>
                          <span className="tabular-nums shrink-0 text-[#C8A96A]">
                            {video.index}
                          </span>
                        </div>

                        {/* Center Play Button Affordance */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        >
                          <span className="w-14 h-14 rounded-full bg-[#E10600]/92 border border-white/30 flex items-center justify-center text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                            <Play className="w-5 h-5 fill-white ml-0.5" />
                          </span>
                        </div>

                        {/* Hover ink sheen beam */}
                        <div
                          aria-hidden="true"
                          className="ink-sweep-beam pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"
                        />
                      </div>

                      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                        <div>
                          <h4 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-[1.08] mb-2 transition-colors">
                            {video.title}
                          </h4>
                          <p className="text-sm leading-[1.64] text-[var(--text-secondary)]">
                            {video.description[lang]}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[var(--border-gold-soft)] flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-[var(--accent-gold-text)]">
                            {video.channel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[#E10600] transition-colors whitespace-nowrap shrink-0">
                            <span>{UI_COPY.inspiration.watchOnYoutube[lang]}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </a>
                  </RevealItem>
                ))}
              </div>
            </div>
          )}

          {/* Quotes Section (Own Words & Michael Schumacher 2001) */}
          {showQuotes && (
            <div className="space-y-10">
              {/* Kendi Sözleri */}
              <div>
                <RevealItem variant="up">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                    {UI_COPY.inspiration.selfQuotesHeading[lang]}
                  </h3>
                </RevealItem>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {selfQuotes.map((quote, idx) => (
                    <RevealItem
                      key={quote.id}
                      variant="up"
                      delayMs={(idx % 2) * 90}
                      className="flex"
                    >
                      <blockquote className="w-full glass-panel rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div>
                          <Quote
                            aria-hidden="true"
                            className="w-6 h-6 text-[var(--accent-gold-text)] mb-4 opacity-85"
                          />
                          <p className="text-[15.5px] sm:text-base leading-[1.72] text-[var(--text-primary)]">
                            “{quote.text[lang]}”
                          </p>
                        </div>

                        <footer className="pt-4 border-t border-[var(--border-gold-soft)] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                          <span className="text-[var(--accent-gold-text)] font-medium">
                            {quote.author}
                          </span>
                          {quote.context && (
                            <span className="text-[var(--text-secondary)]">
                              {quote.context[lang]}
                            </span>
                          )}
                        </footer>
                      </blockquote>
                    </RevealItem>
                  ))}
                </div>
              </div>

              {/* Hakkında Söylenenler — Michael Schumacher Spotlight */}
              <div>
                <RevealItem variant="up">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                    {UI_COPY.inspiration.aboutQuotesHeading[lang]}
                  </h3>
                </RevealItem>

                {aboutQuotes.map((quote) => (
                  <RevealItem key={quote.id} variant="scale">
                    <blockquote
                      className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10 border-[var(--border-gold-strong)]"
                      style={{
                        backgroundImage:
                          'linear-gradient(135deg, var(--bg-spotlight-from), var(--bg-spotlight-via), var(--bg-spotlight-to))',
                      }}
                    >
                      <Quote
                        aria-hidden="true"
                        className="w-7 h-7 text-[#E10600] mb-5"
                      />
                      <p className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.24] text-[var(--text-primary)] max-w-4xl mb-6">
                        “{quote.text[lang]}”
                      </p>
                      <footer className="pt-5 border-t border-[var(--border-gold)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="font-display text-xl font-bold text-[var(--accent-gold-text)]">
                          {quote.author}
                        </span>
                        {quote.context && (
                          <span className="font-mono text-xs text-[var(--text-secondary)] max-w-xl sm:text-right">
                            {quote.context[lang]}
                          </span>
                        )}
                      </footer>
                    </blockquote>
                  </RevealItem>
                ))}
              </div>

              <p className="font-mono text-xs text-[var(--accent-gold-text)] text-center sm:text-left">
                {UI_COPY.inspiration.wikiquoteAttribution[lang]}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
