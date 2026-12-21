import { useRef, useState, type MouseEvent } from 'react';
import { Maximize2 } from 'lucide-react';

interface TiltPortraitCardProps {
  src: string;
  alt: string;
  objectPositionClass?: string;
  accentColor: string;
  topLabel: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  statsLine: string;
  barRatio: number;
  isVisible: boolean;
  delayMs?: number;
  aspectClass?: string;
  viewLabel: string;
  onOpen: () => void;
}

export function TiltPortraitCard({
  src,
  alt,
  objectPositionClass = 'object-top',
  accentColor,
  topLabel,
  yearLabel,
  title,
  subtitle,
  statsLine,
  barRatio,
  isVisible,
  delayMs = 0,
  aspectClass = 'aspect-[3/4]',
  viewLabel,
  onOpen,
}: TiltPortraitCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 8,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transitionDelay: `${delayMs}ms`,
      }}
      className="tilt-stage w-full group glass-panel hover:border-[var(--border-gold-strong)] rounded-xl overflow-hidden flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
    >
      {/* Illustrated Keyframe Viewport */}
      <div className={`relative w-full overflow-hidden bg-[var(--bg-media-frame)] ${aspectClass}`}>
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1B1F27] to-[#0B0D10] p-6">
            <p className="font-display text-3xl font-bold text-[#F5F7FA]">{title}</p>
          </div>
        )}

        {/* Animated diagonal ink sheen beam on hover */}
        <div
          aria-hidden="true"
          className="ink-sweep-beam pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/22 to-transparent opacity-0"
        />

        {/* Crisp speed-line SVG corner overlay */}
        <svg
          viewBox="0 0 120 40"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-20 h-7 opacity-80 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path
            d="M12 20H110M38 10H110M64 30H110"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>

        {/* Soft bottom scrim (always dark over illustration) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D10]/88 via-[#0B0D10]/40 to-transparent"
        />

        {/* Bottom metadata caption inside art frame */}
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] tracking-[0.06em] text-[#C8A96A]">
            {topLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5F7FA] opacity-90 group-hover:text-[#E10600] transition-colors">
            <Maximize2 className="w-3 h-3" />
            <span>{viewLabel}</span>
          </span>
        </div>
      </div>

      {/* Clean Card Copy & Proportional Win Bar */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <h4 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-tight">
              {title}
            </h4>
            <span className="font-mono text-xs text-[var(--accent-gold-text)] shrink-0 tabular-nums">
              {yearLabel}
            </span>
          </div>

          <p className="text-sm leading-[1.64] text-[var(--text-secondary)] mb-5">
            {subtitle}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-primary)] mb-2 tabular-nums">
            <span>{statsLine}</span>
          </div>

          <div className="h-1.5 w-full bg-[var(--bg-track)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full origin-left transition-transform duration-1000 ease-out"
              style={{
                backgroundColor: accentColor,
                transform: isVisible ? `scaleX(${barRatio})` : 'scaleX(0)',
                transitionDelay: `${delayMs + 180}ms`,
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
