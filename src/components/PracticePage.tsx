import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Network,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { getQuizQuestions, QUIZ_QUESTIONS, type QuizQuestion } from '../data/quizData';
import { SUBJECT_LIST, SUBJECTS, type SubjectId, type UnitCode } from '../data/syllabusData';
import { getProgressKey, type QuizUnitProgress } from '../hooks/useLearningStore';
import type { AppRoute } from './Navbar';

interface PracticePageProps {
  initialSubject?: SubjectId | 'all';
  initialUnit?: UnitCode | 'all';
  quizByKey: Record<string, QuizUnitProgress>;
  onRecordAnswer: (
    subjectId: SubjectId,
    unitCode: UnitCode,
    questionId: string,
    topicId: string,
    isCorrect: boolean,
  ) => void;
  onResetQuiz: (subjectId?: SubjectId, unitCode?: UnitCode) => void;
  onNavigate: (route: AppRoute) => void;
}

export function PracticePage({
  initialSubject = 'all',
  initialUnit = 'all',
  quizByKey,
  onRecordAnswer,
  onResetQuiz,
  onNavigate,
}: PracticePageProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(initialSubject);
  const [unitFilter, setUnitFilter] = useState<UnitCode | 'all'>(initialUnit);
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const filteredQuestions = useMemo(() => {
    return getQuizQuestions(subjectFilter, unitFilter).filter((q) =>
      topicFilter === 'all' ? true : q.topicId === topicFilter && q.subjectId === subjectFilter,
    );
  }, [subjectFilter, topicFilter, unitFilter]);

  const availableTopics = useMemo(() => {
    if (subjectFilter === 'all' || unitFilter === 'all') return [];
    const u = SUBJECTS[subjectFilter].units.find((item) => item.code === unitFilter);
    return u?.topics ?? [];
  }, [subjectFilter, unitFilter]);

  // Compute persisted score stats across all 15 units
  const overallStats = useMemo(() => {
    let totalAnswered = 0;
    let totalCorrect = 0;
    const weakTopics: Array<{
      subjectId: SubjectId;
      unitCode: UnitCode;
      topicId: string;
      title: string;
      anchor: string;
    }> = [];
    const seenWeak = new Set<string>();

    for (const sub of SUBJECT_LIST) {
      for (const u of sub.units) {
        const prog = quizByKey[getProgressKey(sub.id, u.code)];
        if (!prog) continue;
        totalAnswered += prog.answeredIds.length;
        totalCorrect += prog.correctIds.length;
        for (const tid of Object.values(prog.wrongTopics)) {
          const weakKey = `${sub.id}:${u.code}:${tid}`;
          if (seenWeak.has(weakKey)) continue;
          seenWeak.add(weakKey);
          const t = u.topics.find((item) => item.id === tid);
          if (t) {
            weakTopics.push({
              subjectId: sub.id,
              unitCode: u.code,
              topicId: tid,
              title: t.title,
              anchor: t.anchor,
            });
          }
        }
      }
    }

    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    return {
      totalBank: QUIZ_QUESTIONS.length,
      totalAnswered,
      totalCorrect,
      accuracy,
      weakTopics,
    };
  }, [quizByKey]);

  const handleSelectOption = (q: QuizQuestion, optIdx: number) => {
    setSelectedOptions((prev) => ({ ...prev, [q.id]: optIdx }));
    onRecordAnswer(q.subjectId, q.unitCode, q.id, q.topicId, optIdx === q.correctIndex);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2 pb-6 border-b border-light-outline-variant">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-light-primary">
          <Target className="w-3.5 h-3.5" />
          Interactive Practice &amp; Revision Studio
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface">
          Unit-Wise MCQs &amp; Topic Quizzes
        </h1>
        <p className="text-base text-light-on-surface-variant max-w-3xl">
          Test your preparation across all 15 RGPV VII-Sem CSE units ({QUIZ_QUESTIONS.length} MCQs with detailed academic explanations, persistent score tracking, and personalized topic revision links).
        </p>
      </div>

      {/* Persistent Score Tracker Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4">
          <div className="text-xs text-light-on-surface-variant">Attempted</div>
          <div className="font-headline text-2xl font-bold text-light-primary tabular-nums mt-0.5">
            {overallStats.totalAnswered} / {overallStats.totalBank}
          </div>
          <div className="text-[11px] text-light-on-surface-variant mt-0.5">Saved in browser</div>
        </div>
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4">
          <div className="text-xs text-light-on-surface-variant">Correct Answers</div>
          <div className="font-headline text-2xl font-bold text-success tabular-nums mt-0.5">
            {overallStats.totalCorrect}
          </div>
          <div className="text-[11px] text-light-on-surface-variant mt-0.5">Verified concepts</div>
        </div>
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4">
          <div className="text-xs text-light-on-surface-variant">Accuracy Score</div>
          <div className="font-headline text-2xl font-bold text-light-secondary tabular-nums mt-0.5">
            {overallStats.accuracy}%
          </div>
          <div className="text-[11px] text-light-on-surface-variant mt-0.5">Across attempted Qs</div>
        </div>
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs text-light-on-surface-variant">Revision Focus</div>
            <div className="font-headline text-2xl font-bold text-amber-400 tabular-nums mt-0.5">
              {overallStats.weakTopics.length}
            </div>
          </div>
          {overallStats.totalAnswered > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedOptions({});
                onResetQuiz();
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-on-surface-variant hover:text-light-primary self-start mt-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset all scores
            </button>
          )}
        </div>
      </div>

      {/* Smart Revision Recommendations */}
      {overallStats.weakTopics.length > 0 && (
        <section className="rounded-2xl bg-amber-500/8 border border-amber-500/30 p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-amber-400 font-headline font-bold text-base">
            <AlertTriangle className="w-4 h-4" />
            <span>Recommended Topics to Revise ({overallStats.weakTopics.length})</span>
          </div>
          <p className="text-xs text-light-on-surface-variant">
            Based on missed quiz answers, jump back into these notes or unit mind maps to solidify concepts:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {overallStats.weakTopics.map((wt) => (
              <div
                key={`${wt.subjectId}-${wt.unitCode}-${wt.topicId}`}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-light-primary">
                    {SUBJECTS[wt.subjectId].code} · {wt.unitCode}
                  </span>
                  <div className="text-xs font-semibold text-light-on-surface mt-0.5">
                    {wt.title}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'unit',
                        subjectId: wt.subjectId,
                        unitCode: wt.unitCode,
                        anchor: wt.anchor,
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-light-primary/12 text-light-primary text-[11px] font-semibold hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" />
                    Revise Notes
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'mindmap',
                        subjectId: wt.subjectId,
                        unitCode: wt.unitCode,
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-light-surface-container text-light-on-surface text-[11px] font-semibold hover:border-light-primary border border-light-outline-variant cursor-pointer"
                  >
                    <Network className="w-3 h-3" />
                    Mind Map
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <div className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'cs701', 'cs702d', 'cs703a'] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubjectFilter(sub);
                  setTopicFilter('all');
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  subjectFilter === sub
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {sub === 'all' ? 'All Subjects' : `${SUBJECTS[sub].code} · ${SUBJECTS[sub].shortName}`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'U1', 'U2', 'U3', 'U4', 'U5'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => {
                  setUnitFilter(u);
                  setTopicFilter('all');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  unitFilter === u
                    ? 'bg-light-secondary text-white border-light-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-secondary'
                }`}
              >
                {u === 'all' ? 'All Units' : u}
              </button>
            ))}
          </div>
        </div>

        {availableTopics.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-light-outline-variant">
            <span className="text-[11px] font-semibold text-light-on-surface-variant mr-1">
              Topic filter:
            </span>
            <button
              type="button"
              onClick={() => setTopicFilter('all')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                topicFilter === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant'
              }`}
            >
              All ({getQuizQuestions(subjectFilter, unitFilter).length})
            </button>
            {availableTopics.map((t) => {
              const hasQ = QUIZ_QUESTIONS.some(
                (q) => q.subjectId === subjectFilter && q.topicId === t.id,
              );
              if (!hasQ) return null;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTopicFilter(t.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                    topicFilter === t.id
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant'
                  }`}
                >
                  {t.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quiz Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-10 text-center text-sm text-light-on-surface-variant">
          No quiz questions match this filter. Try selecting &ldquo;All Units&rdquo; or another topic.
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filteredQuestions.map((q, idx) => {
            const unitProg = quizByKey[getProgressKey(q.subjectId, q.unitCode)];
            const prevCorrect = unitProg?.correctIds.includes(q.id) ?? false;
            const prevWrong = Boolean(unitProg?.wrongTopics[q.id]);
            const picked =
              selectedOptions[q.id] !== undefined
                ? selectedOptions[q.id]
                : prevCorrect
                  ? q.correctIndex
                  : undefined;
            const revealed = picked !== undefined || prevWrong;

            return (
              <article
                key={q.id}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-6 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-light-primary/15 text-light-primary border border-light-primary/30">
                      {SUBJECTS[q.subjectId].code} · {q.unitCode} · Topic {q.topicId}
                    </span>
                    <span className="text-xs font-mono text-light-on-surface-variant">
                      Q{idx + 1}
                    </span>
                  </div>

                  {prevCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                      <Award className="w-3.5 h-3.5" />
                      Mastered
                    </span>
                  )}
                </div>

                <h2 className="font-headline text-base sm:text-lg font-bold text-light-on-surface leading-snug">
                  {q.question}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isRightAnswer = q.correctIndex === oIdx;

                    let cardCls =
                      'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary text-light-on-surface';
                    if (revealed) {
                      if (isRightAnswer) {
                        cardCls = 'bg-emerald-500/12 border-emerald-500/50 text-light-on-surface';
                      } else if (isPicked && !isRightAnswer) {
                        cardCls = 'bg-red-500/12 border-red-500/50 text-light-on-surface';
                      } else {
                        cardCls =
                          'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant opacity-75';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectOption(q, oIdx)}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium flex items-start justify-between gap-2.5 transition-all cursor-pointer ${cardCls}`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-light-primary shrink-0">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        {revealed && isRightAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        )}
                        {revealed && isPicked && !isRightAnswer && (
                          <XCircle className="w-4 h-4 text-light-error shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {revealed && (
                  <div className="rounded-xl bg-light-secondary-container/50 border border-light-outline-variant p-4 flex flex-col gap-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-light-secondary">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Academic Explanation</span>
                    </div>
                    <p className="text-xs sm:text-sm text-light-on-surface leading-relaxed">
                      {q.explanation}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'unit',
                            subjectId: q.subjectId,
                            unitCode: q.unitCode,
                            anchor: q.topicAnchor,
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Read Topic {q.topicId} Full Notes
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'mindmap',
                            subjectId: q.subjectId,
                            unitCode: q.unitCode,
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
                      >
                        <Network className="w-3.5 h-3.5" />
                        Explore {q.unitCode} Mind Map
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
