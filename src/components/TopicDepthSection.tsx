import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  GraduationCap,
  Layers,
  ListChecks,
  Scale,
  Table2,
  Wrench,
} from 'lucide-react';
import type {
  ReadingMode,
  SchematicNode,
  TopicDepthContent,
  UnitCode,
} from '../data/syllabusData';
import { DiagramFigure, type DiagramNote } from './StudyPrimitives';

export function SchematicFlowDiagram({
  title,
  nodes,
  explanation,
}: {
  title: string;
  nodes: SchematicNode[];
  explanation: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const count = Math.min(nodes.length, 4);
  const displayNodes = nodes.slice(0, count);
  const boxWidth = count === 3 ? 216 : 162;
  const gap = count === 3 ? 28 : 20;
  const startX = 24;

  const palette = (tone?: SchematicNode['tone']) => {
    if (tone === 'secondary') {
      return { fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' };
    }
    if (tone === 'success') {
      return { fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' };
    }
    return { fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' };
  };

  const selectedNote: DiagramNote | null =
    selectedIdx !== null && displayNodes[selectedIdx]
      ? {
          label: displayNodes[selectedIdx].title,
          note: displayNodes[selectedIdx].note,
        }
      : null;

  return (
    <div className="flex flex-col gap-2">
      <DiagramFigure
        title={title}
        badge="Click Steps · Redraw in Exam"
        selected={selectedNote}
        onClear={() => setSelectedIdx(null)}
      >
        <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label={title}>
          <defs>
            <marker
              id={`sch-arrow-${title.replace(/\W+/g, '').slice(0, 14)}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
            </marker>
          </defs>
          {displayNodes.map((node, idx) => {
            const x = startX + idx * (boxWidth + gap);
            const p = palette(node.tone);
            const isSelected = selectedIdx === idx;
            const markerId = `sch-arrow-${title.replace(/\W+/g, '').slice(0, 14)}`;
            return (
              <g key={`${node.title}-${idx}`}>
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIdx((prev) => (prev === idx ? null : idx));
                    }
                  }}
                >
                  <rect
                    x={x}
                    y="24"
                    width={boxWidth}
                    height="98"
                    rx="8"
                    fill={isSelected ? p.active : p.fill}
                    stroke={p.stroke}
                    strokeWidth={isSelected ? '2.5' : '1.5'}
                  />
                  <text
                    x={x + boxWidth / 2}
                    y="58"
                    textAnchor="middle"
                    fill={p.color}
                    fontFamily="Space Grotesk, sans-serif"
                    fontSize="13"
                    fontWeight="700"
                  >
                    {node.title.length > 22 ? `${node.title.slice(0, 21)}…` : node.title}
                  </text>
                  <text
                    x={x + boxWidth / 2}
                    y="84"
                    textAnchor="middle"
                    fill="#444651"
                    fontFamily="Instrument Sans, sans-serif"
                    fontSize="11"
                  >
                    {node.subtitle.length > 26 ? `${node.subtitle.slice(0, 25)}…` : node.subtitle}
                  </text>
                  <text
                    x={x + boxWidth / 2}
                    y="106"
                    textAnchor="middle"
                    fill={p.color}
                    fontFamily="Space Mono, monospace"
                    fontSize="10"
                  >
                    Step {idx + 1}
                  </text>
                </g>
                {idx < displayNodes.length - 1 && (
                  <line
                    x1={x + boxWidth}
                    y1="73"
                    x2={x + boxWidth + gap - 4}
                    y2="73"
                    stroke="#00236F"
                    strokeWidth="2"
                    markerEnd={`url(#${markerId})`}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </DiagramFigure>
      <p className="text-xs sm:text-sm text-light-on-surface-variant px-1">
        <strong className="text-light-on-surface">Diagram Explanation:</strong> {explanation}
      </p>
    </div>
  );
}

interface TopicDepthSectionProps {
  depth: TopicDepthContent;
  readingMode: ReadingMode;
  onJumpToTopic?: (unitCode: UnitCode, topicId: string) => void;
}

export function TopicDepthSection({
  depth,
  readingMode,
  onJumpToTopic,
}: TopicDepthSectionProps) {
  const [examExpanded, setExamExpanded] = useState(true);
  const [deepTheoryExpanded, setDeepTheoryExpanded] = useState(true);
  const isFull = readingMode === 'full';

  return (
    <div className="flex flex-col gap-5 mt-2">
      {/* 1. Topic Introduction */}
      <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-light-primary">
          <BookOpen className="w-4 h-4 shrink-0" />
          <h3 className="font-headline text-base font-bold">
            1. Topic Introduction &amp; Academic Relevance
          </h3>
        </div>
        <p className="text-sm sm:text-base text-light-on-surface leading-relaxed">
          <strong>Definition &amp; Meaning:</strong> {depth.introduction.definition}
        </p>
        {isFull && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 text-sm text-light-on-surface">
              <strong className="text-light-primary block mb-1">Why It Matters</strong>
              {depth.introduction.importance}
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 text-sm text-light-on-surface">
              <strong className="text-light-secondary block mb-1">Real-World Relevance</strong>
              {depth.introduction.relevance}
            </div>
          </div>
        )}
      </div>

      {/* 2. Detailed Explanation + 3. Working Mechanism */}
      {isFull && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
          <button
            type="button"
            onClick={() => setDeepTheoryExpanded((p) => !p)}
            aria-expanded={deepTheoryExpanded}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 bg-light-surface-container-low/60 hover:bg-light-surface-container-low text-left cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-headline text-base font-bold text-light-on-surface">
              <Layers className="w-4 h-4 text-light-primary" />
              2. In-Depth Theory &amp; Working Mechanism
            </span>
            {deepTheoryExpanded ? (
              <ChevronUp className="w-4 h-4 text-light-on-surface-variant" />
            ) : (
              <ChevronDown className="w-4 h-4 text-light-on-surface-variant" />
            )}
          </button>

          {deepTheoryExpanded && (
            <div className="p-5 flex flex-col gap-5 border-t border-light-outline-variant">
              {depth.detailedSections.map((sec) => (
                <div key={sec.heading} className="flex flex-col gap-2">
                  <h4 className="font-headline text-sm sm:text-base font-bold text-light-primary">
                    {sec.heading}
                  </h4>
                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-sm sm:text-base text-light-on-surface leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-light-on-surface mt-1">
                      {sec.bullets.map((b) => (
                        <li key={b.lead}>
                          <strong>{b.lead}:</strong> {b.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {depth.workingMechanism && (
                <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5">
                  <h4 className="font-headline text-sm font-bold text-light-secondary">
                    {depth.workingMechanism.title}
                  </h4>
                  <ol className="list-decimal pl-5 flex flex-col gap-1.5 text-sm text-light-on-surface">
                    {depth.workingMechanism.steps.map((st) => (
                      <li key={st.step}>
                        <strong>{st.step}:</strong> {st.detail}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. Diagram (when provided for this topic) */}
      {depth.diagram && (
        <SchematicFlowDiagram
          title={depth.diagram.title}
          nodes={depth.diagram.nodes}
          explanation={depth.diagram.explanation}
        />
      )}

      {/* Mathematical Formula Block */}
      {depth.formula && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-light-primary">
            <Calculator className="w-4 h-4" />
            <h3 className="font-headline text-base font-bold">{depth.formula.title}</h3>
          </div>
          <pre className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3.5 font-mono text-xs sm:text-sm text-light-on-surface overflow-x-auto">
            <code>{depth.formula.expression}</code>
          </pre>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            {depth.formula.variables.map((v) => (
              <div
                key={v.symbol}
                className="flex items-start gap-2 rounded-lg bg-light-surface-container-low px-3 py-2 border border-light-outline-variant"
              >
                <code className="font-mono font-bold text-light-primary shrink-0">
                  {v.symbol}
                </code>
                <span className="text-light-on-surface-variant">{v.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Line-by-Line Code Walkthrough */}
      {depth.codeExample && isFull && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-light-primary">
            <Code2 className="w-4 h-4" />
            <h3 className="font-headline text-base font-bold">{depth.codeExample.title}</h3>
          </div>
          <pre className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3.5 font-mono text-xs sm:text-sm text-light-on-surface overflow-x-auto leading-relaxed">
            <code>{depth.codeExample.code}</code>
          </pre>
          <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
            <span className="font-semibold text-light-on-surface">Line-by-Line Explanation:</span>
            <ul className="list-disc pl-5 flex flex-col gap-1 text-light-on-surface-variant">
              {depth.codeExample.lineByLine.map((item, idx) => (
                <li key={idx}>
                  <code className="font-mono text-light-primary font-semibold">{item.line}</code> —{' '}
                  {item.explanation}
                </li>
              ))}
            </ul>
          </div>
          {depth.codeExample.sampleIO && (
            <pre className="bg-light-secondary-container/50 border border-light-outline-variant rounded-lg p-3 font-mono text-xs text-light-on-surface overflow-x-auto">
              <code>{depth.codeExample.sampleIO}</code>
            </pre>
          )}
        </div>
      )}

      {/* 5. Examples & Solved Numerical */}
      {isFull && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-light-on-surface">
            Examples &amp; Worked Applications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 text-sm text-light-on-surface">
              <strong className="text-light-primary block mb-1">Intuitive / Beginner Example</strong>
              {depth.examples.beginner}
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 text-sm text-light-on-surface">
              <strong className="text-light-secondary block mb-1">Technical / System Example</strong>
              {depth.examples.technical}
            </div>
          </div>

          {depth.examples.numerical && (
            <div className="rounded-lg bg-light-surface-container-low border border-light-primary/30 p-4 flex flex-col gap-2">
              <span className="font-headline text-sm font-bold text-light-primary">
                Solved Numerical Problem: {depth.examples.numerical.problem}
              </span>
              <ol className="list-decimal pl-5 flex flex-col gap-1 font-mono text-xs sm:text-sm text-light-on-surface">
                {depth.examples.numerical.steps.map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ol>
              <p className="text-xs sm:text-sm text-success font-semibold pt-1">
                Final Interpretation: {depth.examples.numerical.finalMeaning}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 6. Characteristics & 7. Advantages / Disadvantages */}
      {(depth.characteristics || depth.prosCons) && isFull && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {depth.characteristics && (
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-light-primary">
                <ListChecks className="w-4 h-4" />
                <h3 className="font-headline text-base font-bold">Key Characteristics</h3>
              </div>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-light-on-surface">
                {depth.characteristics.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {depth.prosCons && (
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-light-secondary">
                <Scale className="w-4 h-4" />
                <h3 className="font-headline text-base font-bold">Advantages &amp; Limitations</h3>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <div>
                  <strong className="text-success text-xs uppercase tracking-wider">Advantages</strong>
                  <ul className="list-disc pl-5 mt-1 flex flex-col gap-1 text-light-on-surface">
                    {depth.prosCons.advantages.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-light-error text-xs uppercase tracking-wider">Limitations</strong>
                  <ul className="list-disc pl-5 mt-1 flex flex-col gap-1 text-light-on-surface">
                    {depth.prosCons.disadvantages.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 8. Comparison Table */}
      {depth.comparisonTable && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-light-primary">
            <Table2 className="w-4 h-4" />
            <h3 className="font-headline text-base font-bold">{depth.comparisonTable.title}</h3>
          </div>
          <div className="overflow-x-auto rounded-lg border border-light-outline-variant">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  {depth.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-3.5 py-2.5 font-headline font-bold text-light-primary">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {depth.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-light-surface-container-low/50">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top ${
                          cIdx === 0 ? 'font-semibold text-light-on-surface' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 9. Real-World Applications */}
      {isFull && depth.applications.length > 0 && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-light-primary">
            <Wrench className="w-4 h-4" />
            <h3 className="font-headline text-base font-bold">Industry &amp; Real-World Applications</h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-light-on-surface">
            {depth.applications.map((app) => (
              <li
                key={app}
                className="flex items-start gap-2 rounded-lg bg-light-surface-container-low px-3 py-2 border border-light-outline-variant"
              >
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 10. RGPV Examination Preparation */}
      <div className="rounded-xl bg-light-surface-container-lowest border border-light-primary/35 overflow-hidden">
        <button
          type="button"
          onClick={() => setExamExpanded((p) => !p)}
          aria-expanded={examExpanded}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 bg-light-primary/10 hover:bg-light-primary/15 text-left cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 font-headline text-base font-bold text-light-primary">
            <GraduationCap className="w-4 h-4" />
            RGPV Examination Preparation &amp; Important Questions
          </span>
          {examExpanded ? (
            <ChevronUp className="w-4 h-4 text-light-primary" />
          ) : (
            <ChevronDown className="w-4 h-4 text-light-primary" />
          )}
        </button>

        {examExpanded && (
          <div className="p-5 flex flex-col gap-4 border-t border-light-outline-variant">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-light-primary mb-1.5">
                  Important Definitions
                </h4>
                <ul className="list-disc pl-5 flex flex-col gap-1 text-sm text-light-on-surface">
                  {depth.examPrep.keyDefinitions.map((def) => (
                    <li key={def}>{def}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-light-secondary mb-1.5">
                  Points to Remember
                </h4>
                <ul className="list-disc pl-5 flex flex-col gap-1 text-sm text-light-on-surface">
                  {depth.examPrep.pointsToRemember.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            {isFull && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-light-outline-variant">
                <div className="flex flex-col gap-2">
                  <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-light-on-surface-variant">
                    Short-Answer Prep (2–3 Marks)
                  </h4>
                  {depth.examPrep.shortQuestions.map((sq) => (
                    <div
                      key={sq.q}
                      className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 text-xs sm:text-sm"
                    >
                      <strong className="text-light-primary block mb-1">{sq.q}</strong>
                      <span className="text-light-on-surface">{sq.a}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-light-on-surface-variant">
                    Long-Answer Prep (7 Marks)
                  </h4>
                  {depth.examPrep.longQuestions.map((lq) => (
                    <div
                      key={lq.q}
                      className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 text-xs sm:text-sm flex flex-col gap-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <strong className="text-light-on-surface">{lq.q}</strong>
                        {lq.pyqRef && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                            Verified PYQ · {lq.pyqRef}
                          </span>
                        )}
                      </div>
                      <ul className="list-disc pl-4 text-light-on-surface-variant flex flex-col gap-0.5">
                        {lq.outline.map((o) => (
                          <li key={o}>{o}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-outline-variant text-xs">
              <span>
                <strong className="text-light-primary">Diagram to Practise:</strong>{' '}
                <span className="text-light-on-surface">{depth.examPrep.diagramToPractice}</span>
              </span>
              {depth.examPrep.practiceProblem && (
                <span className="text-light-secondary">
                  <strong>Practice Problem:</strong> {depth.examPrep.practiceProblem}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Related Topics */}
      {depth.relatedTopics.length > 0 && onJumpToTopic && (
        <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
          <span className="text-xs font-semibold text-light-on-surface-variant">
            Related Topics:
          </span>
          {depth.relatedTopics.map((rel) => (
            <button
              key={`${rel.unitCode}-${rel.topicId}`}
              type="button"
              onClick={() => onJumpToTopic(rel.unitCode, rel.topicId)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-medium text-light-primary cursor-pointer"
            >
              <span>{rel.label}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
