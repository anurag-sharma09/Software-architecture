import { useCallback, useEffect, useState } from 'react';
import type { SubjectId, UnitCode } from '../data/syllabusData';

export type ThemeMode = 'dark' | 'light';

export interface BookmarkItem {
  id: string;
  kind: 'topic' | 'pyq';
  subjectId: SubjectId;
  unitCode?: UnitCode;
  anchor: string;
  pyqCategory?: string;
  title: string;
  subtitle: string;
  savedAt: number;
}

export interface RecentVisit {
  key: string;
  subjectId: SubjectId;
  view: UnitCode | 'PYQ';
  topicId?: string;
  anchor?: string;
  title: string;
  subtitle: string;
  visitedAt: number;
}

export interface StudentProfile {
  name: string;
  semester: string;
  university: string;
  examGoal: string;
}

export interface QuizUnitProgress {
  answeredIds: string[];
  correctIds: string[];
  wrongTopics: Record<string, string>; // questionId -> topicId
  lastAttemptAt: number;
}

const THEME_KEY = 'rgpv_cs70x_theme_v1';
const REVISED_V2_KEY = 'rgpv_cs70x_revised_v2';
const LEGACY_V1_KEY = 'rgpv_cs70x_revised_v1';
const LEGACY_CS701_KEY = 'cs701_unit1_revised_topics';
const BOOKMARKS_KEY = 'rgpv_cs70x_bookmarks_v1';
const RECENT_KEY = 'rgpv_cs70x_recent_v1';
const STREAK_KEY = 'rgpv_cs70x_activity_v1';
const PROFILE_KEY = 'rgpv_cs70x_profile_v1';
const QUIZ_KEY = 'rgpv_cs70x_quiz_v1';

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getProgressKey(subjectId: SubjectId, view: UnitCode | 'PYQ'): string {
  return `${subjectId}:${view}`;
}

function parseStringSet(value: unknown): Set<string> {
  if (Array.isArray(value)) {
    return new Set(value.filter((item): item is string => typeof item === 'string'));
  }
  return new Set();
}

function loadRevisedByKey(): Record<string, Set<string>> {
  const result: Record<string, Set<string>> = {};
  try {
    const rawV2 = window.localStorage.getItem(REVISED_V2_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        for (const [k, v] of Object.entries(parsed)) {
          result[k] = parseStringSet(v);
        }
        return result;
      }
    }
    const rawV1 = window.localStorage.getItem(LEGACY_V1_KEY);
    if (rawV1) {
      const parsed = JSON.parse(rawV1) as Partial<Record<SubjectId, unknown>>;
      if (parsed && typeof parsed === 'object') {
        result['cs701:U1'] = parseStringSet(parsed.cs701);
        result['cs702d:U1'] = parseStringSet(parsed.cs702d);
        result['cs703a:U1'] = parseStringSet(parsed.cs703a);
        return result;
      }
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_CS701_KEY);
    if (legacyRaw) {
      result['cs701:U1'] = parseStringSet(JSON.parse(legacyRaw));
    }
  } catch {
    // Ignore storage read errors
  }
  return result;
}

function loadTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'dark';
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Ignore storage read errors
  }
  return fallback;
}

const DEFAULT_PROFILE: StudentProfile = {
  name: 'VII-Sem CSE Scholar',
  semester: 'VII Semester · B.Tech CSE',
  university: 'RGPV Bhopal',
  examGoal: 'Score 85%+ across CS701, CS702(D) & CS703(A)',
};

