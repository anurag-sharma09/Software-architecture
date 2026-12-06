import { useCallback, useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopicSections } from './components/TopicSections';
import { TopToolbar } from './components/TopToolbar';
import { UnitPreviewBanner } from './components/UnitPreviewBanner';
import { type ReadingMode, type SyllabusUnitPreview, UNIT_1_TOPICS } from './data/syllabusData';

const STORAGE_KEY = 'cs701_unit1_revised_topics';

function loadInitialRevised(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return new Set();
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore storage read errors
  }
  return new Set();
}

export default function App() {
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [revisedTopics, setRevisedTopics] = useState<Set<string>>(() => loadInitialRevised());
  const [previewUnit, setPreviewUnit] = useState<SyllabusUnitPreview | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string>(UNIT_1_TOPICS[0].id);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(revisedTopics)));
    } catch {
      // Ignore storage write errors
    }
  }, [revisedTopics]);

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
  }, []);

  const handleToggleRevise = useCallback((topicId: string) => {
    setRevisedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setRevisedTopics(new Set());
  }, []);

  const handleSelectUnitPreview = useCallback((unit: SyllabusUnitPreview) => {
    setPreviewUnit(unit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-[18rem_1fr] bg-light-surface text-light-on-surface">
      <Sidebar
        revisedTopics={revisedTopics}
        activeTopicId={activeTopicId}
        selectedPreviewCode={previewUnit?.code ?? null}
        onSelectUnitPreview={handleSelectUnitPreview}
        onResetProgress={handleResetProgress}
      />

      <main id="unit-1-top" className="min-w-0 flex flex-col">
        <TopToolbar readingMode={readingMode} onChangeMode={setReadingMode} />
        <UnitPreviewBanner unit={previewUnit} onDismiss={() => setPreviewUnit(null)} />
        <TopicSections
          readingMode={readingMode}
          revisedTopics={revisedTopics}
          onToggleRevise={handleToggleRevise}
        />
      </main>
    </div>
  );
}
