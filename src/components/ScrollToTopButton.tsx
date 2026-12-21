import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { type Lang } from '../data/hamiltonData';
import { useScrollProgress } from '../hooks/useScrollEffects';

interface ScrollToTopButtonProps {
  lang: Lang;
}

export function ScrollToTopButton({ lang }: ScrollToTopButtonProps) {
  const progress = useScrollProgress();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > 360);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const handleClick = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const label = lang === 'tr' ? 'Yukarı Çık' : 'Back to Top';
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 group inline-flex items-center gap-2.5 min-h-[46px] pl-2 pr-2 sm:pr-4 py-1.5 rounded-full glass-panel border-[var(--border-gold-strong)] text-[var(--text-primary)] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-300 cursor-pointer hover:border-[#E10600]/70 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <span className="relative flex items-center justify-center w-9 h-9 rounded-full shrink-0">
        <svg
          className="absolute inset-0 w-9 h-9 -rotate-90"
          viewBox="0 0 36 36"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="var(--border-gold)"
            strokeWidth="2"
          />
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="#E10600"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <ArrowUp className="w-4 h-4 text-[var(--text-primary)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#E10600]" />
      </span>
      <span className="hidden sm:inline font-mono text-xs font-medium tracking-[0.04em] whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}