export function useLearningStore() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [revisedByKey, setRevisedByKey] = useState<Record<string, Set<string>>>(() =>
    loadRevisedByKey(),
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    loadJson<BookmarkItem[]>(BOOKMARKS_KEY, []),
  );
  const [recentVisits, setRecentVisits] = useState<RecentVisit[]>(() =>
    loadJson<RecentVisit[]>(RECENT_KEY, []),
  );
  const [activityByDate, setActivityByDate] = useState<Record<string, number>>(() =>
    loadJson<Record<string, number>>(STREAK_KEY, {}),
  );
  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadJson<StudentProfile>(PROFILE_KEY, DEFAULT_PROFILE),
  );
  const [quizByKey, setQuizByKey] = useState<Record<string, QuizUnitProgress>>(() =>
    loadJson<Record<string, QuizUnitProgress>>(QUIZ_KEY, {}),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      const serialized: Record<string, string[]> = {};
      for (const [k, setVal] of Object.entries(revisedByKey)) {
        if (setVal.size > 0) {
          serialized[k] = Array.from(setVal);
        }
      }
      window.localStorage.setItem(REVISED_V2_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage write errors
    }
  }, [revisedByKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage write errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentVisits));
    } catch {
      // Ignore storage write errors
    }
  }, [recentVisits]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STREAK_KEY, JSON.stringify(activityByDate));
    } catch {
      // Ignore storage write errors
    }
  }, [activityByDate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage write errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_KEY, JSON.stringify(quizByKey));
    } catch {
      // Ignore storage write errors
    }
  }, [quizByKey]);

  const recordStudyAction = useCallback((weight = 1) => {
    const today = getTodayIsoDate();
    setActivityByDate((prev) => ({
      ...prev,
      [today]: (prev[today] ?? 0) + weight,
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleCompletion = useCallback(
    (subjectId: SubjectId, view: UnitCode | 'PYQ', itemId: string) => {
      const key = getProgressKey(subjectId, view);
      let added = false;
      setRevisedByKey((prev) => {
        const nextSet = new Set(prev[key] ?? []);
        if (nextSet.has(itemId)) {
          nextSet.delete(itemId);
        } else {
          nextSet.add(itemId);
          added = true;
        }
        return { ...prev, [key]: nextSet };
      });
      if (added) {
        recordStudyAction(2);
      }
    },
    [recordStudyAction],
  );

  const resetKeyProgress = useCallback((subjectId: SubjectId, view: UnitCode | 'PYQ') => {
    const key = getProgressKey(subjectId, view);
    setRevisedByKey((prev) => ({
      ...prev,
      [key]: new Set<string>(),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setRevisedByKey({});
    setBookmarks([]);
    setRecentVisits([]);
    setActivityByDate({});
    setQuizByKey({});
  }, []);

  const recordQuizAnswer = useCallback(
    (subjectId: SubjectId, unitCode: UnitCode, questionId: string, topicId: string, isCorrect: boolean) => {
      const key = getProgressKey(subjectId, unitCode);
      setQuizByKey((prev) => {
        const cur: QuizUnitProgress = prev[key] ?? {
          answeredIds: [],
          correctIds: [],
          wrongTopics: {},
          lastAttemptAt: Date.now(),
        };
        const answeredSet = new Set(cur.answeredIds);
        answeredSet.add(questionId);
        const correctSet = new Set(cur.correctIds);
        const nextWrong = { ...cur.wrongTopics };
        if (isCorrect) {
          correctSet.add(questionId);
          delete nextWrong[questionId];
        } else {
          correctSet.delete(questionId);
          nextWrong[questionId] = topicId;
        }
        return {
          ...prev,
          [key]: {
            answeredIds: Array.from(answeredSet),
            correctIds: Array.from(correctSet),
            wrongTopics: nextWrong,
            lastAttemptAt: Date.now(),
          },
        };
      });
      recordStudyAction(isCorrect ? 2 : 1);
    },
    [recordStudyAction],
  );

  const resetQuizProgress = useCallback((subjectId?: SubjectId, unitCode?: UnitCode) => {
    if (!subjectId || !unitCode) {
      setQuizByKey({});
      return;
    }
    const key = getProgressKey(subjectId, unitCode);
    setQuizByKey((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks],
  );

  const toggleBookmark = useCallback(
    (item: Omit<BookmarkItem, 'savedAt'>) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.id === item.id);
        if (exists) {
          return prev.filter((b) => b.id !== item.id);
        }
        return [{ ...item, savedAt: Date.now() }, ...prev];
      });
    },
    [],
  );

  const recordVisit = useCallback(
    (visit: Omit<RecentVisit, 'visitedAt'>) => {
      setRecentVisits((prev) => {
        const filtered = prev.filter((v) => v.key !== visit.key);
        return [{ ...visit, visitedAt: Date.now() }, ...filtered].slice(0, 10);
      });
      recordStudyAction(1);
    },
    [recordStudyAction],
  );

  return {
    theme,
    toggleTheme,
    revisedByKey,
    toggleCompletion,
    resetKeyProgress,
    resetAllProgress,
    bookmarks,
    isBookmarked,
    toggleBookmark,
    recentVisits,
    recordVisit,
    activityByDate,
    profile,
    setProfile,
    quizByKey,
    recordQuizAnswer,
    resetQuizProgress,
  };
}
