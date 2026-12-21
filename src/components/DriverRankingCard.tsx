import { useEffect, useState, type DragEvent } from 'react';
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { type Lang } from '../data/hamiltonData';
import { RevealItem } from './RevealItem';

interface DriverRankingCardProps {
  lang: Lang;
}

interface DriverEntry {
  id: string;
  name: string;
  titles: number;
  note: { tr: string; en: string };
  portrait: string;
}

const STORAGE_KEY = 'lh_fan_driver_ranking_v1';

const DEFAULT_DRIVERS: DriverEntry[] = [
  {
    id: 'schumacher',
    name: 'Michael Schumacher',
    titles: 7,
    note: {
      tr: '7 Şampiyonluk · 1994, 1995, 2000–2004',
      en: '7 Titles · 1994, 1995, 2000–2004',
    },
    portrait: '/src/assets/images/driver_schumacher_art_1797789329935.jpg',
  },
  {
    id: 'hamilton',
    name: 'Lewis Hamilton',
    titles: 7,
    note: {
      tr: '7 Şampiyonluk · 2008, 2014, 2015, 2017–2020',
      en: '7 Titles · 2008, 2014, 2015, 2017–2020',
    },
    portrait: '/src/assets/images/driver_hamilton_art_1797789329998.jpg',
  },
  {
    id: 'senna',
    name: 'Ayrton Senna',
    titles: 3,
    note: {
      tr: '3 Şampiyonluk · 1988, 1990, 1991',
      en: '3 Titles · 1988, 1990, 1991',
    },
    portrait: '/src/assets/images/driver_senna_art_1797789330550.jpg',
  },
  {
    id: 'fangio',
    name: 'Juan Manuel Fangio',
    titles: 5,
    note: {
      tr: '5 Şampiyonluk · 1951, 1954–1957',
      en: '5 Titles · 1951, 1954–1957',
    },
    portrait: '/src/assets/images/driver_fangio_art_1797789331181.jpg',
  },
  {
    id: 'prost',
    name: 'Alain Prost',
    titles: 4,
    note: {
      tr: '4 Şampiyonluk · 1985, 1986, 1989, 1993',
      en: '4 Titles · 1985, 1986, 1989, 1993',
    },
    portrait: '/src/assets/images/driver_prost_art_1797789329911.jpg',
  },
  {
    id: 'verstappen',
    name: 'Max Verstappen',
    titles: 4,
    note: {
      tr: '4 Şampiyonluk · 2021–2024',
      en: '4 Titles · 2021–2024',
    },
    portrait: '/src/assets/images/driver_verstappen_art_1797789345858.jpg',
  },
  {
    id: 'clark',
    name: 'Jim Clark',
    titles: 2,
    note: {
      tr: '2 Şampiyonluk · 1963, 1965',
      en: '2 Titles · 1963, 1965',
    },
    portrait: '/src/assets/images/driver_clark_art_1797789346858.jpg',
  },
  {
    id: 'alonso',
    name: 'Fernando Alonso',
    titles: 2,
    note: {
      tr: '2 Şampiyonluk · 2005, 2006',
      en: '2 Titles · 2005, 2006',
    },
    portrait: '/src/assets/images/driver_alonso_art_1797789347137.jpg',
  },
  {
    id: 'lauda',
    name: 'Niki Lauda',
    titles: 3,
    note: {
      tr: '3 Şampiyonluk · 1975, 1977, 1984',
      en: '3 Titles · 1975, 1977, 1984',
    },
    portrait: '/src/assets/images/driver_lauda_art_1797789349530.jpg',
  },
  {
    id: 'vettel',
    name: 'Sebastian Vettel',
    titles: 4,
    note: {
      tr: '4 Şampiyonluk · 2010–2013',
      en: '4 Titles · 2010–2013',
    },
    portrait: '/src/assets/images/driver_vettel_art_1797789348454.jpg',
  },
];

const DEFAULT_IDS = DEFAULT_DRIVERS.map((d) => d.id);
const DRIVER_MAP = new Map(DEFAULT_DRIVERS.map((d) => [d.id, d]));

function loadSavedOrder(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_IDS;
    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.length === DEFAULT_IDS.length &&
      parsed.every((id) => typeof id === 'string' && DRIVER_MAP.has(id)) &&
      new Set(parsed).size === DEFAULT_IDS.length
    ) {
      return parsed;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return DEFAULT_IDS;
}

