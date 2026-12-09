import { createContext, useContext, useState, type ReactNode } from 'react';
import { Bookmark, Check, Copy } from 'lucide-react';

import type { ReadingMode, SubjectId, UnitCode } from '../data/syllabusData';

export interface TopicActionsContextValue {
  isBookmarked?: (topicId: string) => boolean;
  onToggleBookmark?: (topicId: string, title: string) => void;
  onCopyTopic?: (topicId: string, title: string) => void;
  onJumpToTopic?: (unitCode: UnitCode, topicId: string) => void;
}

export const TopicActionsContext = createContext<TopicActionsContextValue>({});

export interface DiagramNote {
  label: string;
  note: string;
}

export function DiagramInspectorStrip({
  selected,
  onClear,
}: {
  selected: DiagramNote | null;
  onClear: () => void;
}) {
  if (!selected) {
    return null;
  }

  return (
    <div className="flex items-start justify-between gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-md py-gutter-sm text-body-sm">
      <div className="flex flex-col gap-0.5">
        <span className="font-label text-label-md text-light-primary">{selected.label}</span>
        <span className="text-light-on-surface-variant">{selected.note}</span>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary shrink-0 cursor-pointer"
        aria-label="Clear diagram note"
      >
        Close
      </button>
    </div>
  );
}

export function DiagramFigure({
  title,
  badge = 'Redraw in Exam',
  selected,
  onClear,
  children,
}: {
  title: string;
  badge?: string;
  selected: DiagramNote | null;
  onClear: () => void;
  children: ReactNode;
}) {
  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <figcaption className="font-headline text-headline-sm text-light-on-surface">
          {title}
        </figcaption>
        <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
          {badge}
        </span>
      </div>
      {children}
      <DiagramInspectorStrip selected={selected} onClear={onClear} />
    </figure>
  );
}

export function TopicHeader({
  topicId,
  kicker,
  title,
  isRevised,
  onToggleRevise,
}: {
  topicId: string;
  kicker: string;
  title: string;
  isRevised: boolean;
  onToggleRevise: (topicId: string) => void;
}) {
  const ctx = useContext(TopicActionsContext);
  const [copied, setCopied] = useState(false);

  const bookmarked = ctx.isBookmarked ? ctx.isBookmarked(topicId) : false;

  const handleCopy = () => {
    if (ctx.onCopyTopic) {
      ctx.onCopyTopic(topicId, title);
    } else {
      const el = document.querySelector<HTMLElement>(`[data-topic-section="${topicId}"]`);
      if (el && navigator.clipboard) {
        navigator.clipboard.writeText(el.innerText).catch(() => {});
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex flex-wrap items-start justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
        <span className="font-label text-label-md text-light-secondary">{kicker}</span>
        <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
          {title}
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
        {ctx.onToggleBookmark && (
          <button
            type="button"
            onClick={() => ctx.onToggleBookmark?.(topicId, title)}
            aria-pressed={bookmarked}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark topic'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              bookmarked
                ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary/40'
                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleCopy}
          title="Copy topic notes"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface text-xs font-semibold transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleRevise(topicId)}
          aria-pressed={isRevised}
          className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-lg border font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
            isRevised
              ? 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant hover:border-light-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {isRevised ? 'check_circle' : 'radio_button_unchecked'}
          </span>
          <span>{isRevised ? 'Completed' : 'Mark Completed'}</span>
        </button>
      </div>
    </div>
  );
}

export function IntuitionCallout({ text }: { text: string }) {
  return (
    <div className="bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
      <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5" aria-hidden="true">
        lightbulb
      </span>
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-lg">Key Concept &amp; Exam Intuition</span>
        <p className="text-body-md text-pretty">{text}</p>
      </div>
    </div>
  );
}

export function ExamBlueprintAccordion({
  title,
  intro,
  steps,
}: {
  title: string;
  intro: string;
  steps: Array<{ heading: string; detail: string }>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-left hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
      >
        <span className="font-headline text-headline-sm text-light-primary">{title}</span>
        <span
          className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-state-change ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>
      {open && (
        <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm">
          <p className="text-body-md text-light-on-surface">{intro}</p>
          <ol className="list-decimal pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
            {steps.map((step) => (
              <li key={step.heading}>
                <strong>{step.heading}:</strong> {step.detail}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
