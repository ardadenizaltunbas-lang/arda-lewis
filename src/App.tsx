import { useEffect, useMemo, useState } from 'react';
import { UI_COPY, type Lang } from './data/hamiltonData';
import { useActiveSection, useCardSpotlight } from './hooks/useScrollEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { AboutSection } from './components/AboutSection';
import { WorksSection } from './components/WorksSection';
import { PromoVideoCard } from './components/PromoVideoCard';
import { RaceSuitShowcase } from './components/RaceSuitShowcase';
import { TimelineSkillsSection } from './components/TimelineSkillsSection';
import { IstanbulParkCard } from './components/IstanbulParkCard';
import { InspirationSection } from './components/InspirationSection';
import { DriverRankingCard } from './components/DriverRankingCard';
import { ReferencesSection } from './components/ReferencesSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ScrollChapterRail } from './components/ScrollChapterRail';
import { SectionDivider } from './components/SectionDivider';

export type ThemeMode = 'dark' | 'light';

const LANG_STORAGE_KEY = 'lh_monograph_lang';
const THEME_STORAGE_KEY = 'lh_monograph_theme';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    return 'tr';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    return 'dark';
  });

  const sectionIds = useMemo(
    () => [
      'home',
      'about',
      'works',
      'timeline',
      'istanbul-park',
      'inspiration',
      'references',
    ],
    []
  );
  const activeSection = useActiveSection(sectionIds);
  useCardSpotlight();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Lewis Hamilton — Hayran Sayfası ve Doğrulanmış Arşiv'
        : 'Lewis Hamilton — Verified Fan Hub & Archive';

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-transparent text-[var(--text-primary)] flex flex-col">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <HeroSection lang={lang} />
        <MarqueeRibbon items={UI_COPY.marqueeOne[lang]} accent />
        <AboutSection lang={lang} />
        <MarqueeRibbon items={UI_COPY.marqueeTwo[lang]} />
        <WorksSection lang={lang} />
        <SectionDivider code="S1" label={lang === 'tr' ? 'Görsel Şölen' : 'Feature Film'} />
        <PromoVideoCard lang={lang} />
        <RaceSuitShowcase lang={lang} />
        <SectionDivider code="S2" label={lang === 'tr' ? 'Kariyer Kronolojisi' : 'Career Timeline'} />
        <TimelineSkillsSection lang={lang} />
        <IstanbulParkCard lang={lang} />
        <SectionDivider code="S3" label={lang === 'tr' ? 'İlham & Sözler' : 'Inspiration & Quotes'} />
        <InspirationSection lang={lang} />
        <SectionDivider code="BONUS" label={lang === 'tr' ? 'Kişisel Podyum' : 'Personal Podium'} />
        <DriverRankingCard lang={lang} />
        <SectionDivider code="FIN" label={lang === 'tr' ? 'Doğrulanmış Kaynakça' : 'Verified Archive'} />
        <ReferencesSection lang={lang} />
      </main>

      <ScrollChapterRail activeSection={activeSection} lang={lang} />
      <ScrollToTopButton lang={lang} />
    </div>
  );
}
