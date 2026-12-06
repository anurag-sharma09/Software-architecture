import type { ReadingMode } from '../data/syllabusData';

interface TopToolbarProps {
  readingMode: ReadingMode;
  onChangeMode: (mode: ReadingMode) => void;
}

export function TopToolbar({ readingMode, onChangeMode }: TopToolbarProps) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-gutter-lg lg:px-page-margin py-gutter-md">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span
            role="status"
            className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-md">UNIT 1</span>
          </span>
          <span
            role="status"
            className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-md">Pen-Paper Exam Guide</span>
          </span>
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
