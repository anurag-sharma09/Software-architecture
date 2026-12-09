import type { ReactNode } from 'react';
import type { ReadingMode, SubjectId, UnitCode, UnitContent } from '../data/syllabusData';
import {
  ExamBlueprintAccordion,
  IntuitionCallout,
  TopicHeader,
} from './StudyPrimitives';
import { TopicDepthSlot } from './TopicDepthSlot';

interface RichUnitRendererProps {
  subjectId: SubjectId;
  unit: UnitContent;
  readingMode: ReadingMode;
  revisedTopics: Set<string>;
  onToggleRevise: (topicId: string) => void;
  renderDiagram: (diagramId: string) => ReactNode;
  prevUnit?: { code: UnitCode; shortTitle: string };
  nextUnit?: { code: UnitCode; shortTitle: string };
  onSelectUnit: (code: UnitCode) => void;
}

export function RichUnitRenderer({
  subjectId,
  unit,
  readingMode,
  revisedTopics,
  onToggleRevise,
  renderDiagram,
  prevUnit,
  nextUnit,
  onSelectUnit,
}: RichUnitRendererProps) {
  const isFull = readingMode === 'full';

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl flex flex-col gap-section">
      {/* Hero Intro */}
      <section className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          {unit.heroTitle}
        </h1>
        <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          {unit.heroDesc}
        </p>
      </section>

      {/* Topic Sections */}
      {unit.topics.map((topic, index) => {
        const isLast = index === unit.topics.length - 1;
        const gridColsClass =
          topic.columns === 3 ? 'grid-cols-1 md:grid-cols-3 gap-gutter-md' : 'grid-cols-1 md:grid-cols-2 gap-gutter-lg';

        return (
          <section
            key={topic.id}
            id={topic.anchor}
            data-topic-section={topic.id}
            className={`scroll-mt-24 flex flex-col gap-gutter-lg ${
              isLast ? '' : 'pb-section border-b border-light-outline-variant'
            }`}
          >
            <TopicHeader
              topicId={topic.id}
              kicker={topic.kicker}
              title={topic.title}
              isRevised={revisedTopics.has(topic.id)}
              onToggleRevise={onToggleRevise}
            />

            {topic.intuition && <IntuitionCallout text={topic.intuition} />}

            {topic.cards && topic.cards.length > 0 && (
              <div className={`grid ${gridColsClass}`}>
                {topic.cards.map((card) => {
                  const titleColor =
                    card.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary';
                  const visibleBullets = (card.bullets ?? []).filter(
                    (b) => isFull || !b.fullOnly,
                  );

                  return (
                    <article
                      key={card.title}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                    >
                      <h3 className={`font-headline text-headline-sm ${titleColor}`}>
                        {card.title}
                      </h3>
                      {card.subtitle && (
                        <p className="text-body-sm text-light-on-surface-variant">
                          {card.subtitle}
                        </p>
                      )}
                      {card.summary && (
                        <p className="text-body-md text-light-on-surface">{card.summary}</p>
                      )}
                      {visibleBullets.length > 0 && (
                        <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
                          {visibleBullets.map((bullet) => (
                            <li key={bullet.lead}>
                              <strong>{bullet.lead}:</strong> {bullet.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {topic.diagramId && renderDiagram(topic.diagramId)}

            {topic.codeBlock && isFull && (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  {topic.codeBlock.title}
                </h3>
                <pre className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md overflow-x-auto font-mono text-body-sm text-light-on-surface leading-relaxed">
                  <code>{topic.codeBlock.code}</code>
                </pre>
                {topic.codeBlock.caption && (
                  <p className="text-body-sm text-light-on-surface-variant">
                    {topic.codeBlock.caption}
                  </p>
                )}
              </div>
            )}

            {topic.extraSection && isFull && (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {topic.extraSection.title}
                </h3>
                <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
                  {topic.extraSection.bullets
                    .filter((b) => isFull || !b.fullOnly)
                    .map((bullet) => (
                      <li key={bullet.lead}>
                        <strong>{bullet.lead}:</strong> {bullet.text}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            <TopicDepthSlot
              subjectId={subjectId}
              topicId={topic.id}
              readingMode={readingMode}
            />

            {isLast && (
              <ExamBlueprintAccordion
                title={unit.blueprint.title}
                intro={unit.blueprint.intro}
                steps={unit.blueprint.steps}
              />
            )}
          </section>
        );
      })}

      {/* Prev / Next Unit Footer Navigation */}
      <nav
        aria-label="Unit navigation"
        className="pt-gutter-lg border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md"
      >
        {prevUnit ? (
          <button
            type="button"
            onClick={() => onSelectUnit(prevUnit.code)}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-lg">
              {prevUnit.code}: {prevUnit.shortTitle}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextUnit && (
          <button
            type="button"
            onClick={() => onSelectUnit(nextUnit.code)}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer ml-auto"
          >
            <span className="font-label text-label-lg">
              Next: {nextUnit.code} · {nextUnit.shortTitle}
            </span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        )}
      </nav>
    </div>
  );
}
