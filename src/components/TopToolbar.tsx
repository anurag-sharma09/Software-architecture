import {
  SUBJECT_LIST,
  type ReadingMode,
  type SubjectConfig,
  type SubjectId,
  type UnitCode,
} from '../data/syllabusData';

interface TopToolbarProps {
  activeSubject: SubjectConfig;
  activeUnitCode: UnitCode;
  readingMode: ReadingMode;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectUnit: (unitCode: UnitCode) => void;
  onChangeMode: (mode: ReadingMode) => void;
}

export function TopToolbar({
  activeSubject,
  activeUnitCode,
  readingMode,
  onSelectSubject,
  onSelectUnit,
  onChangeMode,
}: TopToolbarProps) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-gutter-lg lg:px-page-margin py-gutter-md">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {/* Subject Pills */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded bg-light-surface-container border border-light-outline-variant"
            role="tablist"
            aria-label="Select subject"
          >
            {SUBJECT_LIST.map((subject) => {
              const isActive = subject.id === activeSubject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectSubject(subject.id)}
                  className={
                    isActive
                      ? 'px-gutter-sm py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                      : 'px-gutter-sm py-1 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  {subject.code}
                </button>
              );
            })}
          </div>

          {/* Unit Pills (U1-U5) */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded bg-light-surface-container border border-light-outline-variant"
            role="tablist"
            aria-label="Select unit"
          >
            {activeSubject.units.map((unit) => {
              const isActive = unit.code === activeUnitCode;
              return (
                <button
                  key={unit.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={unit.fullTitle}
                  onClick={() => onSelectUnit(unit.code)}
                  className={
                    isActive
                      ? 'px-2 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                      : 'px-2 py-1 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  {unit.code}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded bg-light-surface-container border border-light-outline-variant"
          role="group"
          aria-label="Reading mode"
        >
          <button
            type="button"
            onClick={() => onChangeMode('full')}
            aria-pressed={readingMode === 'full'}
            className={
              readingMode === 'full'
                ? 'px-gutter-md py-gutter-xs rounded-sm bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                : 'px-gutter-md py-gutter-xs rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
            }
          >
            Full Theory
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('quick')}
            aria-pressed={readingMode === 'quick'}
            className={
              readingMode === 'quick'
                ? 'px-gutter-md py-gutter-xs rounded-sm bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                : 'px-gutter-md py-gutter-xs rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
            }
          >
            Quick Revision
          </button>
        </div>
      </div>
    </header>
  );
}
