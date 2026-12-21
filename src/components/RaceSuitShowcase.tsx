import { useRef, useState, type MouseEvent } from 'react';
import { Check, Copy, Layers, Sparkles } from 'lucide-react';
import { type Lang } from '../data/hamiltonData';
import { RevealItem } from './RevealItem';

interface RaceSuitShowcaseProps {
  lang: Lang;
}

type SuitEraId = 'mclaren' | 'mercedes' | 'ferrari';

interface SwatchItem {
  hex: string;
  label: { tr: string; en: string };
}

interface SuitEraData {
  id: SuitEraId;
  tabLabel: { tr: string; en: string };
  title: { tr: string; en: string };
  years: string;
  suitCode: string;
  primary: string;
  secondary: string;
  accent: string;
  lining: string;
  swatches: [SwatchItem, SwatchItem, SwatchItem];
  summary: { tr: string; en: string };
  statLabel: { tr: string; en: string };
  statValue: { tr: string; en: string };
  statSub: { tr: string; en: string };
}

const SUIT_ERAS: SuitEraData[] = [
  {
    id: 'mclaren',
    tabLabel: {
      tr: 'McLaren Dönemi (2007–2012)',
      en: 'McLaren Era (2007–2012)',
    },
    title: {
      tr: 'McLaren Dönemi',
      en: 'McLaren Era',
    },
    years: '2007–2012',
    suitCode: 'SPEC-01 · 2007–12',
    primary: '#D8DEE6',
    secondary: '#2E3540',
    accent: '#0E9F9A',
    lining: '#9BA4B0',
    swatches: [
      { hex: '#D8DEE6', label: { tr: 'Gümüş', en: 'Silver' } },
      { hex: '#2E3540', label: { tr: 'Koyu Gri', en: 'Dark Slate' } },
      { hex: '#0E9F9A', label: { tr: 'Turkuaz', en: 'Teal' } },
    ],
    summary: {
      tr: 'İlk Formula 1 sezonuna 2007’de adım attı; 2008’de son virajda gelen puanla ilk dünya şampiyonluğunu kazandı. Altı sezonluk bu dönemde sade geometrik şeritlerle hatırlanan benzer dönem tasarımı, yarış temposu ve ıslak zemin başarısını simgeler.',
      en: 'Entered Formula 1 in 2007 and clinched his maiden world title at the final corner in 2008. Across six formative seasons, this inspired period-style silhouette reflects the sharp racecraft and wet-weather pace of his debut era.',
    },
    statLabel: { tr: 'Temel İstatistik', en: 'Core Statistic' },
    statValue: {
      tr: '21 Galibiyet · 26 Pole',
      en: '21 Wins · 26 Poles',
    },
    statSub: {
      tr: '1 Dünya Şampiyonluğu (2008)',
      en: '1 World Championship (2008)',
    },
  },
  {
    id: 'mercedes',
    tabLabel: {
      tr: 'Mercedes Dönemi (2013–2024)',
      en: 'Mercedes Era (2013–2024)',
    },
    title: {
      tr: 'Mercedes Dönemi',
      en: 'Mercedes Era',
    },
    years: '2013–2024',
    suitCode: 'SPEC-02 · 2013–24',
    primary: '#12161D',
    secondary: '#C9D0D8',
    accent: '#00A19B',
    lining: '#2A313D',
    swatches: [
      { hex: '#C9D0D8', label: { tr: 'Gümüş', en: 'Silver' } },
      { hex: '#12161D', label: { tr: 'Siyah', en: 'Black' } },
      { hex: '#00A19B', label: { tr: 'Turkuaz', en: 'Teal' } },
    ],
    summary: {
      tr: 'On iki sezon süren bu dönemde modern Formula 1 tarihinin en yüksek galibiyet serilerinden birini yakaladı. Gümüş ve siyah zemin üzerindeki ince turkuaz ve koyu gri çizgiler, altı dünya şampiyonluğunun kazanıldığı dönemi temsil eder.',
      en: 'Over twelve seasons, he authored one of the most successful stretches in modern Formula 1 history. Silver and black surfaces with thin teal and slate lines evoke the six-title era.',
    },
    statLabel: { tr: 'Temel İstatistik', en: 'Core Statistic' },
    statValue: {
      tr: '84 Galibiyet · 78 Pole',
      en: '84 Wins · 78 Poles',
    },
    statSub: {
      tr: '6 Dünya Şampiyonluğu (2014–2020)',
      en: '6 World Championships (2014–2020)',
    },
  },
  {
    id: 'ferrari',
    tabLabel: {
      tr: 'Ferrari Dönemi (2025–2026)',
      en: 'Ferrari Era (2025–2026)',
    },
    title: {
      tr: 'Ferrari Dönemi',
      en: 'Ferrari Era',
    },
    years: '2025–2026',
    suitCode: 'SPEC-03 · 2025–26',
    primary: '#E10600',
    secondary: '#C8A96A',
    accent: '#15181E',
    lining: '#8A0805',
    swatches: [
      { hex: '#E10600', label: { tr: 'Yarış Kırmızısı', en: 'Racing Red' } },
      { hex: '#C8A96A', label: { tr: 'Sıcak Altın', en: 'Warm Gold' } },
      { hex: '#15181E', label: { tr: 'Karbon', en: 'Carbon' } },
    ],
    summary: {
      tr: '2025 yılında kariyerinde yeni bir sayfa açarak yarış kırmızısı ve sıcak altın detaylı döneme geçti. Uyum sezonunun ardından 2026 Barcelona-Catalunya GP’sinde bu dönemdeki ilk galibiyetini ve pole pozisyonunu kazandı.',
      en: 'Turned a new chapter in 2025 with racing red and warm gold details. Following an adaptation year, he captured his first victory and pole position of this era at the 2026 Barcelona-Catalunya Grand Prix.',
    },
    statLabel: { tr: 'Temel İstatistik', en: 'Core Statistic' },
    statValue: {
      tr: '1 Galibiyet · 7 Podyum (2026)',
      en: '1 Win · 7 Podiums (2026)',
    },
    statSub: {
      tr: 'Kariyer toplamında 106. galibiyet',
      en: '106th career Grand Prix victory',
    },
  },
];

