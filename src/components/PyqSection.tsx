import { useMemo, useState } from 'react';
import type { PyqBank, ReadingMode } from '../data/syllabusData';
import { IntuitionCallout } from './StudyPrimitives';

interface PyqSectionProps {
  bank: PyqBank;
  readingMode: ReadingMode;
  practicedIds: Set<string>;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onTogglePracticed: (questionId: string) => void;
}

export function PyqSection({
  bank,
  readingMode,
  practicedIds,
  selectedCategory,
  onSelectCategory,
  onTogglePracticed,
}: PyqSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const isFull = readingMode === 'full';

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of bank.items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [bank.items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bank.items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        item.label,
        item.question,
        item.intro ?? '',
        item.code ?? '',
        item.diagramHint ?? '',
        item.conclusion ?? '',
        ...(item.points ?? []).map((p) => `${p.lead} ${p.text}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [bank.items, searchQuery, selectedCategory]);

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Hero Intro */}
      <section className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
            SOLVED PYQ BANK
          </span>
          <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant font-label text-label-md tabular-nums">
            {bank.items.length} Questions · {practicedIds.size} Practiced
          </span>
        </div>
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          {bank.title}
        </h1>
        <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          {bank.subtitle}
        </p>
        <IntuitionCallout text={bank.examTip} />
      </section>

      {/* Filter & Search Bar */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter PYQs by unit or paper">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`px-gutter-md py-1.5 rounded-full border font-label text-label-md transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
            }`}
          >
            All ({bank.items.length})
          </button>
          {bank.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-gutter-md py-1.5 rounded-full border font-label text-label-md transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {cat} ({categoryCounts[cat] ?? 0})
            </button>
          ))}
        </div>

        <div className="relative flex items-center">
          <span
            className="material-symbols-outlined text-light-on-surface-variant text-[20px] absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PYQ questions, formulas, commands, or keywords..."
            aria-label="Search solved PYQ questions"
            className="w-full pl-10 pr-20 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Questions List */}
      <section className="flex flex-col gap-gutter-lg">
        {filteredItems.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col gap-gutter-sm items-center">
            <p className="font-headline text-headline-sm text-light-on-surface">
              No matching questions found
            </p>
            <p className="text-body-md text-light-on-surface-variant">
              Try clearing your search keyword or switching to &ldquo;All&rdquo;.
            </p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isPracticed = practicedIds.has(item.id);
            return (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-24 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
                    <span className="font-label text-label-md text-light-secondary">
                      {item.label}
                    </span>
                    <h2 className="font-headline text-headline-sm text-light-primary text-pretty">
                      {item.question}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTogglePracticed(item.id)}
                    aria-pressed={isPracticed}
                    className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                      isPracticed
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant hover:border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {isPracticed ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <span>{isPracticed ? 'Practiced' : 'Mark Practiced'}</span>
                  </button>
                </div>

                {item.intro && (
                  <p className="text-body-md text-light-on-surface text-pretty">{item.intro}</p>
                )}

                {item.points && item.points.length > 0 && (
                  <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
                    {item.points.map((pt, idx) => (
                      <li key={`${item.id}-pt-${idx}`}>
                        <strong>{pt.lead}:</strong> {pt.text}
                      </li>
                    ))}
                  </ul>
                )}

                {item.code && (
                  <pre className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md overflow-x-auto font-mono text-body-sm text-light-on-surface leading-relaxed">
                    <code>{item.code}</code>
                  </pre>
                )}

                {item.diagramHint && isFull && (
                  <div className="bg-light-secondary-container/70 text-light-on-secondary-container border border-light-outline-variant rounded px-gutter-md py-gutter-sm flex items-start gap-gutter-sm text-body-sm">
                    <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5" aria-hidden="true">
                      schema
                    </span>
                    <span>
                      <strong>Exam Sketch / Flow:</strong> {item.diagramHint}
                    </span>
                  </div>
                )}

                {item.conclusion && isFull && (
                  <p className="text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-sm">
                    <strong>Conclusion / Note:</strong> {item.conclusion}
                  </p>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
