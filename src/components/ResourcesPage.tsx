import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  GitBranch,
  Layers,
  Maximize2,
  Network,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { SUBJECT_META } from '../data/catalogHelpers';
import { SUBJECT_DEPTH } from '../data/depth';
import { SUBJECT_LIST, SUBJECTS, type SubjectId, type UnitCode } from '../data/syllabusData';
import { renderStudyDiagram } from './DiagramRegistry';
import type { AppRoute } from './Navbar';
import { SchematicFlowDiagram } from './TopicDepthSection';

interface ResourcesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const CHEAT_SHEETS: Array<{ subjectId: SubjectId; title: string; snippet: string }> = [
  {
    subjectId: 'cs701',
    title: 'CS701 · 7-Mark Answer Blueprint & Key Formulas',
    snippet: `1. Definition (Bass, Clements & Kazman): Software elements + externally visible properties + relationships
2. 4+1 Views (Kruchten): Logical · Process · Development · Physical · +1 Scenarios
3. ATAM Outputs: Sensitivity Point · Tradeoff Point · Risks · Non-Risks
4. CBAM ROI: Benefit / Cost ratio across Quality Attribute Utility Curves
5. Documentation 7-Part Template: Primary Presentation, Element Catalog, Context, Variability, Rationale, Glossary, Other Info`,
  },
  {
    subjectId: 'cs702d',
    title: 'CS702(D) · Essential HDFS, Pig & MongoDB Commands',
    snippet: `hdfs dfs -mkdir -p /data && hdfs dfs -put file.csv /data
hdfs dfs -ls /data && hdfs dfs -cat /data/file.csv

-- Pig WordCount
A = LOAD 'input.txt' USING TextLoader() AS (line:chararray);
B = FOREACH A GENERATE FLATTEN(TOKENIZE(line)) AS word;
C = GROUP B BY word;
D = FOREACH C GENERATE group, COUNT(B);

// MongoDB Aggregation
db.students.aggregate([{ $match: { sem: 7 } }, { $group: { _id: "$sem", avg: { $avg: "$marks" } } }]);`,
  },
  {
    subjectId: 'cs703a',
    title: 'CS703(A) · Core Crypto Equations & Numericals',
    snippet: `Fermat's Little Theorem: a^(p-1) ≡ 1 (mod p)  [p prime, p ∤ a]
Euler's Totient: φ(p·q) = (p−1)(q−1)
RSA: n = p·q,  e·d ≡ 1 (mod φ(n)),  C = M^e mod n,  M = C^d mod n
Diffie-Hellman: Y_A = g^a mod p,  Y_B = g^b mod p,  K = g^(ab) mod p
Feistel Round: L_i = R_{i-1},  R_i = L_{i-1} ⊕ F(R_{i-1}, K_i)
HMAC: H((K+ ⊕ opad) || H((K+ ⊕ ipad) || M))`,
  },
];

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [openDiagramId, setOpenDiagramId] = useState<string>('cs701-abc');
  const [diagramZoom, setDiagramZoom] = useState<number>(1);
  const [fullscreenOpen, setFullscreenOpen] = useState<boolean>(false);
  const [copiedCheat, setCopiedCheat] = useState<string | null>(null);

  const diagrams = useMemo(
    () =>
      SUBJECT_LIST.flatMap((sub) =>
        SUBJECT_META[sub.id].diagrams
          .filter(() => subjectFilter === 'all' || subjectFilter === sub.id)
          .map((d) => ({ ...d, subjectId: sub.id, subjectCode: sub.code })),
      ),
    [subjectFilter],
  );

  const schematicFlows = useMemo(() => {
    const out: Array<{
      subjectId: SubjectId;
      subjectCode: string;
      unitCode: UnitCode;
      topicId: string;
      topicAnchor: string;
      title: string;
      explanation: string;
      nodes: NonNullable<(typeof SUBJECT_DEPTH)['cs701'][string]['diagram']>['nodes'];
    }> = [];
    for (const sub of SUBJECT_LIST) {
      if (subjectFilter !== 'all' && subjectFilter !== sub.id) continue;
      const depthMap = SUBJECT_DEPTH[sub.id] ?? {};
      for (const u of sub.units) {
        for (const t of u.topics) {
          const d = depthMap[t.id];
          if (d?.diagram) {
            out.push({
              subjectId: sub.id,
              subjectCode: sub.code,
              unitCode: u.code,
              topicId: t.id,
              topicAnchor: t.anchor,
              title: d.diagram.title,
              explanation: d.diagram.explanation,
              nodes: d.diagram.nodes,
            });
          }
        }
      }
    }
    return out;
  }, [subjectFilter]);

  const currentDiagram = diagrams.find((d) => d.id === openDiagramId) ?? diagrams[0];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
      {/* Studio Banner */}
      <div className="flex flex-col gap-2 pb-6 border-b border-light-outline-variant">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-light-primary">
          <Sparkles className="w-3.5 h-3.5" />
          Visual Learning Studio
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface">
          Mind Maps, System Diagrams &amp; Formula Studio
        </h1>
        <p className="text-base text-light-on-surface-variant max-w-3xl">
          Visual mastery hub combining 15 unit-wise interactive Mind Maps, 29 interactive system/algorithm SVG diagrams with zoom &amp; fullscreen inspection, {schematicFlows.length} step-by-step concept flows, and copy-ready exam cheat sheets.
        </p>
      </div>

      {/* 1. Unit-Wise Mind Maps Matrix */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-light-primary" />
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Unit-Wise Interactive Mind Maps (15/15 Units)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'mindmap', subjectId: 'cs701', unitCode: 'U1' })}
            className="text-xs font-semibold text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Launch Full Knowledge Graph Explorer <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBJECT_LIST.map((sub) => (
            <div
              key={sub.id}
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-light-primary/12 text-light-primary border border-light-primary/25">
                  {sub.code}
                </span>
                <span className="text-xs text-light-on-surface-variant">5 Unit Maps</span>
              </div>
              <h3 className="font-headline text-base font-bold text-light-on-surface">
                {sub.shortName}
              </h3>
              <div className="flex flex-col gap-1.5">
                {sub.units.map((u) => (
                  <button
                    key={u.code}
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'mindmap', subjectId: sub.id, unitCode: u.code })
                    }
                    className="w-full text-left px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-xs font-medium text-light-on-surface flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <span className="truncate">
                      <strong className="text-light-primary font-mono">{u.code}</strong> · {u.shortTitle}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-light-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Diagram Studio with Zoom & Fullscreen */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-light-primary" />
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Interactive Architecture &amp; Algorithm Diagrams ({diagrams.length})
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'cs701', 'cs702d', 'cs703a'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSubjectFilter(id);
                  const first = SUBJECT_LIST.flatMap((sub) =>
                    SUBJECT_META[sub.id].diagrams.filter(() => id === 'all' || id === sub.id),
                  )[0];
                  if (first) setOpenDiagramId(first.id);
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                  subjectFilter === id
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {id === 'all' ? 'All Subjects' : SUBJECTS[id].code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-1">
            {diagrams.map((d) => {
              const active = d.id === (currentDiagram?.id ?? openDiagramId);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setOpenDiagramId(d.id);
                    setDiagramZoom(1);
                  }}
                  className={`text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div
                    className={`text-[11px] font-mono font-bold ${
                      active ? 'text-light-on-primary/85' : 'text-light-primary'
                    }`}
                  >
                    {d.subjectCode} · {d.unit} · {d.topicTitle}
                  </div>
                  <div className="text-sm font-semibold mt-0.5">{d.title}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 flex flex-col gap-3">
            {currentDiagram && (
              <>
                <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                  <div className="border-b border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-light-on-surface">
                      {currentDiagram.title}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDiagramZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                        className="p-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
                        title="Zoom out diagram"
                        aria-label="Zoom out diagram"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono text-light-on-surface-variant px-1.5 tabular-nums">
                        {Math.round(diagramZoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setDiagramZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                        className="p-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
                        title="Zoom in diagram"
                        aria-label="Zoom in diagram"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setFullscreenOpen(true)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
                        title="Open fullscreen diagram view"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-light-primary" />
                        <span>Fullscreen</span>
                      </button>
                    </div>
                  </div>
                  <div className="p-4 overflow-auto">
                    <div
                      style={{ transform: `scale(${diagramZoom})`, transformOrigin: 'top center' }}
                      className="transition-transform duration-150"
                    >
                      {renderStudyDiagram(currentDiagram.id)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'mindmap',
                        subjectId: currentDiagram.subjectId,
                        unitCode: currentDiagram.unit,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-secondary hover:underline cursor-pointer"
                  >
                    <Network className="w-4 h-4" />
                    <span>Explore {currentDiagram.unit} Interactive Mind Map</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId: currentDiagram.subjectId,
                        unitCode: currentDiagram.unit,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open {currentDiagram.subjectCode} {currentDiagram.unit} Full Notes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3. Concept Flowcharts & Schematic Visualizations */}
      {schematicFlows.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-light-secondary" />
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Step-by-Step Workflow &amp; Mechanism Visualizations ({schematicFlows.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {schematicFlows.slice(0, 8).map((flow) => (
              <div
                key={`${flow.subjectId}-${flow.topicId}`}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-light-primary">
                    {flow.subjectCode} · {flow.unitCode} · Topic {flow.topicId}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId: flow.subjectId,
                        unitCode: flow.unitCode,
                        anchor: flow.topicAnchor,
                      })
                    }
                    className="text-xs font-semibold text-light-primary hover:underline cursor-pointer"
                  >
                    Open Notes →
                  </button>
                </div>
                <SchematicFlowDiagram
                  title={flow.title}
                  nodes={flow.nodes}
                  explanation={flow.explanation}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Formula & Command Cheat Sheets */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-light-secondary" />
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            Formula Collections &amp; Command Cheat Sheets
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CHEAT_SHEETS.map((sheet) => (
            <div
              key={sheet.subjectId}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-sm font-bold text-light-primary">
                  {sheet.title}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(sheet.snippet).catch(() => {});
                    setCopiedCheat(sheet.subjectId);
                    setTimeout(() => setCopiedCheat(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-light-surface-container text-xs font-semibold text-light-on-surface cursor-pointer shrink-0"
                >
                  {copiedCheat === sheet.subjectId ? (
                    <Check className="w-3.5 h-3.5 text-success" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedCheat === sheet.subjectId ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3 text-xs font-mono text-light-on-surface overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {sheet.snippet}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Fullscreen Diagram Modal */}
      {fullscreenOpen && currentDiagram && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col p-4 sm:p-6"
          onClick={() => setFullscreenOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={currentDiagram.title}
        >
          <div
            className="max-w-6xl w-full mx-auto flex-1 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-light-outline-variant px-5 py-3 flex items-center justify-between gap-3 bg-light-surface-container-low">
              <div>
                <div className="text-xs font-mono font-bold text-light-primary">
                  {currentDiagram.subjectCode} · {currentDiagram.unit}
                </div>
                <h3 className="font-headline text-base sm:text-lg font-bold text-light-on-surface">
                  {currentDiagram.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                className="p-2 rounded-lg bg-light-surface-container border border-light-outline-variant text-light-on-surface cursor-pointer"
                aria-label="Close fullscreen diagram"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-6 flex items-center justify-center">
              <div className="w-full max-w-4xl">{renderStudyDiagram(currentDiagram.id)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
