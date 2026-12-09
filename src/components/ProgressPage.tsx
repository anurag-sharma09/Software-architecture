import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { getPlatformTotals, getSubjectTotals } from '../data/catalogHelpers';
import { SUBJECT_LIST, type SubjectId, type UnitCode } from '../data/syllabusData';
import { getProgressKey, getTodayIsoDate } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface ProgressPageProps {
  revisedByKey: Record<string, Set<string>>;
  activityByDate: Record<string, number>;
  onToggleComplete: (subjectId: SubjectId, unitCode: UnitCode, topicId: string) => void;
  onResetAll: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function ProgressPage({
  revisedByKey,
  activityByDate,
  onToggleComplete,
  onResetAll,
  onNavigate,
}: ProgressPageProps) {
  const [checklistSubject, setChecklistSubject] = useState<SubjectId>('cs701');
  const totals = getPlatformTotals();

  let completedTopics = 0;
  let practicedPyqs = 0;
  for (const sub of SUBJECT_LIST) {
    for (const u of sub.units) {
      completedTopics += revisedByKey[getProgressKey(sub.id, u.code)]?.size ?? 0;
    }
    practicedPyqs += revisedByKey[getProgressKey(sub.id, 'PYQ')]?.size ?? 0;
  }

  // Build real last-84-day (12 week) streak calendar from activityByDate
  const calendarDays = useMemo(() => {
    const days: Array<{ date: string; count: number }> = [];
    const now = new Date();
    for (let offset = 83; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate(),
      ).padStart(2, '0')}`;
      days.push({ date: iso, count: activityByDate[iso] ?? 0 });
    }
    return days;
  }, [activityByDate]);

  const currentStreak = useMemo(() => {
    let streak = 0;
    const today = getTodayIsoDate();
    for (let i = calendarDays.length - 1; i >= 0; i--) {
      const day = calendarDays[i];
      if (day.count > 0) {
        streak++;
      } else if (day.date === today) {
        // Today hasn't logged action yet; check yesterday backwards
        continue;
      } else {
        break;
      }
    }
    return streak;
  }, [calendarDays]);

  const activeChecklistSubject =
    SUBJECT_LIST.find((s) => s.id === checklistSubject) ?? SUBJECT_LIST[0];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
            Learning Analytics
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface mt-1">
            Study Progress &amp; Revision Checklist
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant mt-1">
            Real-time topic mastery, solved PYQ completion, and daily study activity tracked from your actual sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-error text-xs font-semibold text-light-error cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Progress
        </button>
      </div>

      {/* Subject Progress Breakdown + Streak Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5">
          <h2 className="font-headline text-lg font-bold text-light-on-surface">
            Subject Mastery Breakdown ({completedTopics}/{totals.topicCount} Topics · {practicedPyqs}/{totals.pyqCount} PYQs)
          </h2>

          <div className="flex flex-col gap-4">
            {SUBJECT_LIST.map((sub) => {
              const stats = getSubjectTotals(sub.id);
              const doneTopics = sub.units.reduce(
                (sum, u) => sum + (revisedByKey[getProgressKey(sub.id, u.code)]?.size ?? 0),
                0,
              );
              const donePyq = revisedByKey[getProgressKey(sub.id, 'PYQ')]?.size ?? 0;
              const pct = Math.round((doneTopics / stats.topicCount) * 100);

              return (
                <div
                  key={sub.id}
                  className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'subject', subjectId: sub.id })}
                      className="font-headline text-sm sm:text-base font-bold text-light-primary hover:underline cursor-pointer"
                    >
                      {sub.code} · {sub.shortName}
                    </button>
                    <span className="text-xs font-semibold text-light-on-surface-variant tabular-nums">
                      Topics {doneTopics}/{stats.topicCount} ({pct}%) · PYQs {donePyq}/{stats.pyqCount}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {sub.units.map((u) => {
                      const uDone = revisedByKey[getProgressKey(sub.id, u.code)]?.size ?? 0;
                      return (
                        <button
                          key={u.code}
                          type="button"
                          onClick={() =>
                            onNavigate({ page: 'unit', subjectId: sub.id, unitCode: u.code })
                          }
                          className="px-2 py-0.5 rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-[11px] font-mono text-light-on-surface-variant cursor-pointer"
                        >
                          {u.code}: {uDone}/{u.topicCount}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 12-Week Study Streak Calendar */}
        <div className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-light-primary" />
                <h2 className="font-headline text-lg font-bold text-light-on-surface">
                  Study Streak Calendar
                </h2>
              </div>
              <p className="text-xs text-light-on-surface-variant mt-1">
                Last 12 weeks of real study visits &amp; completed topics
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-bold tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{currentStreak} day streak</span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-1.5">
            {calendarDays.map((d) => {
              const level =
                d.count === 0
                  ? 'bg-light-surface-container'
                  : d.count <= 2
                    ? 'bg-blue-500/35'
                    : d.count <= 5
                      ? 'bg-blue-500/70'
                      : 'bg-violet-500';
              return (
                <div
                  key={d.date}
                  title={`${d.date}: ${d.count} study actions`}
                  className={`aspect-square rounded-sm border border-light-outline-variant/40 ${level}`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] text-light-on-surface-variant">
            <span>84 days ago</span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-xs bg-light-surface-container border border-light-outline-variant" />
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-500/35" />
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-500/70" />
              <span className="w-2.5 h-2.5 rounded-xs bg-violet-500" />
              <span>More</span>
            </div>
            <span>Today</span>
          </div>
        </div>
      </div>

      {/* Interactive Revision Checklist */}
      <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Interactive Revision Checklist
            </h2>
            <p className="text-xs text-light-on-surface-variant">
              Toggle completion directly or click any topic to open its study notes
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {SUBJECT_LIST.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setChecklistSubject(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  checklistSubject === s.id
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant'
                }`}
              >
                {s.code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeChecklistSubject.units.map((unit) => {
            const set =
              revisedByKey[getProgressKey(activeChecklistSubject.id, unit.code)] ??
              new Set<string>();
            return (
              <div
                key={unit.code}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-sm font-bold text-light-primary">
                    {unit.code}: {unit.shortTitle}
                  </span>
                  <span className="text-xs font-mono text-light-on-surface-variant tabular-nums">
                    {set.size}/{unit.topicCount}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {unit.topics.map((topic) => {
                    const done = set.has(topic.id);
                    return (
                      <li key={topic.id} className="flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            onToggleComplete(activeChecklistSubject.id, unit.code, topic.id)
                          }
                          aria-pressed={done}
                          className="shrink-0 cursor-pointer"
                          title={done ? 'Mark incomplete' : 'Mark completed'}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              done ? 'text-success' : 'text-light-outline hover:text-light-primary'
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              page: 'unit',
                              subjectId: activeChecklistSubject.id,
                              unitCode: unit.code,
                              anchor: topic.anchor,
                            })
                          }
                          className={`text-left truncate hover:text-light-primary cursor-pointer ${
                            done ? 'line-through text-light-on-surface-variant' : 'text-light-on-surface'
                          }`}
                        >
                          {topic.shortLabel}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
