import { useState } from 'react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { SUBJECTS } from '../data/syllabusData';
import type { BookmarkItem } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface BookmarksPageProps {
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  onNavigate: (route: AppRoute) => void;
}

export function BookmarksPage({
  bookmarks,
  onToggleBookmark,
  onNavigate,
}: BookmarksPageProps) {
  const [filter, setFilter] = useState<'all' | 'topic' | 'pyq'>('all');

  const visible = bookmarks.filter((b) => (filter === 'all' ? true : b.kind === filter));

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
            Personal Library
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface mt-1">
            Bookmarked Topics &amp; PYQs
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant mt-1">
            Saved items are stored persistently in your browser so you can jump back to high-priority concepts anytime.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['all', 'topic', 'pyq'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border capitalize cursor-pointer ${
                filter === k
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {k === 'all' ? `All (${bookmarks.length})` : k === 'topic' ? 'Topics' : 'PYQs'}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-12 text-center flex flex-col items-center gap-3">
          <Bookmark className="w-8 h-8 text-light-primary opacity-70" />
          <h2 className="font-headline text-lg font-bold text-light-on-surface">
            No bookmarks saved yet
          </h2>
          <p className="text-sm text-light-on-surface-variant max-w-md">
            Click the <strong>Save</strong> / <strong>Bookmark</strong> button on any unit topic or solved PYQ question to pin it here for quick revision.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'subjects' })}
            className="mt-2 px-4 py-2 rounded-xl bg-light-primary text-light-on-primary text-sm font-semibold cursor-pointer"
          >
            Browse Subjects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((bm) => (
            <article
              key={bm.id}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-light-primary/12 text-light-primary font-mono text-[11px] font-bold">
                    {SUBJECTS[bm.subjectId].code} · {bm.kind === 'pyq' ? 'PYQ' : bm.unitCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(bm)}
                    aria-label="Remove bookmark"
                    className="p-1.5 rounded-lg text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="font-headline text-base font-bold text-light-on-surface">
                  {bm.title}
                </h2>
                <p className="text-xs text-light-on-surface-variant">{bm.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    bm.kind === 'pyq'
                      ? {
                          page: 'pyq',
                          subjectId: bm.subjectId,
                          category: bm.pyqCategory ?? 'All',
                          anchor: bm.anchor,
                        }
                      : {
                          page: 'unit',
                          subjectId: bm.subjectId,
                          unitCode: bm.unitCode ?? 'U1',
                          anchor: bm.anchor,
                        },
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
              >
                <span>Open Saved {bm.kind === 'pyq' ? 'Question' : 'Topic'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
