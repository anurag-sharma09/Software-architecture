import {
  SUBJECT_LIST,
  type ActiveView,
  type ReadingMode,
  type SubjectConfig,
  type SubjectId,
} from '../data/syllabusData';

interface TopToolbarProps {
  activeSubject: SubjectConfig;
  activeView: ActiveView;
  readingMode: ReadingMode;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectView: (view: ActiveView) => void;
  onChangeMode: (mode: ReadingMode) => void;
}

export function TopToolbar({
  activeSubject,
  activeView,
  readingMode,
  onSelectSubject,
  onSelectView,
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

          {/* Unit + PYQ Pills */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded bg-light-surface-container border border-light-outline-variant"
            role="tablist"
            aria-label="Select unit or PYQ"
          >
            {activeSubject.units.map((unit) => {
              const isActive = unit.code === activeView;
              return (
                <button
                  key={unit.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={unit.fullTitle}
                  onClick={() => onSelectView(unit.code)}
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
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'PYQ'}
              title="Solved Previous Year Questions"
              onClick={() => onSelectView('PYQ')}
              className={
                activeView === 'PYQ'
                  ? 'px-2 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                  : 'px-2 py-1 rounded-sm text-light-primary hover:bg-light-surface-container-lowest font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
              }
            >
              PYQ
            </button>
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
