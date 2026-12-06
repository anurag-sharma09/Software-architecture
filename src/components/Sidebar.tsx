import { useState } from 'react';
import { OTHER_UNITS, UNIT_1_TOPICS, type SyllabusUnitPreview } from '../data/syllabusData';

interface SidebarProps {
  revisedTopics: Set<string>;
  activeTopicId: string;
  selectedPreviewCode: string | null;
  onSelectUnitPreview: (unit: SyllabusUnitPreview) => void;
  onResetProgress: () => void;
}

export function Sidebar({
  revisedTopics,
  activeTopicId,
  selectedPreviewCode,
  onSelectUnitPreview,
  onResetProgress,
}: SidebarProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [unit1Expanded, setUnit1Expanded] = useState(true);

  const revisedCount = revisedTopics.size;
  const totalTopics = UNIT_1_TOPICS.length;
  const progressPercent = Math.round((revisedCount / totalTopics) * 100);

  return (
    <aside
      id="syllabus-sidebar"
      className="bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto"
    >
      {/* Brand / Course Header */}
      <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-light-primary text-[22px]" aria-hidden="true">
              architecture
            </span>
            <span className="font-headline text-headline-sm text-light-primary whitespace-nowrap">
              CS701 ArchNotes
            </span>
          </div>
          <p className="text-body-sm text-light-on-surface-variant">RGPV Bhopal · VII-Sem CSE</p>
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

      {/* Revision Progress */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">Unit 1 Progress</span>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary tabular-nums">
              {revisedCount} / {totalTopics} revised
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
          aria-label="Unit 1 revision progress"
        >
          <div
            className="h-full bg-light-primary transition-all duration-surface-enter"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Unit Navigation */}
      <nav
        id="sidebar-nav"
        aria-label="Course Units"
        className={`${mobileNavOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-md`}
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface-variant px-gutter-sm">
            SYLLABUS UNITS
          </span>

          {/* Active Unit 1 */}
          <div className="bg-light-surface-container-lowest border border-light-primary rounded-md p-gutter-sm flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => setUnit1Expanded((prev) => !prev)}
              aria-expanded={unit1Expanded}
              className="flex items-center justify-between gap-gutter-sm px-gutter-xs py-gutter-xs w-full text-left cursor-pointer"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
                  U1
                </span>
                <span className="font-label text-label-lg text-light-primary">Foundations &amp; ABC</span>
              </div>
              <span
                className={`material-symbols-outlined text-light-primary text-[18px] transition-transform duration-state-change ${
                  unit1Expanded ? '' : '-rotate-90'
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {unit1Expanded && (
              <ul className="flex flex-col gap-gutter-xs pl-gutter-sm border-l border-light-outline-variant ml-gutter-sm">
                {UNIT_1_TOPICS.map((topic) => {
                  const isRevised = revisedTopics.has(topic.id);
                  const isActive = activeTopicId === topic.id;
                  return (
                    <li key={topic.id}>
                      <a
                        href={`#${topic.anchor}`}
                        onClick={() => setMobileNavOpen(false)}
                        className={`flex items-center justify-between gap-gutter-xs py-gutter-xs px-gutter-sm rounded-sm text-body-sm transition-colors ${
                          isActive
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

          {/* Other Syllabus Units */}
          {OTHER_UNITS.map((unit) => {
            const isSelected = selectedPreviewCode === unit.code;
            return (
              <button
                key={unit.code}
                type="button"
                onClick={() => {
                  onSelectUnitPreview(unit);
                  setMobileNavOpen(false);
                }}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded-md border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-light-surface-container-lowest border-light-secondary text-light-on-surface'
                    : 'border-transparent hover:bg-light-surface-container hover:border-light-outline-variant'
                }`}
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md">
                    {unit.code}
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface">{unit.shortTitle}</span>
                </div>
                <span className="text-body-sm text-light-on-surface-variant tabular-nums">
                  {unit.topicCount}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Textbooks Reference Box */}
      <div className="mt-auto hidden lg:flex flex-col gap-gutter-xs pt-gutter-md border-t border-light-outline-variant">
        <span className="font-label text-label-md text-light-on-surface-variant">PRIMARY TEXTBOOK</span>
        <p className="text-body-sm text-light-on-surface text-pretty">
          Bass, Clements &amp; Kazman — <em>Software Architecture in Practice</em> (2nd Ed.)
        </p>
      </div>
    </aside>
  );
}
