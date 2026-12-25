import { useEffect, useMemo, useRef } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { useLocation, useSearch } from 'wouter';
import { eraLabels, tanks } from '@/data/tanks';
import { CatalogueEntry } from '@/components/catalogue-entry';
import { Reveal } from '@/components/reveal';
import { rememberCatalogueSearch } from '@/lib/navigation';
import { countries, eras, filterTanks, parseFilters, serializeFilters, type Filters } from '@/lib/search';

/** Ритм развески: пара, крупный лист, пара; одиночный последний лист тоже крупный. */
const rhythm = ['wide', 'narrow low', 'feature', 'narrow', 'wide low', 'narrow', 'wide low', 'feature flip', 'wide', 'narrow low'];
function layoutFor(i: number, total: number) {
  const alone = i === total - 1 && (i % 5 === 0 || i % 5 === 3);
  return alone ? 'feature' : rhythm[i % rhythm.length];
}

interface FilterGroupProps<T extends string> {
  legend: string;
  name: string;
  value: T | null;
  options: { value: T; label: string }[];
  count: (value: T | null) => number;
  onChange: (value: T | null) => void;
}

function FilterGroup<T extends string>({ legend, name, value, options, count, onChange }: FilterGroupProps<T>) {
  const all: { value: T | null; label: string }[] = [{ value: null, label: 'Все' }, ...options];
  return (
    <fieldset className="filter">
      <legend>{legend}</legend>
      <div>
        {all.map((option) => (
          <button
            key={option.value ?? 'all'}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            data-testid={`button-filter-${name}-${option.value ?? 'all'}`}
          >
            <span className="filter-label">{option.label}</span>
            <span className="filter-count"><span className="sr-only">, записей: </span>{count(option.value)}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Catalogue() {
  const search = useSearch();
  const [, navigate] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const filters = useMemo(() => parseFilters(search), [search]);
  const results = useMemo(() => filterTanks(filters), [filters]);
  const active = Boolean(filters.q || filters.era || filters.country);

  useEffect(() => rememberCatalogueSearch(serializeFilters(filters)), [filters]);

  const update = (patch: Partial<Filters>) => {
    const next = serializeFilters({ ...filters, ...patch });
    navigate(next ? `/?${next}` : '/', { replace: true });
  };
  const reset = () => {
    update({ q: '', era: null, country: null });
    inputRef.current?.focus();
  };

  return (
    <section id="catalogue" tabIndex={-1} aria-labelledby="catalogue-title" className="wrap catalogue">
      <Reveal className="catalogue-head">
        <h2 id="catalogue-title">Каталог</h2>
      </Reveal>

      <search className="finder">
        <div className="finder-search">
          <label htmlFor="catalogue-search">Поиск по названию</label>
          <input
            ref={inputRef}
            id="catalogue-search"
            type="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Т-34 или Abrams"
            value={filters.q}
            onChange={(event) => update({ q: event.target.value })}
            data-testid="input-search"
          />
        </div>
        <FilterGroup
          legend="Эпоха"
          name="era"
          value={filters.era}
          options={eras.map((era) => ({ value: era, label: eraLabels[era] }))}
          count={(era) => filterTanks({ ...filters, era }).length}
          onChange={(era) => update({ era })}
        />
        <FilterGroup
          legend="Страна"
          name="country"
          value={filters.country}
          options={countries.map((country) => ({ value: country, label: country }))}
          count={(country) => filterTanks({ ...filters, country }).length}
          onChange={(country) => update({ country })}
        />
        <div className="finder-status">
          <p role="status" aria-live="polite" data-testid="status-results">
            {results.length ? `Показано записей: ${results.length} из ${tanks.length}` : 'Записей не найдено'}
          </p>
          {active && results.length > 0 && (
            <button type="button" className="text-button" onClick={reset} data-testid="button-reset">Сбросить поиск и фильтры</button>
          )}
        </div>
      </search>

      {results.length ? (
        <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
          <ul className="hanging">
            {results.map((tank, i) => (
              <motion.li key={tank.id} layout="position" className={layoutFor(i, results.length)}>
                <Reveal className="h-full"><CatalogueEntry tank={tank} /></Reveal>
              </motion.li>
            ))}
          </ul>
        </MotionConfig>
      ) : (
        <div className="empty" data-testid="status-empty">
          <div className="empty-frame" aria-hidden="true" />
          <div>
            <h3>Ничего не найдено</h3>
            <button type="button" className="solid-button" onClick={reset} data-testid="button-reset-empty">Показать все записи</button>
          </div>
        </div>
      )}
    </section>
  );
}
