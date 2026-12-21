import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { UI_COPY, type Lang } from '../data/hamiltonData';
import { useScrollProgress } from '../hooks/useScrollEffects';
import type { ThemeMode } from '../App';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
}

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
}: NavbarProps) {
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: UI_COPY.nav.home[lang] },
    { id: 'about', label: UI_COPY.nav.about[lang] },
    { id: 'works', label: UI_COPY.nav.works[lang] },
    { id: 'timeline', label: UI_COPY.nav.timeline[lang] },
    { id: 'inspiration', label: UI_COPY.nav.inspiration[lang] },
    { id: 'references', label: UI_COPY.nav.references[lang] },
  ];

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const themeLabel =
    theme === 'dark'
      ? lang === 'tr'
        ? 'Açık moda geç'
        : 'Switch to light mode'
      : lang === 'tr'
        ? 'Koyu moda geç'
        : 'Switch to dark mode';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--bg-header)] backdrop-blur-xl border-b border-[var(--border-gold)] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 md:gap-6">
        {/* Zone 1: Single brand link with monogram emblem + wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group inline-flex items-center gap-2.5 sm:gap-3 font-display text-lg sm:text-2xl font-bold tracking-[0.07em] text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-sm"
        >
          <span className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--border-gold-strong)] bg-[#0B0D10] shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/assets/aistudio/LH_Monogram_1x_08583a53.png"
              alt="LH Monogram"
              className="w-full h-full object-cover object-[50%_45%] scale-[1.32]"
            />
          </span>
          <span>{UI_COPY.brand}</span>
        </a>

        {/* Zone 2: 6 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-sm ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E10600] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + TR | EN switcher + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === 'light'}
            title={themeLabel}
            className="inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] px-2.5 rounded-md bg-[var(--bg-control)] border border-[var(--border-gold)] hover:border-[var(--border-gold-strong)] text-[var(--text-primary)] backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C8A96A]" />
            ) : (
              <Moon className="w-4 h-4 text-[#8C6927]" />
            )}
            <span className="hidden lg:inline font-mono text-[11px] font-medium">
              {theme === 'dark'
                ? lang === 'tr'
                  ? 'Açık'
                  : 'Light'
                : lang === 'tr'
                  ? 'Koyu'
                  : 'Dark'}
            </span>
          </button>

          <div
            role="group"
            aria-label={lang === 'tr' ? 'Dil seçimi' : 'Language selector'}
            className="flex items-center bg-[var(--bg-control)] border border-[var(--border-gold)] rounded-md p-0.5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => onToggleLang('tr')}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-mono font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                lang === 'tr'
                  ? 'bg-[#E10600] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              aria-pressed={lang === 'tr'}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-mono font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] ${
                lang === 'en'
                  ? 'bg-[#E10600] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[var(--text-primary)] border border-[var(--border-gold)] rounded-md bg-[var(--bg-control)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Soft gold rail + crimson scroll progress line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[var(--border-gold-soft)] overflow-hidden"
      >
        <div
          className="h-full bg-[#E10600] scroll-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[var(--border-gold)] bg-[var(--bg-mobile-nav)] backdrop-blur-xl px-4 py-3 space-y-1 animate-panel-in"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full min-h-[44px] text-left px-3.5 py-2.5 text-sm font-medium rounded-md transition-colors flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#E10600]/12 text-[var(--text-primary)] border border-[#E10600]/40'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] border border-transparent'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="h-1.5 w-6 bg-[#C8A96A] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
