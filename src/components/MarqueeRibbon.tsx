interface MarqueeRibbonProps {
  items: string[];
  accent?: boolean;
}

export function MarqueeRibbon({ items, accent = false }: MarqueeRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y backdrop-blur-md select-none transition-colors duration-300 ${
        accent
          ? 'border-[var(--border-gold)] bg-[var(--bg-marquee-accent)] text-[var(--text-primary)]'
          : 'border-[var(--border-gold-soft)] bg-[var(--bg-marquee)] text-[var(--text-secondary)]'
      }`}
    >
      <div className="marquee-track py-3.5 items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-5 sm:px-6 font-display text-sm sm:text-base font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
              {item}
            </span>
            <span
              className={`h-1.5 w-1.5 rotate-45 shrink-0 ${
                accent ? 'bg-[#E10600]' : 'bg-[#C8A96A]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
