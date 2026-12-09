import { useCallback, useEffect, useState } from 'react';
import { BigDataSections } from './components/BigDataSections';
import { CryptoSections } from './components/CryptoSections';
import { renderStudyDiagram } from './components/DiagramRegistry';
import { PyqSection } from './components/PyqSection';
import { RichUnitRenderer } from './components/RichUnitRenderer';
import { getProgressKey, Sidebar } from './components/Sidebar';
import { TopicSections } from './components/TopicSections';
import { TopToolbar } from './components/TopToolbar';
import { BIG_DATA_PYQ } from './data/bigDataPyq';
import { BIG_DATA_UNITS } from './data/bigDataUnits';
import { CRYPTO_PYQ } from './data/cryptoPyq';
import { CRYPTO_UNITS } from './data/cryptoUnits';
import { CS701_PYQ } from './data/cs701Pyq';
import { CS701_UNITS } from './data/cs701Units';
import {
  SUBJECTS,
  type ActiveView,
  type PyqBank,
  type ReadingMode,
  type SubjectId,
  type UnitCode,
} from './data/syllabusData';

const LEGACY_CS701_KEY = 'cs701_unit1_revised_topics';
const LEGACY_V1_KEY = 'rgpv_cs70x_revised_v1';
const REVISED_V2_KEY = 'rgpv_cs70x_revised_v2';
const SUBJECT_STORAGE_KEY = 'rgpv_cs70x_active_subject_v1';
const VIEW_STORAGE_KEY = 'rgpv_cs70x_active_unit_v1';

const PYQ_BANKS: Record<SubjectId, PyqBank> = {
  cs701: CS701_PYQ,
  cs702d: BIG_DATA_PYQ,
  cs703a: CRYPTO_PYQ,
};

function parseStringSet(value: unknown): Set<string> {
  if (Array.isArray(value)) {
    return new Set(value.filter((item): item is string => typeof item === 'string'));
  }
  return new Set();
}

