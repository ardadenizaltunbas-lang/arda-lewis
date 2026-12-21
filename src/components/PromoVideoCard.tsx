import { Film } from 'lucide-react';
import { type Lang } from '../data/hamiltonData';
import { RevealItem } from './RevealItem';

interface PromoVideoCardProps {
  lang: Lang;
}

export function PromoVideoCard({ lang }: PromoVideoCardProps) {
  return (
    <section
      aria-label={lang === 'tr' ? 'Tanıtım videosu' : 'Promo video'}
      className="pb-16 sm:pb-20 lg:pb-24 bg-transparent"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <RevealItem variant="scale" threshold={0.12}>
          <div className="glass-panel rounded-2xl overflow-hidden">
            {/* Header Row */}
            <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[var(--border-gold)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Film className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-none tracking-tight">
                  {lang === 'tr' ? 'Tanıtım Filmi' : 'Feature Promo'}
                </h3>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-gold-text)]">
                <span>{lang === 'tr' ? 'Video Gösterimi' : 'Video Showcase'}</span>
                <span aria-hidden="true">·</span>
                <span>#44</span>
              </div>
            </div>

            {/* Dark Racing-Themed Video Frame (no poster attribute as requested) */}
            <div className="relative w-full aspect-video bg-[#0B0D10]">
              <video
                src="/assets/aistudio/promo.mp4.mp4"
                controls
                playsInline
                muted
                preload="metadata"
                className="w-full h-full object-contain bg-[#0B0D10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
              />
            </div>

            {/* Subtle Caption Footer */}
            <div className="px-5 sm:px-7 py-3.5 sm:py-4 border-t border-[var(--border-gold-soft)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <span>
                {lang === 'tr'
                  ? 'Sessiz başlatma etkin · Kontrollerden sesi açabilir ve tam ekrana geçebilirsiniz.'
                  : 'Muted by default · Use player controls to unmute or enter fullscreen.'}
              </span>
              <span className="font-mono text-[var(--accent-gold-text)]">MP4</span>
            </div>
          </div>
        </RevealItem>
      </div>
    </section>
  );
}