/**
 * Stylized, completely logo-free geometric vector racing suit silhouette.
 * Zero official team badges, brand names, sponsor text, or photos.
 */
function StylizedSuitSvg({ era }: { era: SuitEraData }) {
  const isMclaren = era.id === 'mclaren';
  const isMercedes = era.id === 'mercedes';

  return (
    <svg
      viewBox="0 0 280 380"
      className="w-full max-w-[235px] sm:max-w-[260px] h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
      role="img"
      aria-label={era.title.en}
    >
      <defs>
        <linearGradient id={`suitGrad-${era.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={era.primary} />
          <stop offset="100%" stopColor={era.lining} />
        </linearGradient>
        <linearGradient id={`shineGrad-${era.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.03)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.26)" />
        </linearGradient>
      </defs>

      {/* Subtle circular pedestal ring */}
      <ellipse
        cx="140"
        cy="352"
        rx="82"
        ry="12"
        fill={isMclaren ? era.accent : era.secondary}
        opacity="0.16"
      />
      <circle
        cx="140"
        cy="176"
        r="118"
        fill="none"
        stroke={isMclaren ? era.accent : era.secondary}
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.32"
      />

      {/* Stylized driver helmet silhouette (plain visor, zero logos) */}
      <path
        d="M111 46 C111 22 123 12 140 12 C157 12 169 22 169 46 C169 62 161 73 140 73 C119 73 111 62 111 46 Z"
        fill={era.primary}
        stroke={era.secondary}
        strokeWidth="2"
      />
      <path
        d="M115 41 Q140 31 165 41 L162 55 Q140 62 118 55 Z"
        fill="#0B0D10"
        stroke={era.accent}
        strokeWidth="1.5"
      />
      <path
        d="M122 44 Q138 38 152 43"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Neck Collar */}
      <rect
        x="119"
        y="71"
        width="42"
        height="16"
        rx="5"
        fill={era.secondary}
        stroke="#0B0D10"
        strokeWidth="1.5"
      />
      <rect x="132" y="75" width="16" height="8" rx="2" fill={era.accent} />

      {/* Main Racing Suit Torso & Arms */}
      <path
        d="M119 84 L80 96 C66 101 58 112 52 132 L38 206 C36 214 40 220 48 221 L62 223 L78 156 L84 148 L88 214 L92 332 C92 340 97 344 105 344 L125 344 C131 344 134 339 135 331 L140 248 L145 331 C146 339 149 344 155 344 L175 344 C183 344 188 340 188 332 L192 214 L196 148 L202 156 L218 223 L232 221 C240 220 244 214 242 206 L228 132 C222 112 214 101 200 96 L161 84 Z"
        fill={`url(#suitGrad-${era.id})`}
        stroke={era.secondary}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Era 1: Silver + Dark Slate + Teal simple geometric stripes */}
      {isMclaren && (
        <>
          <path
            d="M84 96 L108 88 L113 205 L88 205 Z"
            fill={era.secondary}
            opacity="0.92"
          />
          <path
            d="M196 96 L172 88 L167 205 L192 205 Z"
            fill={era.secondary}
            opacity="0.92"
          />
          <path
            d="M108 116 L172 116 L169 124 L111 124 Z"
            fill={era.accent}
            opacity="0.95"
          />
          <path
            d="M112 128 L168 128 L166 132 L114 132 Z"
            fill={era.secondary}
            opacity="0.85"
          />
          <line
            x1="88"
            y1="214"
            x2="92"
            y2="330"
            stroke={era.accent}
            strokeWidth="2.5"
            opacity="0.85"
          />
          <line
            x1="192"
            y1="214"
            x2="188"
            y2="330"
            stroke={era.accent}
            strokeWidth="2.5"
            opacity="0.85"
          />
        </>
      )}

      {/* Era 2: Silver, Black + thin Teal/Slate accents */}
      {isMercedes && (
        <>
          <path
            d="M90 95 L128 86 L128 206 L88 206 Z"
            fill={era.secondary}
            opacity="0.22"
          />
          <path
            d="M190 95 L152 86 L152 206 L192 206 Z"
            fill={era.secondary}
            opacity="0.22"
          />
          <path
            d="M88 122 L192 122 L191 127 L89 127 Z"
            fill={era.accent}
            opacity="0.92"
          />
          <path
            d="M90 131 L190 131"
            stroke="#596373"
            strokeWidth="1.8"
            opacity="0.8"
          />
          <path
            d="M66 132 L46 208"
            stroke={era.accent}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M214 132 L234 208"
            stroke={era.accent}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Era 3: Racing Red + Warm Gold chevrons */}
      {era.id === 'ferrari' && (
        <>
          <path
            d="M85 97 L107 90 L118 204 L91 204 Z"
            fill="#15181E"
            opacity="0.3"
          />
          <path
            d="M195 97 L173 90 L162 204 L189 204 Z"
            fill="#15181E"
            opacity="0.3"
          />
          <path
            d="M95 118 L140 130 L185 118"
            fill="none"
            stroke={era.secondary}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M96 126 L140 138 L184 126"
            fill="none"
            stroke={era.secondary}
            strokeWidth="1.5"
            opacity="0.72"
          />
        </>
      )}

      {/* Shoulder epaulettes */}
      <path
        d="M88 94 L118 85 L120 96 L91 105 Z"
        fill={era.secondary}
        opacity="0.95"
      />
      <path
        d="M192 94 L162 85 L160 96 L189 105 Z"
        fill={era.secondary}
        opacity="0.95"
      />

      {/* Waist belt & buckle */}
      <rect
        x="88"
        y="200"
        width="104"
        height="14"
        rx="4"
        fill="#0B0D10"
        stroke={era.secondary}
        strokeWidth="1.5"
      />
      <rect x="129" y="198" width="22" height="18" rx="3" fill={era.accent} />

      {/* Center vertical zipper line */}
      <line
        x1="140"
        y1="87"
        x2="140"
        y2="246"
        stroke={era.secondary}
        strokeWidth="1.8"
        strokeDasharray="4 3"
        opacity="0.85"
      />

      {/* Quilted torso contour stitching */}
      <path
        d="M106 146 L174 146 M109 162 L171 162 M112 178 L168 178"
        stroke={isMclaren ? '#2E3540' : '#FFFFFF'}
        strokeOpacity="0.18"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Knee flex panels */}
      <rect
        x="99"
        y="268"
        width="26"
        height="16"
        rx="4"
        fill={era.secondary}
        opacity="0.28"
      />
      <rect
        x="155"
        y="268"
        width="26"
        height="16"
        rx="4"
        fill={era.secondary}
        opacity="0.28"
      />

      {/* Wrist & ankle cuffs */}
      <path d="M40 210 L64 214 L62 223 L38 219 Z" fill={era.accent} />
      <path d="M240 210 L216 214 L218 223 L242 219 Z" fill={era.accent} />
      <rect x="92" y="330" width="42" height="10" rx="3" fill={era.accent} />
      <rect x="146" y="330" width="42" height="10" rx="3" fill={era.accent} />

      {/* Soft lighting sheen overlay */}
      <path
        d="M119 84 L80 96 C66 101 58 112 52 132 L38 206 C36 214 40 220 48 221 L62 223 L78 156 L84 148 L88 214 L92 332 C92 340 97 344 105 344 L125 344 C131 344 134 339 135 331 L140 248 L145 331 C146 339 149 344 155 344 L175 344 C183 344 188 340 188 332 L192 214 L196 148 L202 156 L218 223 L232 221 C240 220 244 214 242 206 L228 132 C222 112 214 101 200 96 L161 84 Z"
        fill={`url(#shineGrad-${era.id})`}
        pointerEvents="none"
      />
    </svg>
  );
}

