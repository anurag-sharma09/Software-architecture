import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  Cpu,
  Database,
  FileText,
  Layers,
  Lock,
  Network,
  Play,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  getGlobalSearchIndex,
  getPlatformTotals,
  getSubjectTotals,
  SUBJECT_META,
} from '../data/catalogHelpers';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { SUBJECT_LIST, SUBJECTS, type SubjectId } from '../data/syllabusData';
import { getProgressKey, type RecentVisit } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface HomePageProps {
  revisedByKey: Record<string, Set<string>>;
  recentVisits: RecentVisit[];
  onOpenSearch?: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ revisedByKey, recentVisits, onOpenSearch, onNavigate }: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const searchIndex = useMemo(() => getGlobalSearchIndex(), []);
  const heroSearchHits = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter((item) => item.searchText.includes(q)).slice(0, 7);
  }, [heroQuery, searchIndex]);

  const totals = getPlatformTotals();

  let completedTopics = 0;
  let practicedPyqs = 0;
  for (const sub of SUBJECT_LIST) {
    for (const u of sub.units) {
      completedTopics += revisedByKey[getProgressKey(sub.id, u.code)]?.size ?? 0;
    }
    practicedPyqs += revisedByKey[getProgressKey(sub.id, 'PYQ')]?.size ?? 0;
  }

  const totalItems = totals.topicCount + totals.pyqCount;
  const completedTotal = completedTopics + practicedPyqs;
  const overallPercent = totalItems > 0 ? Math.round((completedTotal / totalItems) * 100) : 0;

  const latestVisit = recentVisits[0];
  const continueRoute: AppRoute = latestVisit
    ? latestVisit.view === 'PYQ'
      ? { page: 'pyq', subjectId: latestVisit.subjectId }
      : {
          page: 'unit',
          subjectId: latestVisit.subjectId,
          unitCode: latestVisit.view,
          anchor: latestVisit.anchor,
        }
    : { page: 'unit', subjectId: 'cs701', unitCode: 'U1' };

  const subjectIcon = (id: SubjectId) => {
    if (id === 'cs701') return Cpu;
    if (id === 'cs702d') return Database;
    return Lock;
  };

  const statCards = [
    { label: 'Available Subjects', value: totals.subjectCount, sub: 'CS701 · CS702(D) · CS703(A)', icon: Sparkles, color: 'text-blue-400' },
    { label: 'Total Study Units', value: totals.unitCount, sub: '5 units per subject', icon: Layers, color: 'text-violet-400' },
    { label: 'Available Topic Notes', value: totals.topicCount, sub: `${totals.diagramCount} interactive diagrams`, icon: BookOpen, color: 'text-cyan-400' },
    { label: 'Previous Year Questions', value: totals.pyqCount, sub: 'Solved & searchable', icon: FileText, color: 'text-amber-400' },
    { label: 'Completed Topics', value: completedTopics, sub: `of ${totals.topicCount} study topics`, icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'Overall Learning Progress', value: `${overallPercent}%`, sub: `${completedTotal} / ${totalItems} total items`, icon: TrendingUp, color: 'text-blue-400' },
  ];

  return (
    <div className="flex flex-col gap-14 pb-16">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden border-b border-light-outline-variant">
        {/* Subtle ambient gradients */}
        <div
          className="pointer-events-none absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-violet-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-primary/10 border border-light-primary/30 text-xs font-semibold text-light-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RGPV Bhopal · VII Semester Computer Science &amp; Engineering</span>
            </div>

            <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-light-on-surface leading-[1.12] text-balance">
              Your Semester.{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Your Strategy.
              </span>{' '}
              Your Success.
            </h1>

            <p className="text-base sm:text-lg text-light-on-surface-variant max-w-2xl leading-relaxed">
              Interactive unit-wise knowledge mind maps, {totals.topicCount} deep-dive syllabus notes, {totals.diagramCount} zoomable system diagrams, {QUIZ_QUESTIONS.length} practice MCQs, and {totals.pyqCount} solved previous year questions in one focused workspace.
            </p>

            {/* Quick Inline Search Bar */}
            <div className="relative max-w-xl">
              <div className="flex items-center gap-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant focus-within:border-light-primary px-3.5 py-2.5 shadow-sm">
                <Search className="w-4 h-4 text-light-primary shrink-0" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search subjects, unit mind maps, RSA, MapReduce, ATAM..."
                  aria-label="Search subjects and topics"
                  className="flex-1 bg-transparent text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none min-w-0"
                />
                {onOpenSearch && (
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-light-surface-container border border-light-outline-variant text-[10px] font-mono text-light-on-surface-variant hover:border-light-primary cursor-pointer shrink-0"
                  >
                    Ctrl K
                  </button>
                )}
              </div>

              {heroSearchHits.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl p-2 flex flex-col gap-1 max-h-72 overflow-y-auto">
                  {heroSearchHits.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => {
                        setHeroQuery('');
                        if (hit.kind === 'Subject') {
                          onNavigate({ page: 'subject', subjectId: hit.subjectId });
                        } else if (hit.kind === 'MindMap' && hit.unitCode) {
                          onNavigate({ page: 'mindmap', subjectId: hit.subjectId, unitCode: hit.unitCode });
                        } else if (hit.kind === 'PYQ') {
                          onNavigate({
                            page: 'pyq',
                            subjectId: hit.subjectId,
                            category: hit.pyqCategory ?? 'All',
                            anchor: hit.anchor,
                          });
                        } else if (hit.unitCode) {
                          onNavigate({
                            page: 'unit',
                            subjectId: hit.subjectId,
                            unitCode: hit.unitCode,
                            anchor: hit.anchor,
                          });
                        }
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-light-surface-container flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-light-on-surface truncate">
                          {hit.title}
                        </div>
                        <div className="text-[11px] text-light-on-surface-variant truncate">
                          {hit.subtitle}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-light-primary/12 text-light-primary shrink-0">
                        {hit.kind}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'mindmap', subjectId: 'cs701', unitCode: 'U1' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Network className="w-4 h-4" />
                <span>Explore Mind Maps</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'subjects' })}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Subjects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate(continueRoute)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface font-semibold text-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 text-light-primary" />
                <span>
                  {latestVisit
                    ? `Continue ${SUBJECTS[latestVisit.subjectId].code} (${latestVisit.view})`
                    : 'Continue Learning'}
                </span>
              </button>
            </div>

            {/* Live Progress Indicator */}
            <div className="max-w-md rounded-xl bg-light-surface-container-lowest/90 border border-light-outline-variant p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-light-on-surface-variant">Live Study Progress</span>
                <span className="text-light-primary tabular-nums">
                  {completedTopics}/{totals.topicCount} Topics · {practicedPyqs}/{totals.pyqCount} PYQs
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPercent}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Animated Academic Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-light-outline-variant bg-light-surface-container-low/80 p-5 sm:p-6 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
                <span className="text-xs font-mono font-semibold text-light-on-surface-variant">
                  SEMESTER WORKSPACE · LIVE INDEX
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  15/15 Units Ready
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                {SUBJECT_LIST.map((sub, idx) => {
                  const Icon = subjectIcon(sub.id);
                  const subTotals = getSubjectTotals(sub.id);
                  return (
                    <motion.button
                      key={sub.id}
                      type="button"
                      onClick={() => onNavigate({ page: 'subject', subjectId: sub.id })}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.15 }}
                      className="w-full text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-3.5 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            idx === 0
                              ? 'bg-blue-500/15 text-blue-400'
                              : idx === 1
                                ? 'bg-violet-500/15 text-violet-400'
                                : 'bg-cyan-500/15 text-cyan-400'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-bold text-light-primary">
                            {sub.code}
                          </div>
                          <div className="text-sm font-semibold text-light-on-surface truncate">
                            {sub.shortName}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-semibold text-light-on-surface tabular-nums">
                          {subTotals.unitCount} Units
                        </div>
                        <div className="text-[11px] text-light-on-surface-variant tabular-nums">
                          {subTotals.pyqCount} PYQs
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== ACADEMIC DASHBOARD ==================== */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
              Academic Overview
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface mt-1">
              Semester Command Dashboard
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'progress' })}
            className="text-sm font-semibold text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            View detailed analytics <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex items-start justify-between gap-4 hover:border-light-primary/60 transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-light-on-surface-variant">
                    {card.label}
                  </span>
                  <span className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface tabular-nums">
                    {card.value}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">{card.sub}</span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-light-surface-container flex items-center justify-center shrink-0">
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== SUBJECT EXPLORER PREVIEW ==================== */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-light-secondary">
              Curriculum Modules
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface mt-1">
              Explore Your VII-Sem Subjects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'subjects' })}
            className="text-sm font-semibold text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Open Subject Explorer <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBJECT_LIST.map((subject) => {
            const meta = SUBJECT_META[subject.id];
            const stats = getSubjectTotals(subject.id);
            const Icon = subjectIcon(subject.id);
            const doneCount = subject.units.reduce(
              (sum, u) => sum + (revisedByKey[getProgressKey(subject.id, u.code)]?.size ?? 0),
              0,
            );
            const pct = stats.topicCount > 0 ? Math.round((doneCount / stats.topicCount) * 100) : 0;

            return (
              <motion.article
                key={subject.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/70 p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-light-primary/12 text-light-primary border border-light-primary/25">
                      {subject.code}
                    </span>
                    <span className="text-xs font-medium text-light-on-surface-variant">
                      {meta.semesterTag}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-light-outline-variant flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-light-primary" />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-bold text-light-on-surface">
                        {subject.shortName}
                      </h3>
                      <p className="text-xs text-light-on-surface-variant mt-0.5">
                        {stats.unitCount} Units · {stats.topicCount} Topics · {stats.pyqCount} PYQs
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {meta.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-light-on-surface-variant">Study Progress</span>
                    <span className="text-light-primary tabular-nums">
                      {doneCount}/{stats.topicCount} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'subject', subjectId: subject.id })}
                    className="mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span>Explore Subject</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ==================== EXPLORE UNIT MIND MAPS ==================== */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
              Interactive Knowledge Graphs
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface mt-1">
              Explore Mind Maps (15/15 Units)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'resources' })}
            className="text-sm font-semibold text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Open Visual Learning Studio <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SUBJECT_LIST.map((sub) => (
            <div
              key={`mm-${sub.id}`}
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-light-primary/12 text-light-primary border border-light-primary/25">
                  {sub.code}
                </span>
                <span className="text-xs text-light-on-surface-variant flex items-center gap-1">
                  <Network className="w-3.5 h-3.5 text-light-secondary" />
                  5 Interactive Graphs
                </span>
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
                    className="w-full text-left px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-xs font-medium text-light-on-surface flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <span className="truncate">
                      <strong className="font-mono text-light-primary">{u.code}</strong> · {u.shortTitle}
                    </span>
                    <span className="text-[11px] font-mono text-light-on-surface-variant shrink-0">
                      {u.topicCount} branches →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== HIGH-YIELD EXAM TOPICS & QUICK REVISION / PRACTICE ==================== */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h2 className="font-headline text-lg font-bold text-light-on-surface">
                Important Exam Topics to Master
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'pyq', subjectId: 'all' })}
              className="text-xs font-semibold text-light-primary hover:underline cursor-pointer"
            >
              All {totals.pyqCount} Solved PYQs →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(
              [
                { subjectId: 'cs701', unitCode: 'U1', anchor: 'topic-1-6', tag: 'CS701 · U1', title: 'Architecture Business Cycle (ABC)' },
                { subjectId: 'cs701', unitCode: 'U4', anchor: 'topic-4-1', tag: 'CS701 · U4', title: 'ATAM, CBAM & ADD Evaluation' },
                { subjectId: 'cs702d', unitCode: 'U2', anchor: 'topic-2-2', tag: 'CS702(D) · U2', title: 'HDFS Architecture & MapReduce' },
                { subjectId: 'cs702d', unitCode: 'U4', anchor: 'topic-4-2', tag: 'CS702(D) · U4', title: 'CAP Theorem & NoSQL Models' },
                { subjectId: 'cs703a', unitCode: 'U2', anchor: 'topic-2-3', tag: 'CS703(A) · U2', title: 'RSA & Diffie-Hellman Numericals' },
                { subjectId: 'cs703a', unitCode: 'U4', anchor: 'topic-4-2', tag: 'CS703(A) · U4', title: 'SSL/TLS Handshake & IEEE 802.11i' },
              ] as const
            ).map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'unit',
                    subjectId: item.subjectId,
                    unitCode: item.unitCode,
                    anchor: item.anchor,
                  })
                }
                className="text-left p-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary flex flex-col gap-1 cursor-pointer transition-colors"
              >
                <span className="text-[10px] font-mono font-bold text-light-primary">{item.tag}</span>
                <span className="text-xs sm:text-sm font-semibold text-light-on-surface">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-blue-600/15 via-violet-600/10 to-transparent border border-light-outline-variant p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-light-secondary">
              <ClipboardList className="w-4 h-4" />
              Quick Revision &amp; Practice
            </span>
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Test Yourself Before the Exam
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              Practice {QUIZ_QUESTIONS.length} unit-wise MCQs with instant explanations &amp; weak-topic recommendations, or jump into Quick Revision sheets &amp; Zoomable Visual Studio diagrams.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'practice', subjectId: 'all', unitCode: 'all' })}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>Start Unit-Wise MCQ Quiz ({QUIZ_QUESTIONS.length} Qs)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'resources' })}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface text-sm font-semibold cursor-pointer"
            >
              <Layers className="w-4 h-4 text-light-primary" />
              <span>Open Visual Learning Studio</span>
            </button>
          </div>
        </div>
      </section>

      {/* ==================== RECENTLY VIEWED ==================== */}
      {recentVisits.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-light-primary" />
            <h2 className="font-headline text-lg font-bold text-light-on-surface">
              Recently Viewed
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentVisits.slice(0, 4).map((visit) => (
              <button
                key={visit.key}
                type="button"
                onClick={() =>
                  onNavigate(
                    visit.view === 'PYQ'
                      ? { page: 'pyq', subjectId: visit.subjectId }
                      : {
                          page: 'unit',
                          subjectId: visit.subjectId,
                          unitCode: visit.view,
                          anchor: visit.anchor,
                        },
                  )
                }
                className="text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-3.5 flex flex-col gap-1 transition-colors cursor-pointer"
              >
                <span className="text-[11px] font-mono font-bold text-light-primary">
                  {SUBJECTS[visit.subjectId].code} · {visit.view}
                </span>
                <span className="text-sm font-semibold text-light-on-surface truncate">
                  {visit.title}
                </span>
                <span className="text-xs text-light-on-surface-variant truncate">
                  {visit.subtitle}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
