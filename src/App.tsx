import { useCallback, useEffect, useState } from 'react';
import { BigDataSections } from './components/BigDataSections';
import { CryptoSections } from './components/CryptoSections';
import { Sidebar } from './components/Sidebar';
import { TopicSections } from './components/TopicSections';
import { TopToolbar } from './components/TopToolbar';
import { UnitPreviewBanner } from './components/UnitPreviewBanner';
import {
  SUBJECTS,
  type ReadingMode,
  type SubjectId,
  type SyllabusUnitPreview,
} from './data/syllabusData';

const LEGACY_CS701_KEY = 'cs701_unit1_revised_topics';
const REVISED_STORAGE_KEY = 'rgpv_cs70x_revised_v1';
const SUBJECT_STORAGE_KEY = 'rgpv_cs70x_active_subject_v1';

function parseStringSet(value: unknown): Set<string> {
  if (Array.isArray(value)) {
    return new Set(value.filter((item): item is string => typeof item === 'string'));
  }
  return new Set();
}

function loadInitialRevisedBySubject(): Record<SubjectId, Set<string>> {
  const initial: Record<SubjectId, Set<string>> = {
    cs701: new Set(),
    cs702d: new Set(),
    cs703a: new Set(),
  };

  try {
    const raw = window.localStorage.getItem(REVISED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<SubjectId, unknown>>;
      if (parsed && typeof parsed === 'object') {
        initial.cs701 = parseStringSet(parsed.cs701);
        initial.cs702d = parseStringSet(parsed.cs702d);
        initial.cs703a = parseStringSet(parsed.cs703a);
        return initial;
      }
    }

    // Migrate legacy CS701-only progress if present
    const legacyRaw = window.localStorage.getItem(LEGACY_CS701_KEY);
    if (legacyRaw) {
      initial.cs701 = parseStringSet(JSON.parse(legacyRaw));
    }
  } catch {
    // Ignore storage read errors
  }

  return initial;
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

export default function App() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(() => loadInitialSubject());
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [revisedBySubject, setRevisedBySubject] = useState<Record<SubjectId, Set<string>>>(() =>
    loadInitialRevisedBySubject(),
  );
  const [previewUnit, setPreviewUnit] = useState<SyllabusUnitPreview | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string>(
    SUBJECTS[loadInitialSubject()].unit1Topics[0].id,
  );

  const activeSubject = SUBJECTS[activeSubjectId];
  const revisedTopics = revisedBySubject[activeSubjectId];

  useEffect(() => {
    document.title = `${activeSubject.code} ${activeSubject.shortName} — RGPV Study Guide`;
    try {
      window.localStorage.setItem(SUBJECT_STORAGE_KEY, activeSubjectId);
    } catch {
      // Ignore storage write errors
    }
  }, [activeSubject, activeSubjectId]);

  useEffect(() => {
    try {
      const serialized = {
        cs701: Array.from(revisedBySubject.cs701),
        cs702d: Array.from(revisedBySubject.cs702d),
        cs703a: Array.from(revisedBySubject.cs703a),
      };
      window.localStorage.setItem(REVISED_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage write errors
    }
  }, [revisedBySubject]);

  useEffect(() => {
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
  }, [activeSubjectId]);

  const handleSelectSubject = useCallback((subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    setPreviewUnit(null);
    setActiveTopicId(SUBJECTS[subjectId].unit1Topics[0].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleRevise = useCallback(
    (topicId: string) => {
      setRevisedBySubject((prev) => {
        const nextSet = new Set(prev[activeSubjectId]);
        if (nextSet.has(topicId)) {
          nextSet.delete(topicId);
        } else {
          nextSet.add(topicId);
        }
        return {
          ...prev,
          [activeSubjectId]: nextSet,
        };
      });
    },
    [activeSubjectId],
  );

  const handleResetProgress = useCallback(() => {
    setRevisedBySubject((prev) => ({
      ...prev,
      [activeSubjectId]: new Set(),
    }));
  }, [activeSubjectId]);

  const handleSelectUnitPreview = useCallback((unit: SyllabusUnitPreview) => {
    setPreviewUnit(unit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-[18rem_1fr] bg-light-surface text-light-on-surface">
      <Sidebar
        activeSubject={activeSubject}
        revisedBySubject={revisedBySubject}
        activeTopicId={activeTopicId}
        selectedPreviewCode={previewUnit?.code ?? null}
        onSelectSubject={handleSelectSubject}
        onSelectUnitPreview={handleSelectUnitPreview}
        onResetProgress={handleResetProgress}
      />

      <main id="unit-1-top" className="min-w-0 flex flex-col">
        <TopToolbar
          activeSubject={activeSubject}
          readingMode={readingMode}
          onSelectSubject={handleSelectSubject}
          onChangeMode={setReadingMode}
        />
        <UnitPreviewBanner unit={previewUnit} onDismiss={() => setPreviewUnit(null)} />
        {activeSubjectId === 'cs701' && (
          <TopicSections
            readingMode={readingMode}
            revisedTopics={revisedTopics}
            onToggleRevise={handleToggleRevise}
          />
        )}
        {activeSubjectId === 'cs702d' && (
          <BigDataSections
            readingMode={readingMode}
            revisedTopics={revisedTopics}
            onToggleRevise={handleToggleRevise}
          />
        )}
        {activeSubjectId === 'cs703a' && (
          <CryptoSections
            readingMode={readingMode}
            revisedTopics={revisedTopics}
            onToggleRevise={handleToggleRevise}
          />
        )}
      </main>
    </div>
  );
}