function loadInitialRevisedByKey(): Record<string, Set<string>> {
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

function loadInitialSubject(): SubjectId {
  try {
    const saved = window.localStorage.getItem(SUBJECT_STORAGE_KEY);
    if (saved === 'cs701' || saved === 'cs702d' || saved === 'cs703a') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'cs701';
}

function loadInitialView(): ActiveView {
  try {
    const saved = window.localStorage.getItem(VIEW_STORAGE_KEY);
    if (
      saved === 'U1' ||
      saved === 'U2' ||
      saved === 'U3' ||
      saved === 'U4' ||
      saved === 'U5' ||
      saved === 'PYQ'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'U1';
}

function Unit1NextFooter({
  nextUnit,
  onSelectView,
}: {
  nextUnit: { code: UnitCode; shortTitle: string };
  onSelectView: (view: ActiveView) => void;
}) {
  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin pb-gutter-xl">
      <nav
        aria-label="Unit navigation"
        className="pt-gutter-lg border-t border-light-outline-variant flex items-center justify-end"
      >
        <button
          type="button"
          onClick={() => onSelectView(nextUnit.code)}
          className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <span className="font-label text-label-lg">
            Next: {nextUnit.code} · {nextUnit.shortTitle}
          </span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(() => loadInitialSubject());
  const [activeView, setActiveView] = useState<ActiveView>(() => loadInitialView());
  const [selectedPyqCategory, setSelectedPyqCategory] = useState<string>('All');
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [revisedByKey, setRevisedByKey] = useState<Record<string, Set<string>>>(() =>
    loadInitialRevisedByKey(),
  );

  const activeSubject = SUBJECTS[activeSubjectId];
  const activePyqBank = PYQ_BANKS[activeSubjectId];
  const activeUnitSummary =
    activeView === 'PYQ'
      ? activeSubject.units[0]
      : (activeSubject.units.find((u) => u.code === activeView) ?? activeSubject.units[0]);

  const [activeTopicId, setActiveTopicId] = useState<string>(activeUnitSummary.topics[0].id);

  const progressKey = getProgressKey(activeSubjectId, activeView);
  const currentRevisedSet = revisedByKey[progressKey] ?? new Set<string>();

  useEffect(() => {
    const viewLabel = activeView === 'PYQ' ? 'Solved PYQs' : activeView;
    document.title = `${activeSubject.code} ${viewLabel} · ${activeSubject.shortName} — RGPV Study Guide`;
    try {
      window.localStorage.setItem(SUBJECT_STORAGE_KEY, activeSubjectId);
      window.localStorage.setItem(VIEW_STORAGE_KEY, activeView);
    } catch {
      // Ignore storage write errors
    }
  }, [activeSubject, activeSubjectId, activeView]);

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
    if (activeView === 'PYQ') {
      return;
    }
    const sections = document.querySelectorAll<HTMLElement>('[data-topic-section]');
    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-topic-section');
          if (id) {
            setActiveTopicId(id);
          }
        }
      },
      {
        rootMargin: '-96px 0px -60% 0px',
        threshold: 0.1,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeSubjectId, activeView]);

  const handleSelectSubject = useCallback((subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    setSelectedPyqCategory('All');
    setActiveTopicId(SUBJECTS[subjectId].units[0].topics[0].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectView = useCallback(
    (view: ActiveView) => {
      setActiveView(view);
      if (view !== 'PYQ') {
        const unitObj =
          SUBJECTS[activeSubjectId].units.find((u) => u.code === view) ??
          SUBJECTS[activeSubjectId].units[0];
        setActiveTopicId(unitObj.topics[0].id);
      } else {
        setSelectedPyqCategory('All');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSubjectId],
  );

  const handleToggleRevise = useCallback(
    (itemId: string) => {
      setRevisedByKey((prev) => {
        const nextSet = new Set(prev[progressKey] ?? []);
        if (nextSet.has(itemId)) {
          nextSet.delete(itemId);
        } else {
          nextSet.add(itemId);
        }
        return {
          ...prev,
          [progressKey]: nextSet,
        };
      });
    },
    [progressKey],
  );

  const handleResetProgress = useCallback(() => {
    setRevisedByKey((prev) => ({
      ...prev,
      [progressKey]: new Set<string>(),
    }));
  }, [progressKey]);

  const unitIndex =
    activeView === 'PYQ'
      ? -1
      : activeSubject.units.findIndex((u) => u.code === activeView);
  const prevUnitSummary = unitIndex > 0 ? activeSubject.units[unitIndex - 1] : undefined;
  const nextUnitSummary =
    unitIndex >= 0 && unitIndex < activeSubject.units.length - 1
      ? activeSubject.units[unitIndex + 1]
      : undefined;

  const richUnitContent =
    activeView === 'U1' || activeView === 'PYQ'
      ? null
      : activeSubjectId === 'cs701'
        ? CS701_UNITS[activeView]
        : activeSubjectId === 'cs702d'
          ? BIG_DATA_UNITS[activeView]
          : CRYPTO_UNITS[activeView];

  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-[18rem_1fr] bg-light-surface text-light-on-surface">
      <Sidebar
        activeSubject={activeSubject}
        activeView={activeView}
        activePyqBank={activePyqBank}
        selectedPyqCategory={selectedPyqCategory}
        revisedByKey={revisedByKey}
        activeTopicId={activeTopicId}
        onSelectSubject={handleSelectSubject}
        onSelectView={handleSelectView}
        onSelectPyqCategory={setSelectedPyqCategory}
        onResetProgress={handleResetProgress}
      />

      <main id="unit-1-top" className="min-w-0 flex flex-col">
        <TopToolbar
          activeSubject={activeSubject}
          activeView={activeView}
          readingMode={readingMode}
          onSelectSubject={handleSelectSubject}
          onSelectView={handleSelectView}
          onChangeMode={setReadingMode}
        />

        {activeView === 'PYQ' && (
          <PyqSection
            bank={activePyqBank}
            readingMode={readingMode}
            practicedIds={currentRevisedSet}
            selectedCategory={selectedPyqCategory}
            onSelectCategory={setSelectedPyqCategory}
            onTogglePracticed={handleToggleRevise}
          />
        )}

        {activeView === 'U1' && activeSubjectId === 'cs701' && (
          <>
            <TopicSections
              readingMode={readingMode}
              revisedTopics={currentRevisedSet}
              onToggleRevise={handleToggleRevise}
            />
            {nextUnitSummary && (
              <Unit1NextFooter
                nextUnit={{ code: nextUnitSummary.code, shortTitle: nextUnitSummary.shortTitle }}
                onSelectView={handleSelectView}
              />
            )}
          </>
        )}

        {activeView === 'U1' && activeSubjectId === 'cs702d' && (
          <>
            <BigDataSections
              readingMode={readingMode}
              revisedTopics={currentRevisedSet}
              onToggleRevise={handleToggleRevise}
            />
            {nextUnitSummary && (
              <Unit1NextFooter
                nextUnit={{ code: nextUnitSummary.code, shortTitle: nextUnitSummary.shortTitle }}
                onSelectView={handleSelectView}
              />
            )}
          </>
        )}

        {activeView === 'U1' && activeSubjectId === 'cs703a' && (
          <>
            <CryptoSections
              readingMode={readingMode}
              revisedTopics={currentRevisedSet}
              onToggleRevise={handleToggleRevise}
            />
            {nextUnitSummary && (
              <Unit1NextFooter
                nextUnit={{ code: nextUnitSummary.code, shortTitle: nextUnitSummary.shortTitle }}
                onSelectView={handleSelectView}
              />
            )}
          </>
        )}

        {richUnitContent && (
          <RichUnitRenderer
            unit={richUnitContent}
            readingMode={readingMode}
            revisedTopics={currentRevisedSet}
            onToggleRevise={handleToggleRevise}
            renderDiagram={renderStudyDiagram}
            prevUnit={
              prevUnitSummary
                ? { code: prevUnitSummary.code, shortTitle: prevUnitSummary.shortTitle }
                : undefined
            }
            nextUnit={
              nextUnitSummary
                ? { code: nextUnitSummary.code, shortTitle: nextUnitSummary.shortTitle }
                : undefined
            }
            onSelectUnit={handleSelectView}
          />
        )}
      </main>
    </div>
  );
}
