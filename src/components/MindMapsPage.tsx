import { useEffect } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, FileText, Network, Target } from 'lucide-react';
import { SUBJECT_META } from '../data/catalogHelpers';
import { SUBJECT_LIST, SUBJECTS, type SubjectId, type UnitCode } from '../data/syllabusData';
import { getProgressKey } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';
import { UnitMindMap } from './UnitMindMap';

interface MindMapsPageProps {
  subjectId: SubjectId;
  unitCode: UnitCode;
  revisedByKey: Record<string, Set<string>>;
  onRecordVisit: (visit: {
    key: string;
    subjectId: SubjectId;
    view: UnitCode | 'PYQ';
    title: string;
    subtitle: string;
  }) => void;
  onNavigate: (route: AppRoute) => void;
}

export function MindMapsPage({
  subjectId,
  unitCode,
  revisedByKey,
  onRecordVisit,
  onNavigate,
}: MindMapsPageProps) {
  const subject = SUBJECTS[subjectId];
  const meta = SUBJECT_META[subjectId];
  const unit = subject.units.find((u) => u.code === unitCode) ?? subject.units[0];
  const completedInUnit = revisedByKey[getProgressKey(subjectId, unitCode)]?.size ?? 0;

  useEffect(() => {
    onRecordVisit({
      key: `${subjectId}:${unitCode}`,
      subjectId,
      view: unitCode,
      title: `${subject.code} ${unitCode} Mind Map`,
      subtitle: unit.fullTitle,
    });
  }, [onRecordVisit, subject.code, subjectId, unit.fullTitle, unitCode]);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'subject', subjectId })}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {subject.code} Dashboard
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'unit', subjectId, unitCode })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open {unitCode} Detailed Notes</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'practice', subjectId, unitCode })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
          >
            <Target className="w-3.5 h-3.5 text-light-secondary" />
            <span>Practice {unitCode} Quiz</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'pyq', subjectId })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-light-primary" />
            <span>{subject.code} PYQs</span>
          </button>
        </div>
      </div>

      {/* Subject + Unit Selector Banner */}
      <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-light-primary/15 text-light-primary border border-light-primary/30">
                <Network className="w-3 h-3" />
                INTERACTIVE MIND MAP
              </span>
              <span className="text-xs font-mono text-light-on-surface-variant">
                {meta.semesterTag}
              </span>
            </div>
            <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface mt-1">
              {subject.code}: {unit.fullTitle}
            </h1>
            <p className="text-xs sm:text-sm text-light-on-surface-variant">
              Click `+` on any branch to expand concepts, drag to rearrange, toggle cross-concept links, search topics, or click any node to inspect definitions &amp; open notes.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-light-surface-container-low border border-light-outline-variant text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span className="tabular-nums text-light-on-surface">
              {completedInUnit}/{unit.topics.length} Topics Completed
            </span>
          </div>
        </div>

        {/* Subject Tabs + Unit Selector Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select subject">
            {SUBJECT_LIST.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onNavigate({ page: 'mindmap', subjectId: sub.id, unitCode: 'U1' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  sub.id === subjectId
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {sub.code} · {sub.shortName}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select unit">
            {subject.units.map((u) => (
              <button
                key={u.code}
                type="button"
                onClick={() => onNavigate({ page: 'mindmap', subjectId, unitCode: u.code })}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  u.code === unitCode
                    ? 'bg-light-secondary text-white border-light-secondary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-secondary'
                }`}
              >
                {u.code} · {u.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Graph */}
      <UnitMindMap
        subjectId={subjectId}
        unitCode={unitCode}
        heightClass="h-[680px]"
        onNavigate={onNavigate}
      />
    </div>
  );
}