export function RaceSuitShowcase({ lang }: RaceSuitShowcaseProps) {
  const [activeId, setActiveId] = useState<SuitEraId>('ferrari');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeEra =
    SUIT_ERAS.find((era) => era.id === activeId) ?? SUIT_ERAS[2];

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 14,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <section
      id="race-suits"
      aria-labelledby="race-suits-heading"
      className="pb-16 sm:pb-20 lg:pb-24 bg-transparent scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <RevealItem variant="up" threshold={0.1}>
          <div className="glass-panel rounded-2xl border-[var(--border-gold-strong)] overflow-hidden min-w-0">
            {/* Era-tinted top accent rail */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full transition-all duration-500"
              style={{
                backgroundImage: `linear-gradient(to right, ${activeEra.primary}, ${activeEra.secondary}, ${activeEra.accent})`,
              }}
            />

            <div className="p-5 sm:p-8 lg:p-10 space-y-7 min-w-0">
              {/* Header + 3 Era Tabs */}
              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 min-w-0">
                <div className="max-w-2xl min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent-gold-text)] mb-2.5">
                    <Layers className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                    <span>
                      {lang === 'tr'
                        ? 'Benzer Dönem Tasarımı · Telifsiz SVG'
                        : 'Period-Inspired Design · Logo-Free SVG'}
                    </span>
                  </div>

                  <h2
                    id="race-suits-heading"
                    className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.01em] break-words"
                  >
                    {lang === 'tr'
                      ? 'Dönem Tulumu Vitrini (3 Dönem)'
                      : 'Era Race Suit Showcase (3 Eras)'}
                  </h2>
                </div>

                {/* Mobile-scrollable 3-tab selector */}
                <div className="max-w-full overflow-x-auto no-scrollbar pb-1 xl:pb-0">
                  <div
                    role="tablist"
                    aria-label={
                      lang === 'tr' ? 'Yarış tulumu dönemleri' : 'Race suit eras'
                    }
                    className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-lg border border-[var(--border-gold)] bg-[var(--bg-control)]"
                  >
                    {SUIT_ERAS.map((era) => {
                      const active = era.id === activeId;
                      return (
                        <button
                          key={era.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveId(era.id)}
                          className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                            active
                              ? 'bg-[#E10600] text-white'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                            style={{
                              backgroundColor:
                                era.id === 'mclaren' ? era.accent : era.secondary,
                            }}
                          />
                          <span>{era.tabLabel[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive 2-Column Showcase Stage */}
              <div
                key={activeEra.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center animate-panel-in min-w-0"
              >
                {/* Left: 3D Tilt Interactive Suit Viewport */}
                <div className="lg:col-span-5 flex justify-center min-w-0">
                  <div
                    ref={stageRef}
                    onMouseMove={handleStageMove}
                    onMouseLeave={resetTilt}
                    style={{
                      transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                      backgroundImage: `radial-gradient(circle at 50% 42%, ${
                        activeEra.id === 'mclaren'
                          ? activeEra.accent
                          : activeEra.secondary
                      }24, transparent 68%)`,
                    }}
                    className="tilt-stage group relative w-full max-w-[380px] rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-surface-soft)] px-6 py-7 sm:py-8 flex flex-col items-center justify-between overflow-hidden min-w-0"
                  >
                    <div className="w-full flex items-center justify-between font-mono text-[11px] text-[var(--accent-gold-text)] mb-3">
                      <span>{activeEra.suitCode}</span>
                      <span className="inline-flex items-center gap-1 opacity-85">
                        <Sparkles className="w-3 h-3 text-[#E10600]" />
                        <span>3D</span>
                      </span>
                    </div>

                    <div className="relative z-10 w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                      <StylizedSuitSvg era={activeEra} />
                    </div>

                    {/* Diagonal hover ink sheen */}
                    <div
                      aria-hidden="true"
                      className="ink-sweep-beam pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/18 to-transparent opacity-0"
                    />

                    <p className="mt-3 font-mono text-[11px] text-[var(--text-secondary)] text-center">
                      {lang === 'tr'
                        ? 'Üzerine gelerek 3D eğim efektini deneyin'
                        : 'Hover to experience the 3D tilt effect'}
                    </p>
                  </div>
                </div>

                {/* Right: Era Details, 3 Swatches & Key Verified Stat */}
                <div className="lg:col-span-7 space-y-6 min-w-0">
                  <div>
                    <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-gold-text)] mb-2 tabular-nums">
                      {activeEra.years}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-[1.06] mb-3 break-words">
                      {activeEra.title[lang]}
                    </h3>
                    <p className="text-sm sm:text-[15.5px] leading-[1.72] text-[var(--text-prose)] max-w-[62ch]">
                      {activeEra.summary[lang]}
                    </p>
                  </div>

                  {/* 3 Era Color Palette Swatches (click to copy hex) */}
                  <div className="space-y-3 min-w-0">
                    <p className="font-mono text-xs text-[var(--accent-gold-text)]">
                      {lang === 'tr'
                        ? 'Dönem Renk Kodları (kopyalamak için tıklayın)'
                        : 'Era Color Codes (click to copy)'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 min-w-0">
                      {activeEra.swatches.map((swatch) => {
                        const isCopied = copiedHex === swatch.hex;
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleCopyHex(swatch.hex)}
                            className="group rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface-soft)] hover:border-[var(--border-gold-strong)] p-3 flex items-center gap-3 text-left transition-colors cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-9 h-9 rounded-lg border border-black/15 shrink-0"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-[var(--text-primary)] truncate">
                                {swatch.label[lang]}
                              </p>
                              <p className="font-mono text-[11px] text-[var(--text-secondary)] inline-flex items-center gap-1 tabular-nums">
                                <span>
                                  {isCopied
                                    ? lang === 'tr'
                                      ? 'Kopyalandı'
                                      : 'Copied'
                                    : swatch.hex}
                                </span>
                                {isCopied ? (
                                  <Check className="w-3 h-3 text-[#C8A96A]" />
                                ) : (
                                  <Copy className="w-2.5 h-2.5 opacity-0 group-hover:opacity-80 transition-opacity" />
                                )}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Single Key Verified Stat Highlight */}
                  <div className="rounded-xl border border-[var(--border-gold)] bg-[var(--bg-subtle-active)] p-5 sm:p-6 min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.05em] text-[var(--accent-gold-text)] mb-1.5">
                      {activeEra.statLabel[lang]}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight tabular-nums">
                      {activeEra.statValue[lang]}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                      {activeEra.statSub[lang]}
                    </p>
                  </div>

                  <p className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === 'tr'
                      ? 'Not: Takım adları yalnızca tarihsel dönem etiketi olarak kullanılmıştır; tulum çizimleri resmi takım logosu, marka adı veya sponsor yazısı içermeyen özgün benzer dönem tasarımlarıdır.'
                      : 'Note: Team names are used solely as historical era labels; suit illustrations are original period-inspired designs with no official logos, brand names, or sponsor markings.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealItem>
      </div>
    </section>
  );
}
