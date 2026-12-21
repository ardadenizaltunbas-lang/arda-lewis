import { useEffect, useState } from 'react';
import type { Lang } from '../data/hamiltonData';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  isVisible: boolean;
  lang: Lang;
  duration?: number;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  isVisible,
  lang,
  duration = 1100,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Fast start, crisp motorsport deceleration (easeOutQuart)
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(target * eased);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isVisible, target, duration]);

  const formatted = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(isVisible ? displayValue : 0);

  return <span className="tabular-nums font-mono">{formatted}</span>;
}
