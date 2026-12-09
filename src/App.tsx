import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookmarksPage } from './components/BookmarksPage';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomePage } from './components/HomePage';
import { MindMapsPage } from './components/MindMapsPage';
import { Navbar, type AppRoute } from './components/Navbar';
import { PracticePage } from './components/PracticePage';
import { ProfileModal } from './components/ProfileModal';
import { ProgressPage } from './components/ProgressPage';
import { PyqArchivePage } from './components/PyqArchivePage';
import { ResourcesPage } from './components/ResourcesPage';
import { SubjectDashboard } from './components/SubjectDashboard';
import { SubjectsPage } from './components/SubjectsPage';
import { UnitReaderPage } from './components/UnitReaderPage';
import { getPlatformTotals } from './data/catalogHelpers';
import { SUBJECT_LIST, SUBJECTS, type SubjectId, type UnitCode } from './data/syllabusData';
import { getProgressKey, useLearningStore } from './hooks/useLearningStore';

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'subjects':
      return '#/subjects';
    case 'subject':
      return `#/subject/${route.subjectId}`;
    case 'unit':
      return `#/subject/${route.subjectId}/${route.unitCode}${
        route.anchor ? `?topic=${encodeURIComponent(route.anchor)}` : ''
      }`;
    case 'mindmap':
      return `#/mindmap/${route.subjectId}/${route.unitCode}`;
    case 'resources':
      return '#/resources';
    case 'practice': {
      const params = new URLSearchParams();
      if (route.subjectId && route.subjectId !== 'all') params.set('subject', route.subjectId);
      if (route.unitCode && route.unitCode !== 'all') params.set('unit', route.unitCode);
      const qs = params.toString();
      return `#/practice${qs ? `?${qs}` : ''}`;
    }
    case 'pyq': {
      const params = new URLSearchParams();
      if (route.subjectId && route.subjectId !== 'all') params.set('subject', route.subjectId);
      if (route.category && route.category !== 'All') params.set('cat', route.category);
      if (route.anchor) params.set('q', route.anchor);
      const qs = params.toString();
      return `#/pyq${qs ? `?${qs}` : ''}`;
    }
    case 'bookmarks':
      return '#/bookmarks';
    case 'progress':
      return '#/progress';
  }
}

function parseHashToRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#/, '');
  if (!clean || clean === '/') return { page: 'home' };

  const [pathPart, queryPart] = clean.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart ?? '');

  if (parts[0] === 'subjects') return { page: 'subjects' };
  if (parts[0] === 'resources') return { page: 'resources' };
  if (parts[0] === 'bookmarks') return { page: 'bookmarks' };
  if (parts[0] === 'progress') return { page: 'progress' };

  if (parts[0] === 'mindmap' || parts[0] === 'mindmaps') {
    const sub = parts[1];
    const subjectId: SubjectId =
      sub === 'cs701' || sub === 'cs702d' || sub === 'cs703a' ? sub : 'cs701';
    const u = parts[2]?.toUpperCase();
    const unitCode: UnitCode =
      u === 'U1' || u === 'U2' || u === 'U3' || u === 'U4' || u === 'U5' ? (u as UnitCode) : 'U1';
    return { page: 'mindmap', subjectId, unitCode };
  }

  if (parts[0] === 'practice') {
    const sub = params.get('subject');
    const u = params.get('unit')?.toUpperCase();
    const subjectId: SubjectId | 'all' =
      sub === 'cs701' || sub === 'cs702d' || sub === 'cs703a' ? sub : 'all';
    const unitCode: UnitCode | 'all' =
      u === 'U1' || u === 'U2' || u === 'U3' || u === 'U4' || u === 'U5' ? (u as UnitCode) : 'all';
    return { page: 'practice', subjectId, unitCode };
  }

  if (parts[0] === 'pyq') {
    const sub = params.get('subject');
    const subjectId: SubjectId | 'all' =
      sub === 'cs701' || sub === 'cs702d' || sub === 'cs703a' ? sub : 'all';
    return {
      page: 'pyq',
      subjectId,
      category: params.get('cat') ?? 'All',
      anchor: params.get('q') ?? undefined,
    };
  }

  if (parts[0] === 'subject') {
    const sub = parts[1];
    const subjectId: SubjectId =
      sub === 'cs701' || sub === 'cs702d' || sub === 'cs703a' ? sub : 'cs701';
    const u = parts[2]?.toUpperCase();
    if (u === 'U1' || u === 'U2' || u === 'U3' || u === 'U4' || u === 'U5') {
      return {
        page: 'unit',
        subjectId,
        unitCode: u as UnitCode,
        anchor: params.get('topic') ?? undefined,
      };
    }
    return { page: 'subject', subjectId };
  }

  return { page: 'home' };
}

