import type { SyllabusUnitPreview } from '../data/syllabusData';

interface UnitPreviewBannerProps {
  unit: SyllabusUnitPreview | null;
  onDismiss: () => void;
}

export function UnitPreviewBanner({ unit, onDismiss }: UnitPreviewBannerProps) {
  if (!unit) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin pt-gutter-lg">
      <div
        role="region"
        aria-label={`${unit.fullTitle} syllabus preview`}
        className="bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-secondary uppercase">
              {unit.code} Syllabus Overview · {unit.topicCount} Topics
            </span>
            <p className="font-headline text-headline-sm text-light-on-secondary-container">
              {unit.fullTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary font-label text-label-md shrink-0 transition-colors duration-state-change cursor-pointer"
          >
            Dismiss
          </button>
        </div>
        <p className="text-body-sm text-light-on-secondary-container/90">
          {unit.topics.join(' · ')}
        </p>
      </div>
    </div>
  );
}