export function DriverRankingCard({ lang }: DriverRankingCardProps) {
  const [order, setOrder] = useState<string[]>(() => loadSavedOrder());
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [resetFeedback, setResetFeedback] = useState(false);

  const isCustom = order.some((id, idx) => id !== DEFAULT_IDS[idx]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  }, [order]);

  useEffect(() => {
    if (!resetFeedback) return;
    const timer = window.setTimeout(() => setResetFeedback(false), 2200);
    return () => window.clearTimeout(timer);
  }, [resetFeedback]);

  const moveBy = (index: number, delta: number) => {
    const nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= order.length) return;
    setOrder((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, moved);
      return copy;
    });
  };

  const handleDragStart = (id: string, e: DragEvent<HTMLLIElement>) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (targetId: string, e: DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverId !== targetId) {
      setDragOverId(targetId);
    }
  };

  const handleDrop = (targetId: string, e: DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    const sourceId = draggedId || e.dataTransfer.getData('text/plain');
    setDragOverId(null);
    setDraggedId(null);
    if (!sourceId || sourceId === targetId) return;

    setOrder((prev) => {
      const fromIndex = prev.indexOf(sourceId);
      const toIndex = prev.indexOf(targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    });
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleReset = () => {
    setOrder(DEFAULT_IDS);
    setResetFeedback(true);
  };

  const orderedDrivers = order
    .map((id) => DRIVER_MAP.get(id))
    .filter((entry): entry is DriverEntry => Boolean(entry));

  const podium = orderedDrivers.slice(0, 3);

  return (
    <section
      id="driver-ranking"
      aria-labelledby="driver-ranking-heading"
      className="py-16 sm:py-20 lg:py-24 bg-transparent scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <RevealItem variant="up" threshold={0.08}>
          <div className="glass-panel rounded-2xl border-[var(--border-gold-strong)] overflow-hidden min-w-0">
            {/* Top accent hairline */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#C8A96A] via-[#E10600] to-transparent"
            />

            <div className="p-5 sm:p-8 lg:p-10 space-y-8 min-w-0">
              {/* Header & Disclaimer */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 min-w-0">
                <div className="max-w-2xl min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent-gold-text)]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                    <span>
                      {lang === 'tr'
                        ? 'İnteraktif Köşe · Kişisel Sıralama'
                        : 'Interactive Corner · Personal Ranking'}
                    </span>
                  </div>

                  <h2
                    id="driver-ranking-heading"
                    className="font-display font-bold text-[var(--text-primary)] text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.01em] break-words"
                  >
                    {lang === 'tr'
                      ? 'Bonus: 10 Pilotu Kendi Sıralamana Göre Diz'
                      : 'Bonus: Rank the 10 Drivers Your Way'}
                  </h2>

                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--text-prose)] border-l-2 border-[#C8A96A] pl-3.5 py-0.5">
                    {lang === 'tr'
                      ? 'Bu liste nesnel bir istatistik veya resmi sıralama değildir; tamamen ziyaretçinin kişisel beğeni sıralamasıdır. Sürükle-bırak ya da yukarı/aşağı oklarıyla kendi podyumunuzu oluşturabilirsiniz.'
                      : 'This is not an objective statistic or official ranking—it is purely a visitor’s personal preference list. Drag and drop or use the up/down buttons to build your own podium.'}
                  </p>
                </div>

                {/* Reset button + status */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-[var(--accent-gold-text)]">
                    {resetFeedback
                      ? lang === 'tr'
                        ? 'Varsayılana sıfırlandı'
                        : 'Reset to default'
                      : isCustom
                        ? lang === 'tr'
                          ? 'Sıralamanız kaydedildi'
                          : 'Saved locally'
                        : lang === 'tr'
                          ? 'Başlangıç listesi'
                          : 'Default list'}
                  </span>

                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={!isCustom && !resetFeedback}
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-gold-strong)] bg-[var(--bg-subtle-hover)] hover:border-[#E10600]/70 hover:text-[#E10600] disabled:opacity-45 disabled:pointer-events-none text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {lang === 'tr'
                        ? 'Varsayılana Sıfırla'
                        : 'Reset to Default'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Live Personal Top-3 Podium Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
                {podium.map((driver, idx) => {
                  const rankColors = [
                    {
                      ring: 'border-[#C8A96A]',
                      label: 'text-[#C8A96A]',
                      tag: lang === 'tr' ? '1. Sıra · Zirve' : 'P1 · Top Pick',
                    },
                    {
                      ring: 'border-[var(--border-gold-strong)]',
                      label: 'text-[var(--text-secondary)]',
                      tag: lang === 'tr' ? '2. Sıra' : 'P2',
                    },
                    {
                      ring: 'border-[#E10600]/50',
                      label: 'text-[#E10600]',
                      tag: lang === 'tr' ? '3. Sıra' : 'P3',
                    },
                  ][idx];

                  return (
                    <div
                      key={driver.id}
                      className={`rounded-xl p-3.5 sm:p-4 border ${rankColors.ring} bg-[var(--bg-surface-soft)] flex items-center gap-3.5 min-w-0 transition-all duration-300`}
                    >
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[var(--border-gold)] bg-[#0B0D10] shrink-0">
                        <img
                          src={driver.portrait}
                          alt={driver.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold mb-0.5">
                          {idx === 0 && (
                            <Trophy className="w-3 h-3 text-[#C8A96A] shrink-0" />
                          )}
                          <span className={rankColors.label}>{rankColors.tag}</span>
                        </div>
                        <p className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-tight truncate">
                          {driver.name}
                        </p>
                        <p className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                          {driver.titles}{' '}
                          {lang === 'tr' ? 'Dünya Şampiyonluğu' : 'World Titles'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Draggable + Button-Reorderable List of 10 Legends */}
              <ol
                aria-label={
                  lang === 'tr'
                    ? 'Sıralanabilir 10 pilot listesi'
                    : 'Reorderable list of 10 drivers'
                }
                className="space-y-2.5 min-w-0"
              >
                {orderedDrivers.map((driver, index) => {
                  const isFirst = index === 0;
                  const isLast = index === orderedDrivers.length - 1;
                  const isDragging = draggedId === driver.id;
                  const isDropTarget =
                    dragOverId === driver.id && draggedId !== driver.id;

                  return (
                    <li
                      key={driver.id}
                      draggable
                      onDragStart={(e) => handleDragStart(driver.id, e)}
                      onDragOver={(e) => handleDragOver(driver.id, e)}
                      onDragLeave={() => {
                        if (dragOverId === driver.id) setDragOverId(null);
                      }}
                      onDrop={(e) => handleDrop(driver.id, e)}
                      onDragEnd={handleDragEnd}
                      className={`group rounded-xl border px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-4 transition-all duration-200 select-none min-w-0 ${
                        isDragging
                          ? 'opacity-45 scale-[0.985] border-[#E10600]/60 bg-[var(--bg-subtle-active)]'
                          : isDropTarget
                            ? 'border-[#E10600] bg-[#E10600]/10 -translate-y-0.5'
                            : 'border-[var(--border-gold-soft)] bg-[var(--bg-surface-soft)] hover:border-[var(--border-gold-strong)] hover:bg-[var(--bg-subtle-hover)]'
                      }`}
                    >
                      {/* Drag Handle */}
                      <span
                        title={
                          lang === 'tr' ? 'Sürükleyerek taşı' : 'Drag to reorder'
                        }
                        className="hidden sm:inline-flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--accent-gold-text)] cursor-grab active:cursor-grabbing shrink-0"
                        aria-hidden="true"
                      >
                        <GripVertical className="w-4 h-4" />
                      </span>

                      {/* Rank Number */}
                      <span
                        className={`w-7 sm:w-8 text-center font-display text-2xl sm:text-3xl font-bold leading-none tabular-nums shrink-0 ${
                          index === 0
                            ? 'text-[#C8A96A]'
                            : index < 3
                              ? 'text-[#E10600]'
                              : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {/* Illustrated Copyright-Free Driver Portrait */}
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden border border-[var(--border-gold)] bg-[#0B0D10] shrink-0">
                        <img
                          src={driver.portrait}
                          alt={driver.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          draggable={false}
                        />
                      </div>

                      {/* Driver Name & Short Verified Championship Note */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                          <span className="font-display text-lg sm:text-2xl font-bold text-[var(--text-primary)] leading-tight truncate">
                            {driver.name}
                          </span>
                          <span className="font-mono text-xs text-[var(--accent-gold-text)] tabular-nums shrink-0">
                            ({driver.titles})
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] truncate">
                          {driver.note[lang]}
                        </p>
                      </div>

                      {/* Accessible Up / Down Reorder Buttons */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveBy(index, -1)}
                          disabled={isFirst}
                          aria-label={
                            lang === 'tr'
                              ? `${driver.name} sırasını yukarı taşı`
                              : `Move ${driver.name} up`
                          }
                          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-[var(--border-gold)] bg-[var(--bg-control)] text-[var(--text-primary)] hover:border-[#E10600] hover:text-[#E10600] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBy(index, 1)}
                          disabled={isLast}
                          aria-label={
                            lang === 'tr'
                              ? `${driver.name} sırasını aşağı taşı`
                              : `Move ${driver.name} down`
                          }
                          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-[var(--border-gold)] bg-[var(--bg-control)] text-[var(--text-primary)] hover:border-[#E10600] hover:text-[#E10600] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                {lang === 'tr'
                  ? 'Görseller telifsiz özgün illüstrasyonlardır · Sıralamanız yalnızca bu tarayıcıda (localStorage) saklanır.'
                  : 'Portraits are original copyright-free illustrations · Your order is saved only in this browser (localStorage).'}
              </p>
            </div>
          </div>
        </RevealItem>
      </div>
    </section>
  );
}