export default function App() {
  const store = useLearningStore();
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute(window.location.hash));
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (nextRoute.page !== 'unit' && nextRoute.page !== 'pyq') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Update dynamic document title
  useEffect(() => {
    switch (route.page) {
      case 'home':
        document.title = 'RGPV PrepHub — VII-Sem CSE Learning Platform';
        break;
      case 'subjects':
        document.title = 'Subjects Explorer — RGPV PrepHub';
        break;
      case 'subject':
        document.title = `${SUBJECTS[route.subjectId].code} ${SUBJECTS[route.subjectId].shortName} — RGPV PrepHub`;
        break;
      case 'unit':
        document.title = `${SUBJECTS[route.subjectId].code} ${route.unitCode} Notes — RGPV PrepHub`;
        break;
      case 'mindmap':
        document.title = `${SUBJECTS[route.subjectId].code} ${route.unitCode} Mind Map — RGPV PrepHub`;
        break;
      case 'practice':
        document.title = 'Practice Quizzes & MCQs — RGPV PrepHub';
        break;
      case 'pyq':
        document.title = 'Solved PYQ Archive — RGPV PrepHub';
        break;
      case 'resources':
        document.title = 'Visual Learning Studio — RGPV PrepHub';
        break;
      case 'bookmarks':
        document.title = 'Saved Bookmarks — RGPV PrepHub';
        break;
      case 'progress':
        document.title = 'Study Progress & Streak — RGPV PrepHub';
        break;
    }
  }, [route]);

  const totals = getPlatformTotals();
  let completedTopicsCount = 0;
  let practicedPyqCount = 0;
  for (const sub of SUBJECT_LIST) {
    for (const u of sub.units) {
      completedTopicsCount += store.revisedByKey[getProgressKey(sub.id, u.code)]?.size ?? 0;
    }
    practicedPyqCount += store.revisedByKey[getProgressKey(sub.id, 'PYQ')]?.size ?? 0;
  }

  const routeKey =
    route.page === 'subject'
      ? `subject-${route.subjectId}`
      : route.page === 'unit'
        ? `unit-${route.subjectId}-${route.unitCode}`
        : route.page === 'mindmap'
          ? `mindmap-${route.subjectId}-${route.unitCode}`
          : route.page;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar
        route={route}
        theme={store.theme}
        bookmarkCount={store.bookmarks.length}
        profile={store.profile}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={store.toggleTheme}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {route.page === 'home' && (
              <HomePage
                revisedByKey={store.revisedByKey}
                recentVisits={store.recentVisits}
                onOpenSearch={() => setSearchOpen(true)}
                onNavigate={navigate}
              />
            )}

            {route.page === 'subjects' && (
              <SubjectsPage revisedByKey={store.revisedByKey} onNavigate={navigate} />
            )}

            {route.page === 'subject' && (
              <SubjectDashboard
                subjectId={route.subjectId}
                revisedByKey={store.revisedByKey}
                bookmarks={store.bookmarks}
                recentVisits={store.recentVisits}
                onNavigate={navigate}
              />
            )}

            {route.page === 'mindmap' && (
              <MindMapsPage
                subjectId={route.subjectId}
                unitCode={route.unitCode}
                revisedByKey={store.revisedByKey}
                onRecordVisit={store.recordVisit}
                onNavigate={navigate}
              />
            )}

            {route.page === 'practice' && (
              <PracticePage
                initialSubject={route.subjectId ?? 'all'}
                initialUnit={route.unitCode ?? 'all'}
                quizByKey={store.quizByKey}
                onRecordAnswer={store.recordQuizAnswer}
                onResetQuiz={store.resetQuizProgress}
                onNavigate={navigate}
              />
            )}

            {route.page === 'unit' && (
              <UnitReaderPage
                subjectId={route.subjectId}
                unitCode={route.unitCode}
                initialAnchor={route.anchor}
                revisedByKey={store.revisedByKey}
                isBookmarked={store.isBookmarked}
                onToggleBookmark={store.toggleBookmark}
                onToggleComplete={(subId, uCode, tid) => store.toggleCompletion(subId, uCode, tid)}
                onResetUnit={(subId, uCode) => store.resetKeyProgress(subId, uCode)}
                onRecordVisit={store.recordVisit}
                onNavigate={navigate}
              />
            )}

            {route.page === 'pyq' && (
              <PyqArchivePage
                initialSubject={route.subjectId ?? 'all'}
                initialCategory={route.category ?? 'All'}
                initialAnchor={route.anchor}
                revisedByKey={store.revisedByKey}
                isBookmarked={store.isBookmarked}
                onToggleBookmark={store.toggleBookmark}
                onTogglePracticed={(subId, qId) => store.toggleCompletion(subId, 'PYQ', qId)}
                onRecordVisit={store.recordVisit}
              />
            )}

            {route.page === 'resources' && <ResourcesPage onNavigate={navigate} />}

            {route.page === 'bookmarks' && (
              <BookmarksPage
                bookmarks={store.bookmarks}
                onToggleBookmark={store.toggleBookmark}
                onNavigate={navigate}
              />
            )}

            {route.page === 'progress' && (
              <ProgressPage
                revisedByKey={store.revisedByKey}
                activityByDate={store.activityByDate}
                onToggleComplete={(subId, uCode, tid) => store.toggleCompletion(subId, uCode, tid)}
                onResetAll={store.resetAllProgress}
                onNavigate={navigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-low/70 py-8 px-4 sm:px-6 lg:px-8 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-headline font-bold text-sm text-light-on-surface">
              RGPV PrepHub · VII-Sem CSE
            </div>
            <p className="text-xs text-light-on-surface-variant mt-0.5">
              {totals.subjectCount} Subjects · {totals.unitCount} Units · {totals.topicCount} Study Topics · {totals.pyqCount} Solved PYQs · {totals.diagramCount} Interactive Diagrams
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-light-on-surface-variant">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-light-primary cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => navigate({ page: 'subjects' })} className="hover:text-light-primary cursor-pointer">
              Subjects
            </button>
            <button type="button" onClick={() => navigate({ page: 'mindmap', subjectId: 'cs701', unitCode: 'U1' })} className="hover:text-light-primary cursor-pointer">
              Mind Maps
            </button>
            <button type="button" onClick={() => navigate({ page: 'resources' })} className="hover:text-light-primary cursor-pointer">
              Visual Studio
            </button>
            <button type="button" onClick={() => navigate({ page: 'practice', subjectId: 'all', unitCode: 'all' })} className="hover:text-light-primary cursor-pointer">
              Practice
            </button>
            <button type="button" onClick={() => navigate({ page: 'pyq', subjectId: 'all' })} className="hover:text-light-primary cursor-pointer">
              PYQ Archive
            </button>
            <button type="button" onClick={() => navigate({ page: 'progress' })} className="hover:text-light-primary cursor-pointer">
              Progress
            </button>
          </div>
        </div>
      </footer>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <ProfileModal
        open={profileOpen}
        profile={store.profile}
        completedTopicsCount={completedTopicsCount}
        totalTopicsCount={totals.topicCount}
        practicedPyqCount={practicedPyqCount}
        totalPyqCount={totals.pyqCount}
        bookmarksCount={store.bookmarks.length}
        onSave={store.setProfile}
        onResetAll={store.resetAllProgress}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}
