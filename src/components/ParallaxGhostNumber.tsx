import { useElementScrollProgress } from '../hooks/useScrollEffects';

interface ParallaxGhostNumberProps {
  text: string;
  align?: 'left' | 'right';
  className?: string;
}

export function ParallaxGhostNumber({
  text,
  align = 'right',
  className = '',
}: ParallaxGhostNumberProps) {
  const { ref, progress } = useElementScrollProgress<HTMLDivElement>();
  const translateY = (0.5 - progress) * 90;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden absolute inset-x-0 top-0 bottom-0 -z-10 ${className}`}
    >
      <div
        className={`max-w-[1440px] mx-auto px-4 sm:px-8 h-full flex ${
          align === 'right' ? 'justify-end' : 'justify-start'
        } items-start pt-4 sm:pt-8`}
      >
        <span
          className="font-display font-bold leading-none tracking-[-0.04em] text-[clamp(7.5rem,20vw,18rem)] ghost-numeral transition-transform duration-100 ease-out"
          style={{
            transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
}
