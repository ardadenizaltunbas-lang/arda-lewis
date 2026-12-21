import { useReveal } from '../hooks/useScrollEffects';

interface SectionDividerProps {
  code: string;
  label: string;
}

export function SectionDivider({ code, label }: SectionDividerProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="max-w-[1280px] mx-auto px-4 sm:px-8 py-1 select-none overflow-hidden"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--accent-gold-text)] shrink-0">
          {code}
        </span>

        <div className="relative h-px flex-1 bg-[var(--border-gold-soft)] overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#E10600] via-[#C8A96A] to-transparent origin-left transition-transform duration-1000 ease-out"
            style={{ transform: isVisible ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </div>

        <span
          className={`h-1.5 w-1.5 rotate-45 bg-[#E10600] shrink-0 transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        />

        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-secondary)] shrink-0">
          {label}
        </span>
      </div>
    </div>
  );
}
