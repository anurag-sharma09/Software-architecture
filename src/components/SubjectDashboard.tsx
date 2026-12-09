import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  getRepeatedPyqTags,
  getSubjectTotals,
  getUnitImportantQuestions,
  PYQ_BANKS,
  SUBJECT_META,
} from '../data/catalogHelpers';
import { SUBJECTS, type SubjectId } from '../data/syllabusData';
import { getProgressKey, type BookmarkItem } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface SubjectDashboardProps {
  subjectId: SubjectId;
  revisedByKey: Record<string, Set<string>>;
  bookmarks: BookmarkItem[];
  onNavigate: (route: AppRoute) => void;
}

export function SubjectDashboard({
  subjectId,
  revisedByKey,
  bookmarks,
  onNavigate,
}: SubjectDashboardProps) {
  const [activeTab, setActiveTab] = useState<'units' | 'syllabus' | 'important' | 'resources'>('units');

  const subject = SUBJECTS[subjectId];
  const meta = SUBJECT_META[subjectId];
  const stats = getSubjectTotals(subjectId);
  const pyqBank = PYQ_BANKS[subjectId];
  const repeatedTags = getRepeatedPyqTags(pyqBank);

  const completedTopics = subject.units.reduce(
    (sum, u) => sum + (revisedByKey[getProgressKey(subjectId, u.code)]?.size ?? 0),
    0,
  );
  const pyqDone = revisedByKey[getProgressKey(subjectId, 'PYQ')]?.size ?? 0;
  const pct = stats.topicCount > 0 ? Math.round((completedTopics / stats.topicCount) * 100) : 0;

  const subjectBookmarks = bookmarks.filter((b) => b.subjectId === subjectId);
  const importantPyqs = pyqBank.items.filter((item) => repeatedTags.has(item.id)).slice(0, 10);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'subjects' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-light-on-surface-variant hover:text-light-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Subjects
        </button>

        <div className="flex items-center gap-2">
          {(['cs701', 'cs702d', 'cs703a'] as SubjectId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate({ page: 'subject', subjectId: id })}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                id === subjectId
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {SUBJECTS[id].code}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Overview Card */}
      <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-light-primary/15 text-light-primary border border-light-primary/30">
              {subject.code}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-light-secondary-container text-light-on-secondary-container">
              {meta.semesterTag}
            </span>
          </div>

          <h1 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface">
            {subject.shortName}
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
            {meta.description}
          </p>
          <p className="text-xs text-light-on-surface-variant">
            <strong className="text-light-on-surface">Primary Textbook:</strong> {subject.textbook}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: 'U1' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start / Open Unit 1 Notes</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'pyq', subjectId })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface text-sm font-semibold cursor-pointer"
            >
              <FileText className="w-4 h-4 text-light-secondary" />
              <span>Solved PYQs ({stats.pyqCount})</span>
            </button>
          </div>
        </div>

        {/* Live Subject Metrics */}
        <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-80">
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4">
            <div className="text-xs text-light-on-surface-variant">Completion</div>
            <div className="font-headline text-2xl font-bold text-light-primary tabular-nums mt-0.5">
              {pct}%
            </div>
            <div className="text-[11px] text-light-on-surface-variant mt-0.5">
              {completedTopics}/{stats.topicCount} topics
            </div>
          </div>
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4">
            <div className="text-xs text-light-on-surface-variant">PYQs Practiced</div>
            <div className="font-headline text-2xl font-bold text-light-secondary tabular-nums mt-0.5">
              {pyqDone}/{stats.pyqCount}
            </div>
            <div className="text-[11px] text-light-on-surface-variant mt-0.5">
              Exam archive
            </div>
          </div>
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4">
            <div className="text-xs text-light-on-surface-variant">Diagrams</div>
            <div className="font-headline text-2xl font-bold text-light-on-surface tabular-nums mt-0.5">
              {stats.diagramCount}
            </div>
            <div className="text-[11px] text-light-on-surface-variant mt-0.5">
              Interactive SVGs
            </div>
          </div>
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4">
            <div className="text-xs text-light-on-surface-variant">Bookmarks</div>
            <div className="font-headline text-2xl font-bold text-success tabular-nums mt-0.5">
              {subjectBookmarks.length}
            </div>
            <div className="text-[11px] text-light-on-surface-variant mt-0.5">
              Saved items
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Section Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-3"
        role="tablist"
        aria-label="Subject sections"
      >
        {(
          [
            { id: 'units', label: 'Units & Notes (U1–U5)', icon: Layers },
            { id: 'syllabus', label: 'Full Syllabus Index', icon: BookOpen },
            { id: 'important', label: `Important & Repeated PYQs (${importantPyqs.length})`, icon: Sparkles },
            { id: 'resources', label: `Diagrams & Revision (${stats.diagramCount})`, icon: Bookmark },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Units Grid */}
      {activeTab === 'units' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {subject.units.map((unit) => {
            const unitRevised = revisedByKey[getProgressKey(subjectId, unit.code)]?.size ?? 0;
            const unitPct = Math.round((unitRevised / unit.topics.length) * 100);
            const unitDiagrams = meta.diagrams.filter((d) => d.unit === unit.code).length;
            const unitPyqs = getUnitImportantQuestions(subjectId, unit.code).length;

            return (
              <motion.article
                key={unit.code}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.15 }}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-6 flex flex-col justify-between gap-4 transition-all"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-light-primary text-light-on-primary">
                      {unit.code}
                    </span>
                    <span className="text-xs text-light-on-surface-variant">
                      {unit.topics.length} Topics · {unitDiagrams} Diagrams · {unitPyqs} PYQs
                    </span>
                  </div>
                  <h2 className="font-headline text-lg font-bold text-light-on-surface">
                    {unit.fullTitle}
                  </h2>
                  <ul className="flex flex-col gap-1.5 text-sm text-light-on-surface-variant">
                    {unit.topics.map((t) => {
                      const done =
                        revisedByKey[getProgressKey(subjectId, unit.code)]?.has(t.id) ?? false;
                      return (
                        <li key={t.id} className="flex items-center gap-2">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              done ? 'text-success' : 'text-light-outline'
                            }`}
                          />
                          <span className="truncate">{t.title}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-light-on-surface-variant">Unit Progress</span>
                    <span className="text-light-primary tabular-nums">
                      {unitRevised}/{unit.topics.length} ({unitPct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
                      style={{ width: `${unitPct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'unit', subjectId, unitCode: unit.code })
                    }
                    className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary/12 text-light-primary border border-light-primary/30 hover:bg-light-primary hover:text-light-on-primary text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Open {unit.code} Detailed Notes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Tab 2: Syllabus Index */}
      {activeTab === 'syllabus' && (
        <div className="flex flex-col gap-5">
          {subject.units.map((unit) => (
            <div
              key={unit.code}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-base sm:text-lg font-bold text-light-primary">
                  {unit.fullTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: unit.code })}
                  className="text-xs font-semibold text-light-primary hover:underline cursor-pointer"
                >
                  Study {unit.code} →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {unit.topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId,
                        unitCode: unit.code,
                        anchor: topic.anchor,
                      })
                    }
                    className="text-left px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-sm text-light-on-surface flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="truncate">{topic.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Important / Repeated PYQs */}
      {activeTab === 'important' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl bg-light-secondary-container border border-light-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-light-on-secondary-container">
              Questions below are automatically flagged from actual repetition across {subject.code} solved papers.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'pyq', subjectId })}
              className="px-3.5 py-1.5 rounded-lg bg-light-primary text-light-on-primary text-xs font-semibold cursor-pointer"
            >
              Open Full PYQ Archive ({stats.pyqCount})
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(importantPyqs.length > 0 ? importantPyqs : pyqBank.items.slice(0, 8)).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'pyq',
                    subjectId,
                    category: item.category,
                    anchor: item.id,
                  })
                }
                className="text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-4 flex flex-col gap-2 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-light-secondary">
                    {item.label}
                  </span>
                  {repeatedTags.get(item.id) && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      {repeatedTags.get(item.id)}
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-light-on-surface">{item.question}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Revision Resources & Diagrams */}
      {activeTab === 'resources' && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {meta.diagrams.map((diag) => (
              <button
                key={diag.id}
                type="button"
                onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: diag.unit })}
                className="text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-4 flex flex-col gap-2 cursor-pointer"
              >
                <span className="text-[11px] font-mono font-bold text-light-primary">
                  {subject.code} · {diag.unit}
                </span>
                <span className="text-sm font-semibold text-light-on-surface">{diag.title}</span>
                <span className="text-xs text-light-on-surface-variant">{diag.topicTitle}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'resources' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:underline cursor-pointer"
            >
              Open All Study Resources &amp; Diagram Gallery <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
