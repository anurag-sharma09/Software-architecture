import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy, Layers, Sparkles } from 'lucide-react';
import { SUBJECT_META } from '../data/catalogHelpers';
import { SUBJECT_LIST, SUBJECTS, type SubjectId } from '../data/syllabusData';
import { renderStudyDiagram } from './DiagramRegistry';
import type { AppRoute } from './Navbar';
import {
  AbcFlowchartDiagram,
  ComponentConnectorDiagram,
  EvolutionTimelineDiagram,
  Iso9126Diagram,
  SpiralModelDiagram,
} from './TopicDiagrams';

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
  const [copiedCheat, setCopiedCheat] = useState<string | null>(null);

  const diagrams = SUBJECT_LIST.flatMap((sub) =>
    SUBJECT_META[sub.id].diagrams
      .filter(() => subjectFilter === 'all' || subjectFilter === sub.id)
      .map((d) => ({ ...d, subjectId: sub.id, subjectCode: sub.code })),
  );

  const renderCs701Diagram = (id: string) => {
    switch (id) {
      case 'cs701-spiral':
        return <SpiralModelDiagram />;
      case 'cs701-iso9126':
        return <Iso9126Diagram />;
      case 'cs701-evolution':
        return <EvolutionTimelineDiagram />;
      case 'cs701-comp-conn':
        return <ComponentConnectorDiagram />;
      case 'cs701-abc':
        return <AbcFlowchartDiagram />;
      default:
        return renderStudyDiagram(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
      <div className="flex flex-col gap-2 pb-6 border-b border-light-outline-variant">
        <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
          Study Resources Hub
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface">
          Interactive Diagrams &amp; Quick Cheat Sheets
        </h1>
        <p className="text-base text-light-on-surface-variant max-w-2xl">
          Inspect all 29 interactive exam diagrams across CS701, CS702(D), and CS703(A), plus copy-ready formula &amp; command sheets.
        </p>
      </div>

      {/* Cheat Sheets */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-light-secondary" />
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            Last-Minute Revision Cheat Sheets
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

      {/* Interactive Diagram Studio */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-light-primary" />
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Interactive Diagram Gallery ({diagrams.length})
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'cs701', 'cs702d', 'cs703a'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSubjectFilter(id)}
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
              const active = d.id === openDiagramId;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setOpenDiagramId(d.id)}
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
                    {d.subjectCode} · {d.unit}
                  </div>
                  <div className="text-sm font-semibold mt-0.5">{d.title}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 flex flex-col gap-3">
            {renderCs701Diagram(openDiagramId)}
            {(() => {
              const current = diagrams.find((d) => d.id === openDiagramId) ?? diagrams[0];
              if (!current) return null;
              return (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId: current.subjectId,
                        unitCode: current.unit,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open {current.subjectCode} {current.unit} Full Notes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      </section>
    </div>
  );
}
