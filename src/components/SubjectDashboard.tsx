import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Layers,
  Network,
  Play,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import {
  getRepeatedPyqTags,
  getSubjectTotals,
  getUnitImportantQuestions,
  PYQ_BANKS,
  SUBJECT_META,
} from '../data/catalogHelpers';
import { SUBJECT_DEPTH } from '../data/depth';
import { SUBJECTS, type SubjectId, type UnitCode } from '../data/syllabusData';
import { getProgressKey, type BookmarkItem, type RecentVisit } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';
import { UnitMindMap } from './UnitMindMap';

interface SubjectDashboardProps {
  subjectId: SubjectId;
  revisedByKey: Record<string, Set<string>>;
  bookmarks: BookmarkItem[];
  recentVisits?: RecentVisit[];
  onNavigate: (route: AppRoute) => void;
}

export function SubjectDashboard({
  subjectId,
  revisedByKey,
  bookmarks,
  recentVisits = [],
  onNavigate,
}: SubjectDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    'units' | 'mindmaps' | 'syllabus' | 'important' | 'resources' | 'revision'
  >('units');
  const [mindMapUnit, setMindMapUnit] = useState<UnitCode>('U1');
  const [subjectSearch, setSubjectSearch] = useState('');

  const subject = SUBJECTS[subjectId];
  const meta = SUBJECT_META[subjectId];
  const stats = getSubjectTotals(subjectId);
  const pyqBank = PYQ_BANKS[subjectId];
  const repeatedTags = getRepeatedPyqTags(pyqBank);
  const depthMap = SUBJECT_DEPTH[subjectId] ?? {};

  const searchResults = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    if (!q) return null;
    const topicHits = subject.units.flatMap((u) =>
      u.topics
        .filter((t) => {
          const d = depthMap[t.id];
          const text = [
            t.id,
            t.title,
            t.shortLabel,
            d?.introduction.definition ?? '',
            d?.introduction.importance ?? '',
            d?.introduction.relevance ?? '',
            ...(d?.examPrep.keyDefinitions ?? []),
            ...(d?.examPrep.pointsToRemember ?? []),
            d?.formula?.expression ?? '',
          ]
            .join(' ')
            .toLowerCase();
          return text.includes(q);
        })
        .map((t) => ({ unitCode: u.code, topic: t, intro: depthMap[t.id]?.introduction.definition ?? '' })),
    );
    const pyqHits = pyqBank.items.filter((item) =>
      [
        item.label,
        item.question,
        item.intro ?? '',
        item.conclusion ?? '',
        ...(item.points?.map((p) => `${p.lead} ${p.text}`) ?? []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
    const diagHits = meta.diagrams.filter((diag) =>
      `${diag.unit} ${diag.title} ${diag.topicTitle}`.toLowerCase().includes(q),
    );
    return { topicHits, pyqHits, diagHits };
  }, [depthMap, meta.diagrams, pyqBank.items, subject.units, subjectSearch]);

  const completedTopics = subject.units.reduce(
    (sum, u) => sum + (revisedByKey[getProgressKey(subjectId, u.code)]?.size ?? 0),
    0,
  );
  const pyqDone = revisedByKey[getProgressKey(subjectId, 'PYQ')]?.size ?? 0;
  const pct = stats.topicCount > 0 ? Math.round((completedTopics / stats.topicCount) * 100) : 0;

  const subjectBookmarks = bookmarks.filter((b) => b.subjectId === subjectId);
  const importantPyqs = pyqBank.items.filter((item) => repeatedTags.has(item.id)).slice(0, 10);
  const subjectRecents = recentVisits.filter((v) => v.subjectId === subjectId);
  const continueVisit = subjectRecents[0];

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

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  continueVisit && continueVisit.view !== 'PYQ'
                    ? {
                        page: 'unit',
                        subjectId,
                        unitCode: continueVisit.view,
                        anchor: continueVisit.anchor,
                      }
                    : { page: 'unit', subjectId, unitCode: 'U1' },
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>
                {continueVisit && continueVisit.view !== 'PYQ'
                  ? `Continue ${continueVisit.view} Notes`
                  : 'Start Unit 1 Notes'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'mindmap', subjectId, unitCode: 'U1' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary/12 border border-light-primary/30 hover:bg-light-primary hover:text-light-on-primary text-light-primary text-sm font-semibold transition-colors cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>Mind Maps (U1–U5)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'practice', subjectId, unitCode: 'all' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface text-sm font-semibold cursor-pointer"
            >
              <Target className="w-4 h-4 text-light-secondary" />
              <span>Quiz Practice</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'resources' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface text-sm font-semibold cursor-pointer"
            >
              <Layers className="w-4 h-4 text-light-primary" />
              <span>Diagrams ({stats.diagramCount})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'pyq', subjectId })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface text-sm font-semibold cursor-pointer"
            >
              <FileText className="w-4 h-4 text-light-secondary" />
              <span>PYQs ({stats.pyqCount})</span>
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

      {/* Subject Search Bar */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={subjectSearch}
            onChange={(e) => setSubjectSearch(e.target.value)}
            placeholder={`Search within ${subject.code} (topics, definitions, formulas, PYQs, diagrams)...`}
            aria-label={`Search within ${subject.code}`}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-sm text-light-on-surface placeholder:text-light-on-surface-variant"
          />
          {subjectSearch && (
            <button
              type="button"
              onClick={() => setSubjectSearch('')}
              aria-label="Clear subject search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {searchResults && (
          <div className="rounded-2xl bg-light-surface-container-lowest border border-light-primary/40 p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-light-primary">
                Search Results in {subject.code} ({searchResults.topicHits.length} topics,{' '}
                {searchResults.pyqHits.length} PYQs, {searchResults.diagHits.length} diagrams)
              </span>
              <button
                type="button"
                onClick={() => setSubjectSearch('')}
                className="text-xs font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                Close
              </button>
            </div>

            {searchResults.topicHits.length === 0 &&
            searchResults.pyqHits.length === 0 &&
            searchResults.diagHits.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant">
                No matching topics, PYQs, or diagrams found for "{subjectSearch}".
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {searchResults.topicHits.slice(0, 8).map((hit) => (
                  <button
                    key={`${hit.unitCode}-${hit.topic.id}`}
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId,
                        unitCode: hit.unitCode,
                        anchor: hit.topic.anchor,
                      })
                    }
                    className="text-left p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary flex flex-col gap-1 cursor-pointer"
                  >
                    <span className="text-[11px] font-mono font-bold text-light-primary">
                      TOPIC · {hit.unitCode} ({hit.topic.id})
                    </span>
                    <span className="text-sm font-semibold text-light-on-surface">
                      {hit.topic.title}
                    </span>
                    {hit.intro && (
                      <span className="text-xs text-light-on-surface-variant line-clamp-2">
                        {hit.intro}
                      </span>
                    )}
                  </button>
                ))}
                {searchResults.pyqHits.slice(0, 4).map((item) => (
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
                    className="text-left p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant hover:border-light-secondary flex flex-col gap-1 cursor-pointer"
                  >
                    <span className="text-[11px] font-mono font-bold text-light-secondary">
                      PYQ · {item.label}
                    </span>
                    <span className="text-sm font-semibold text-light-on-surface line-clamp-2">
                      {item.question}
                    </span>
                  </button>
                ))}
                {searchResults.diagHits.slice(0, 4).map((diag) => (
                  <button
                    key={diag.id}
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'unit', subjectId, unitCode: diag.unit })
                    }
                    className="text-left p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary flex flex-col gap-1 cursor-pointer"
                  >
                    <span className="text-[11px] font-mono font-bold text-light-primary">
                      DIAGRAM · {diag.unit}
                    </span>
                    <span className="text-sm font-semibold text-light-on-surface">
                      {diag.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recently Studied Strip for this Subject */}
      {subjectRecents.length > 0 && (
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-light-on-surface-variant">
            <Clock className="w-4 h-4 text-light-primary" />
            <span>Recently Studied in {subject.code}:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {subjectRecents.slice(0, 3).map((rec) => (
              <button
                key={rec.key}
                type="button"
                onClick={() =>
                  onNavigate(
                    rec.view === 'PYQ'
                      ? { page: 'pyq', subjectId }
                      : { page: 'unit', subjectId, unitCode: rec.view, anchor: rec.anchor },
                  )
                }
                className="px-3 py-1 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
              >
                {rec.view} · {rec.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dashboard Section Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-3"
        role="tablist"
        aria-label="Subject sections"
      >
        {(
          [
            { id: 'units', label: 'Units & Notes (U1–U5)', icon: Layers },
            { id: 'mindmaps', label: 'Mind Map Explorer', icon: Network },
            { id: 'syllabus', label: 'Full Syllabus Index', icon: BookOpen },
            { id: 'revision', label: 'Quick Revision Hub', icon: ClipboardList },
            { id: 'important', label: `Important & Repeated PYQs (${importantPyqs.length})`, icon: Sparkles },
            { id: 'resources', label: `Diagrams & Practice (${stats.diagramCount})`, icon: Bookmark },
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
                  {/* Mini Mind Map Preview */}
                  <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-light-primary">
                        <Network className="w-3.5 h-3.5" />
                        Mind Map Preview
                      </span>
                      <span className="text-light-on-surface-variant">
                        {unit.topics.length} main branches
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {unit.topics.slice(0, 4).map((t) => (
                        <span
                          key={t.id}
                          className="px-2 py-0.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-[10px] font-medium text-light-on-surface-variant truncate max-w-[140px]"
                        >
                          {t.shortLabel}
                        </span>
                      ))}
                      {unit.topics.length > 4 && (
                        <span className="text-[10px] font-mono text-light-primary">
                          +{unit.topics.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'unit', subjectId, unitCode: unit.code })
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      <span>Start Learning</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'mindmap', subjectId, unitCode: unit.code })
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-light-primary/10 text-light-primary border border-light-primary/30 hover:bg-light-primary hover:text-light-on-primary text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Network className="w-3.5 h-3.5" />
                      <span>Explore Mind Map</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Tab 1B: Inline Mind Map Explorer */}
      {activeTab === 'mindmaps' && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {subject.units.map((u) => (
                <button
                  key={u.code}
                  type="button"
                  onClick={() => setMindMapUnit(u.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    mindMapUnit === u.code
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {u.code} · {u.shortTitle}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'mindmap', subjectId, unitCode: mindMapUnit })
              }
              className="text-xs font-semibold text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Open Fullscreen Explorer <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <UnitMindMap
            subjectId={subjectId}
            unitCode={mindMapUnit}
            heightClass="h-[600px]"
            onNavigate={onNavigate}
          />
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

      {/* Tab 5: Dedicated Quick Revision Hub */}
      {activeTab === 'revision' && (
        <div className="flex flex-col gap-6">
          <div className="rounded-xl bg-light-secondary-container border border-light-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-light-on-secondary-container">
              Last-minute exam revision sheet for {subject.code}: verified key definitions, formulas, important points, and diagrams to practice across all {subject.units.length} units.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-light-primary text-light-on-primary text-xs font-semibold cursor-pointer no-print"
            >
              Print Revision Sheet
            </button>
          </div>

          {subject.units.map((unit) => (
            <section
              key={unit.code}
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-light-outline-variant">
                <h2 className="font-headline text-base sm:text-lg font-bold text-light-primary">
                  {unit.fullTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: unit.code })}
                  className="text-xs font-semibold text-light-primary hover:underline cursor-pointer"
                >
                  Open {unit.code} Notes →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unit.topics.map((topic) => {
                  const d = depthMap[topic.id];
                  if (!d) return null;
                  return (
                    <div
                      key={topic.id}
                      className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              page: 'unit',
                              subjectId,
                              unitCode: unit.code,
                              anchor: topic.anchor,
                            })
                          }
                          className="text-left font-headline text-sm font-bold text-light-on-surface hover:text-light-primary cursor-pointer"
                        >
                          {topic.title}
                        </button>
                      </div>

                      {d.examPrep.keyDefinitions.slice(0, 2).map((def) => (
                        <div key={def} className="text-xs text-light-on-surface-variant">
                          {def}
                        </div>
                      ))}

                      {d.formula && (
                        <div className="rounded-lg bg-light-surface-container border border-light-outline-variant px-3 py-2 font-mono text-[11px] text-light-primary overflow-x-auto">
                          {d.formula.expression}
                        </div>
                      )}

                      {d.examPrep.pointsToRemember.length > 0 && (
                        <ul className="list-disc pl-4 flex flex-col gap-1 text-xs text-light-on-surface-variant">
                          {d.examPrep.pointsToRemember.slice(0, 2).map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}

                      {d.examPrep.diagramToPractice && (
                        <div className="text-[11px] font-medium text-light-secondary">
                          Diagram: {d.examPrep.diagramToPractice}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
