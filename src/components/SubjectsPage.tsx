import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, Database, FileText, Lock, Network, Search } from 'lucide-react';
import { getSubjectTotals, SUBJECT_META } from '../data/catalogHelpers';
import { SUBJECT_LIST, type SubjectId } from '../data/syllabusData';
import { getProgressKey } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface SubjectsPageProps {
  revisedByKey: Record<string, Set<string>>;
  onNavigate: (route: AppRoute) => void;
}

export function SubjectsPage({ revisedByKey, onNavigate }: SubjectsPageProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Core' | 'Elective'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBJECT_LIST.filter((sub) => {
      const meta = SUBJECT_META[sub.id];
      if (categoryFilter !== 'All' && meta.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = `${sub.code} ${sub.shortName} ${meta.description} ${sub.units.map((u) => u.fullTitle).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [categoryFilter, query]);

  const iconFor = (id: SubjectId) => {
    if (id === 'cs701') return Cpu;
    if (id === 'cs702d') return Database;
    return Lock;
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      <div className="flex flex-col gap-3 pb-6 border-b border-light-outline-variant">
        <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
          Subject Explorer
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface">
          RGPV VII-Sem CSE Subjects
        </h1>
        <p className="text-base text-light-on-surface-variant max-w-2xl">
          Open any subject dashboard for unit-wise notes, interactive diagrams, syllabus breakdown, and solved previous year question papers.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {(['All', 'Core', 'Elective'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by code, name, or unit..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-sm text-light-on-surface"
          />
        </div>
      </div>

      {/* Subject Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-10 text-center text-sm text-light-on-surface-variant">
          No subjects matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((subject) => {
            const meta = SUBJECT_META[subject.id];
            const stats = getSubjectTotals(subject.id);
            const Icon = iconFor(subject.id);
            const doneCount = subject.units.reduce(
              (sum, u) => sum + (revisedByKey[getProgressKey(subject.id, u.code)]?.size ?? 0),
              0,
            );
            const pyqDone = revisedByKey[getProgressKey(subject.id, 'PYQ')]?.size ?? 0;
            const pct = stats.topicCount > 0 ? Math.round((doneCount / stats.topicCount) * 100) : 0;

            return (
              <motion.article
                key={subject.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.16 }}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary p-6 flex flex-col justify-between gap-6 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-light-primary/12 text-light-primary border border-light-primary/25">
                      {subject.code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-light-secondary-container text-light-on-secondary-container">
                      {meta.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-light-outline-variant flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-light-primary" />
                    </div>
                    <div>
                      <h2 className="font-headline text-xl font-bold text-light-on-surface">
                        {subject.shortName}
                      </h2>
                      <p className="text-xs text-light-on-surface-variant">
                        {stats.unitCount} Units · {stats.diagramCount} Diagrams
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {meta.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {subject.units.map((u) => (
                      <button
                        key={u.code}
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'unit', subjectId: subject.id, unitCode: u.code })
                        }
                        className="px-2 py-1 rounded bg-light-surface-container text-[11px] font-semibold text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary/10 transition-colors cursor-pointer"
                      >
                        {u.code}: {u.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-light-on-surface-variant">
                      Topics: {doneCount}/{stats.topicCount} · PYQs: {pyqDone}/{stats.pyqCount}
                    </span>
                    <span className="text-light-primary tabular-nums">{pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'subject', subjectId: subject.id })}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
                    >
                      <span>Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'mindmap', subjectId: subject.id, unitCode: 'U1' })}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl bg-light-primary/12 border border-light-primary/30 text-light-primary hover:bg-light-primary hover:text-light-on-primary text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Network className="w-3.5 h-3.5 shrink-0" />
                      <span>Maps</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'pyq', subjectId: subject.id })}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface text-xs font-semibold cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                      <span>PYQs</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
