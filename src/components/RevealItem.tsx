import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useScrollEffects';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale';

interface RevealItemProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  threshold?: number;
  className?: string;
}

export function RevealItem({
  children,
  variant = 'up',
  delayMs = 0,
  threshold = 0.08,
  className = '',
}: RevealItemProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(threshold);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
