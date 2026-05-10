'use client';

const TABS = [
  { key: 'all', label: 'Wszystkie' },
  { key: 'koloryzacja', label: 'Koloryzacja' },
  { key: 'balayage', label: 'Balayage' },
  { key: 'strzyżenie', label: 'Strzyżenia' },
  { key: 'ślubne', label: 'Ślubne' },
  { key: 'pielęgnacja', label: 'Pielęgnacja' },
] as const;

interface FilterTabsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  return (
    <div className="overflow-x-auto whitespace-nowrap pb-2 scrollbar-none" role="tablist" aria-label="Filtruj portfolio">
      <div className="inline-flex gap-2 px-4 sm:flex sm:flex-wrap sm:justify-center sm:px-0">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeFilter === tab.key}
            onClick={() => onFilterChange(tab.key)}
            className={`min-h-[48px] rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
              activeFilter === tab.key
                ? 'bg-accent text-white'
                : 'bg-primary/5 text-text-light hover:bg-primary/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
