import { useState } from 'react';
import {
  SUBJECT_LIST,
  type ActiveView,
  type PyqBank,
  type SubjectConfig,
  type SubjectId,
} from '../data/syllabusData';

interface SidebarProps {
  activeSubject: SubjectConfig;
  activeView: ActiveView;
  activePyqBank: PyqBank;
  selectedPyqCategory: string;
  revisedByKey: Record<string, Set<string>>;
  activeTopicId: string;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectView: (view: ActiveView) => void;
  onSelectPyqCategory: (category: string) => void;
  onResetProgress: () => void;
}

export function getProgressKey(subjectId: SubjectId, view: ActiveView): string {
  return `${subjectId}:${view}`;
}

export function Sidebar({
  activeSubject,
  activeView,
  activePyqBank,
  selectedPyqCategory,
  revisedByKey,
  activeTopicId,
  onSelectSubject,
  onSelectView,
  onSelectPyqCategory,
  onResetProgress,
}: SidebarProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeUnitExpanded, setActiveUnitExpanded] = useState(true);

  const isPyqView = activeView === 'PYQ';
  const activeUnit = isPyqView
    ? null
    : (activeSubject.units.find((u) => u.code === activeView) ?? activeSubject.units[0]);

  const currentRevisedSet =
    revisedByKey[getProgressKey(activeSubject.id, activeView)] ?? new Set<string>();
  const revisedCount = currentRevisedSet.size;
  const totalCount = isPyqView ? activePyqBank.items.length : (activeUnit?.topics.length ?? 0);
  const progressPercent = totalCount > 0 ? Math.round((revisedCount / totalCount) * 100) : 0;

  const pyqRevisedCount =
    revisedByKey[getProgressKey(activeSubject.id, 'PYQ')]?.size ?? 0;

  return (
    <aside
      id="syllabus-sidebar"
      className="bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto"
    >
      {/* Brand / Course Header */}
      <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-light-primary text-[22px]"
              aria-hidden="true"
            >
              {activeSubject.icon}
            </span>
            <span className="font-headline text-headline-sm text-light-primary whitespace-nowrap">
              {activeSubject.brandTitle}
            </span>
          </div>
          <p className="text-body-sm text-light-on-surface-variant">
            RGPV Bhopal · VII-Sem CSE
          </p>
        </div>
        <button
          id="mobile-nav-toggle"
          type="button"
          aria-label="Toggle syllabus navigation"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {mobileNavOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Subject Switcher */}
      <div className="flex flex-col gap-gutter-xs" role="navigation" aria-label="Subjects">
        <span className="font-label text-label-md text-light-on-surface-variant px-gutter-xs">
          SUBJECTS (VII-SEM)
        </span>
        <div className="flex flex-col gap-1.5">
          {SUBJECT_LIST.map((subject) => {
            const isActive = subject.id === activeSubject.id;
            const subjectTotal = subject.units.reduce((sum, u) => sum + u.topics.length, 0);
            const subjectRevised = subject.units.reduce(
              (sum, u) => sum + (revisedByKey[getProgressKey(subject.id, u.code)]?.size ?? 0),
              0,
            );
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => {
                  onSelectSubject(subject.id);
                  setActiveUnitExpanded(true);
                  setMobileNavOpen(false);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-2 rounded-md border text-left transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container'
                }`}
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 ${
                      isActive ? 'text-light-on-primary' : 'text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {subject.icon}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span
                      className={`font-label text-label-md leading-tight ${
                        isActive ? 'text-light-on-primary' : 'text-light-primary'
                      }`}
                    >
                      {subject.code}
                    </span>
                    <span
                      className={`text-body-sm truncate ${
                        isActive ? 'text-light-on-primary/90' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {subject.shortName}
                    </span>
                  </div>
                </div>
                <span
                  className={`font-label text-label-sm tabular-nums shrink-0 px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-light-on-primary/15 text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {subjectRevised}/{subjectTotal}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Revision Progress */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            {activeSubject.code} · {activeView}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary tabular-nums">
              {revisedCount} / {totalCount} {isPyqView ? 'done' : 'revised'}
            </span>
            {revisedCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
        <div
          className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${activeSubject.code} ${activeView} progress`}
        >
          <div
            className="h-full bg-light-primary transition-all duration-surface-enter"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Unit & PYQ Navigation */}
      <nav
        id="sidebar-nav"
        aria-label="Course Units and PYQs"
        className={`${mobileNavOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-md`}
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant px-gutter-sm">
            SYLLABUS UNITS (1–5)
          </span>

          {activeSubject.units.map((unit) => {
            const isActiveUnit = unit.code === activeView;
            const unitRevised =
              revisedByKey[getProgressKey(activeSubject.id, unit.code)] ?? new Set<string>();

            if (isActiveUnit) {
              return (
                <div
                  key={unit.code}
                  className="bg-light-surface-container-lowest border border-light-primary rounded-md p-gutter-sm flex flex-col gap-gutter-sm"
                >
                  <button
                    type="button"
                    onClick={() => setActiveUnitExpanded((prev) => !prev)}
                    aria-expanded={activeUnitExpanded}
                    className="flex items-center justify-between gap-gutter-sm px-gutter-xs py-gutter-xs w-full text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md shrink-0">
                        {unit.code}
                      </span>
                      <span className="font-label text-label-lg text-light-primary truncate">
                        {unit.shortTitle}
                      </span>
                    </div>
                    <span
                      className={`material-symbols-outlined text-light-primary text-[18px] transition-transform duration-state-change shrink-0 ${
                        activeUnitExpanded ? '' : '-rotate-90'
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>

                  {activeUnitExpanded && (
                    <ul className="flex flex-col gap-gutter-xs pl-gutter-sm border-l border-light-outline-variant ml-gutter-sm">
                      {unit.topics.map((topic) => {
                        const isRevised = unitRevised.has(topic.id);
                        const isActiveTopic = activeTopicId === topic.id;
                        return (
                          <li key={topic.id}>
                            <a
                              href={`#${topic.anchor}`}
                              onClick={() => setMobileNavOpen(false)}
                              className={`flex items-center justify-between gap-gutter-xs py-gutter-xs px-gutter-sm rounded-sm text-body-sm transition-colors ${
                                isActiveTopic
                                  ? 'bg-light-surface-container-low text-light-primary font-semibold'
                                  : 'text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
                              }`}
                            >
                              <span className="truncate">{topic.shortLabel}</span>
                              {isRevised && (
                                <span
                                  className="material-symbols-outlined text-success text-[15px] shrink-0"
                                  aria-label="Revised"
                                >
                                  check_circle
                                </span>
                              )}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            }

            return (
              <button
                key={unit.code}
                type="button"
                onClick={() => {
                  onSelectView(unit.code);
                  setActiveUnitExpanded(true);
                  setMobileNavOpen(false);
                }}
                className="flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded-md border border-transparent hover:bg-light-surface-container hover:border-light-outline-variant text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md shrink-0">
                    {unit.code}
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface truncate">
                    {unit.shortTitle}
                  </span>
                </div>
                <span className="text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
                  {unitRevised.size}/{unit.topicCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Solved PYQ Archive */}
        <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
          <span className="font-label text-label-md text-light-on-surface-variant px-gutter-sm">
            EXAM ARCHIVE
          </span>

          {isPyqView ? (
            <div className="bg-light-surface-container-lowest border border-light-primary rounded-md p-gutter-sm flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs py-gutter-xs">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md shrink-0">
                    PYQ
                  </span>
                  <span className="font-label text-label-lg text-light-primary truncate">
                    Solved Papers
                  </span>
                </div>
                <span className="text-body-sm text-light-primary font-semibold tabular-nums shrink-0">
                  {pyqRevisedCount}/{activePyqBank.items.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 px-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    onSelectPyqCategory('All');
                    setMobileNavOpen(false);
                  }}
                  className={`px-2 py-1 rounded text-label-sm font-label cursor-pointer ${
                    selectedPyqCategory === 'All'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  All
                </button>
                {activePyqBank.categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onSelectPyqCategory(cat);
                      setMobileNavOpen(false);
                    }}
                    className={`px-2 py-1 rounded text-label-sm font-label cursor-pointer ${
                      selectedPyqCategory === cat
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                onSelectView('PYQ');
                setMobileNavOpen(false);
              }}
              className="flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary hover:bg-light-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md shrink-0">
                  PYQ
                </span>
                <span className="font-label text-label-lg text-light-on-surface truncate">
                  Solved Questions
                </span>
              </div>
              <span className="text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
                {activePyqBank.items.length}
              </span>
            </button>
          )}
        </div>
      </nav>

      {/* Textbooks Reference Box */}
      <div className="mt-auto hidden lg:flex flex-col gap-gutter-xs pt-gutter-md border-t border-light-outline-variant">
        <span className="font-label text-label-md text-light-on-surface-variant">
          PRIMARY TEXTBOOK
        </span>
        <p className="text-body-sm text-light-on-surface text-pretty">
          {activeSubject.textbook}
        </p>
      </div>
    </aside>
  );
}
