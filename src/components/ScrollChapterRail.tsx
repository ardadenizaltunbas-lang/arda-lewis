import { type Lang } from '../data/hamiltonData';

interface ScrollChapterRailProps {
  activeSection: string;
  lang: Lang;
}

const CHAPTERS = [
  { id: 'home', code: '01', tr: 'Başlangıç', en: 'Start' },
  { id: 'about', code: '02', tr: 'Hakkında', en: 'About' },
  { id: 'works', code: '03', tr: 'Çalışmalar', en: 'Works' },
  { id: 'timeline', code: '04', tr: 'Kariyer', en: 'Career' },
  { id: 'istanbul-park', code: 'TR', tr: 'İstanbul Park', en: 'Istanbul' },
  { id: 'inspiration', code: '05', tr: 'İlham', en: 'Inspire' },
  { id: 'references', code: '06', tr: 'Kaynakça', en: 'Sources' },
];

export function ScrollChapterRail({ activeSection, lang }: ScrollChapterRailProps) {
  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label={lang === 'tr' ? 'Bölüm göstergesi' : 'Section telemetry rail'}
      className="hidden min-[1340px]:flex fixed left-3 top-1/2 -translate-y-1/2 z-30 flex-col gap-3 select-none"
    >
      <div className="font-mono text-[9px] tracking-[0.16em] text-[var(--accent-gold-text)] opacity-80 pl-1">
        L44
      </div>

      <div className="relative flex flex-col gap-2.5 pl-1">
        <div
          aria-hidden="true"
          className="absolute left-[11px] top-1.5 bottom-1.5 w-px bg-[var(--border-gold-soft)]"
        />

        {CHAPTERS.map((chapter) => {
          const isActive = activeSection === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              className="group relative flex items-center gap-2.5 py-0.5 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-sm"
            >
              <span
                className={`relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'border-[#E10600] bg-[#E10600] scale-110 shadow-[0_0_12px_rgba(225,6,0,0.55)]'
                    : 'border-[var(--border-gold-strong)] bg-[var(--bg-base)] group-hover:border-[#E10600]'
                }`}
              >
                {isActive && <span className="h-1 w-1 rounded-full bg-white" />}
              </span>

              <span
                className={`font-mono text-[10px] tracking-[0.1em] transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold translate-x-0.5'
                    : 'text-[var(--text-secondary)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.code} · {lang === 'tr' ? chapter.tr : chapter.en}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
