import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Network,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { BIG_DATA_UNITS } from '../data/bigDataUnits';
import { CRYPTO_UNITS } from '../data/cryptoUnits';
import { CS701_UNITS } from '../data/cs701Units';
import { SUBJECT_DEPTH } from '../data/depth';
import {
  SUBJECTS,
  type ReadingMode,
  type SubjectId,
  type UnitCode,
} from '../data/syllabusData';
import { getProgressKey, type BookmarkItem } from '../hooks/useLearningStore';
import { BigDataSections } from './BigDataSections';
import { CryptoSections } from './CryptoSections';
import { renderStudyDiagram } from './DiagramRegistry';
import type { AppRoute } from './Navbar';
import { RichUnitRenderer } from './RichUnitRenderer';
import { TopicActionsContext } from './StudyPrimitives';
import { TopicSections } from './TopicSections';

interface UnitReaderPageProps {
  subjectId: SubjectId;
  unitCode: UnitCode;
  initialAnchor?: string;
  revisedByKey: Record<string, Set<string>>;
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  onToggleComplete: (subjectId: SubjectId, unitCode: UnitCode, topicId: string) => void;
  onResetUnit: (subjectId: SubjectId, unitCode: UnitCode) => void;
  onRecordVisit: (visit: {
    key: string;
    subjectId: SubjectId;
    view: UnitCode;
    topicId?: string;
    anchor?: string;
    title: string;
    subtitle: string;
  }) => void;
  onNavigate: (route: AppRoute) => void;
}

export function UnitReaderPage({
  subjectId,
  unitCode,
  initialAnchor,
  revisedByKey,
  isBookmarked,
  onToggleBookmark,
  onToggleComplete,
  onResetUnit,
  onRecordVisit,
  onNavigate,
}: UnitReaderPageProps) {
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [floatingCopied, setFloatingCopied] = useState(false);
  const [unitSearch, setUnitSearch] = useState('');
  const [expandedUnits, setExpandedUnits] = useState<Set<UnitCode>>(() => new Set([unitCode]));

  const subject = SUBJECTS[subjectId];
  const unitSummary = subject.units.find((u) => u.code === unitCode) ?? subject.units[0];
  const [activeTopicId, setActiveTopicId] = useState<string>(unitSummary.topics[0].id);

  useEffect(() => {
    setExpandedUnits((prev) => {
      if (prev.has(unitCode)) return prev;
      const next = new Set(prev);
      next.add(unitCode);
      return next;
    });
  }, [unitCode]);

  const toggleExpandUnit = (code: UnitCode) => {
    setExpandedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const progressKey = getProgressKey(subjectId, unitCode);
  const revisedTopics = revisedByKey[progressKey] ?? new Set<string>();

  // Scroll to anchor when route specifies one
  useEffect(() => {
    setActiveTopicId(unitSummary.topics[0].id);
    if (initialAnchor) {
      const timer = setTimeout(() => {
        const el = document.getElementById(initialAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [subjectId, unitCode, initialAnchor, unitSummary.topics]);

  // Record recent visit
  useEffect(() => {
    onRecordVisit({
      key: `${subjectId}:${unitCode}`,
      subjectId,
      view: unitCode,
      title: `${subject.code} ${unitCode}: ${unitSummary.shortTitle}`,
      subtitle: unitSummary.fullTitle,
    });
  }, [subjectId, unitCode, subject.code, unitSummary.shortTitle, unitSummary.fullTitle, onRecordVisit]);

  // Scroll-spy + reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))));
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [subjectId, unitCode]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-topic-section]');
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-topic-section');
          if (id) setActiveTopicId(id);
        }
      },
      { rootMargin: '-100px 0px -60% 0px', threshold: 0.1 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [subjectId, unitCode]);

  const activeTopicIndex = unitSummary.topics.findIndex((t) => t.id === activeTopicId);
  const activeTopic =
    unitSummary.topics[activeTopicIndex >= 0 ? activeTopicIndex : 0] ?? unitSummary.topics[0];
  const prevTopic = activeTopicIndex > 0 ? unitSummary.topics[activeTopicIndex - 1] : null;
  const nextTopic =
    activeTopicIndex >= 0 && activeTopicIndex < unitSummary.topics.length - 1
      ? unitSummary.topics[activeTopicIndex + 1]
      : null;

  const bookmarkIdFor = (topicId: string) => `topic:${subjectId}:${unitCode}:${topicId}`;

  const copyTopicText = (topicId: string) => {
    const el = document.querySelector<HTMLElement>(`[data-topic-section="${topicId}"]`);
    if (el && navigator.clipboard) {
      navigator.clipboard.writeText(el.innerText).catch(() => {});
    }
  };

  const topicActionsValue = useMemo(
    () => ({
      isBookmarked: (topicId: string) => isBookmarked(bookmarkIdFor(topicId)),
      onToggleBookmark: (topicId: string, title: string) => {
        const t = unitSummary.topics.find((item) => item.id === topicId);
        onToggleBookmark({
          id: bookmarkIdFor(topicId),
          kind: 'topic',
          subjectId,
          unitCode,
          anchor: t?.anchor ?? `topic-${topicId.replace('.', '-')}`,
          title,
          subtitle: `${subject.code} · ${unitCode} (${t?.shortLabel ?? topicId})`,
        });
      },
      onCopyTopic: (topicId: string) => copyTopicText(topicId),
      onJumpToTopic: (targetUnit: UnitCode, targetTopicId: string) => {
        const targetTopic = SUBJECTS[subjectId].units
          .find((u) => u.code === targetUnit)
          ?.topics.find((t) => t.id === targetTopicId);
        if (targetUnit === unitCode && targetTopic?.anchor) {
          jumpToAnchor(targetTopic.anchor);
        } else {
          onNavigate({
            page: 'unit',
            subjectId,
            unitCode: targetUnit,
            anchor: targetTopic?.anchor,
          });
        }
      },
    }),
    [isBookmarked, onNavigate, onToggleBookmark, subject.code, subjectId, unitCode, unitSummary.topics],
  );

  const subjectSearchMatches = useMemo(() => {
    const q = unitSearch.trim().toLowerCase();
    if (!q) return [];
    const depthMap = SUBJECT_DEPTH[subjectId] ?? {};
    const hits: { unitCode: UnitCode; topicId: string; title: string; shortLabel: string; anchor: string; snippet: string }[] = [];
    for (const u of subject.units) {
      for (const t of u.topics) {
        const d = depthMap[t.id];
        const haystack = [
          t.id,
          t.title,
          t.shortLabel,
          d?.introduction.definition ?? '',
          d?.introduction.importance ?? '',
          d?.introduction.relevance ?? '',
          ...(d?.detailedSections.flatMap((s) => [
            s.heading,
            ...s.paragraphs,
            ...(s.bullets?.map((b) => `${b.lead} ${b.text}`) ?? []),
          ]) ?? []),
          ...(d?.examPrep.keyDefinitions ?? []),
          ...(d?.examPrep.pointsToRemember ?? []),
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(q)) {
          hits.push({
            unitCode: u.code,
            topicId: t.id,
            title: t.title,
            shortLabel: t.shortLabel,
            anchor: t.anchor,
            snippet: d?.introduction.definition.slice(0, 90) ?? '',
          });
        }
      }
    }
    return hits.slice(0, 12);
  }, [subject.units, subjectId, unitSearch]);

  const downloadUnitNotes = () => {
    const depthMap = SUBJECT_DEPTH[subjectId] ?? {};
    const esc = (s: string) =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const topicsHtml = unitSummary.topics
      .map((t) => {
        const d = depthMap[t.id];
        if (!d) {
          return `<section><h2>${esc(t.title)}</h2><p>Topic covered in interactive reader.</p></section>`;
        }
        const details = d.detailedSections
          .map(
            (sec) =>
              `<h4>${esc(sec.heading)}</h4>${sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${
                sec.bullets?.length
                  ? `<ul>${sec.bullets.map((b) => `<li><strong>${esc(b.lead)}:</strong> ${esc(b.text)}</li>`).join('')}</ul>`
                  : ''
              }`,
          )
          .join('');
        const defs = d.examPrep.keyDefinitions
          .map((def) => `<li>${esc(def)}</li>`)
          .join('');
        const shortQs = d.examPrep.shortQuestions
          .map((q) => `<li><strong>Q:</strong> ${esc(q.q)}<br/><strong>A:</strong> ${esc(q.a)}</li>`)
          .join('');
        const longQs = d.examPrep.longQuestions
          .map(
            (q) =>
              `<li><strong>${esc(q.q)}</strong>${q.outline.length ? `<ul>${q.outline.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}</li>`,
          )
          .join('');
        const formulaVars = d.formula?.variables.length
          ? `<ul>${d.formula.variables.map((v) => `<li><code>${esc(v.symbol)}</code>: ${esc(v.meaning)}</li>`).join('')}</ul>`
          : '';
        return `<article style="margin-bottom:32px;padding-bottom:24px;border-bottom:1px solid #cbd5e1;">
          <h2>${esc(t.title)}</h2>
          <p><strong>Introduction:</strong> ${esc(d.introduction.definition)} ${esc(d.introduction.importance)} ${esc(d.introduction.relevance)}</p>
          ${details}
          ${d.workingMechanism ? `<h4>Working Mechanism (${esc(d.workingMechanism.title)})</h4><ol>${d.workingMechanism.steps.map((s) => `<li><strong>${esc(s.step)}:</strong> ${esc(s.detail)}</li>`).join('')}</ol>` : ''}
          ${d.formula ? `<h4>Formula (${esc(d.formula.title)})</h4><pre>${esc(d.formula.expression)}</pre>${formulaVars}` : ''}
          ${d.codeExample ? `<h4>${esc(d.codeExample.title)}</h4><pre>${esc(d.codeExample.code)}</pre>` : ''}
          ${d.examPrep.keyDefinitions.length ? `<h4>Important Definitions</h4><ul>${defs}</ul>` : ''}
          ${d.examPrep.shortQuestions.length ? `<h4>Short Questions</h4><ul>${shortQs}</ul>` : ''}
          ${d.examPrep.longQuestions.length ? `<h4>Long Questions</h4><ul>${longQs}</ul>` : ''}
        </article>`;
      })
      .join('');

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(subject.code)} ${esc(unitCode)} - ${esc(unitSummary.fullTitle)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 860px; margin: 40px auto; padding: 0 20px; color: #0f172a; line-height: 1.6; }
  h1, h2 { color: #1e3a8a; }
  pre { background: #f1f5f9; padding: 12px; border-radius: 8px; overflow-x: auto; font-size: 13px; }
</style>
</head>
<body>
<h1>${esc(subject.code)}: ${esc(subject.fullName)}</h1>
<h2>${esc(unitSummary.fullTitle)}</h2>
<hr />
${topicsHtml}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subject.code.replace(/[^a-zA-Z0-9]/g, '')}_${unitCode}_Notes.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const unitIndex = subject.units.findIndex((u) => u.code === unitCode);
  const prevUnit = unitIndex > 0 ? subject.units[unitIndex - 1] : undefined;
  const nextUnit =
    unitIndex < subject.units.length - 1 ? subject.units[unitIndex + 1] : undefined;

  const richUnitContent =
    unitCode === 'U1'
      ? null
      : subjectId === 'cs701'
        ? CS701_UNITS[unitCode]
        : subjectId === 'cs702d'
          ? BIG_DATA_UNITS[unitCode]
          : CRYPTO_UNITS[unitCode];

  const jumpToAnchor = (anchor: string) => {
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const completedPct = Math.round((revisedTopics.size / unitSummary.topics.length) * 100);

  return (
    <TopicActionsContext.Provider value={topicActionsValue}>
      {/* Live Reading Progress Bar */}
      <div className="sticky top-16 z-30 h-1 w-full bg-light-surface-container no-print">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sub-header Bar */}
      <div className="border-b border-light-outline-variant bg-light-surface-container-low/80 px-4 sm:px-6 lg:px-8 py-3 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'subject', subjectId })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {subject.code} Dashboard
            </button>
            <span className="text-light-outline">/</span>
            <div className="flex items-center gap-1">
              {subject.units.map((u) => (
                <button
                  key={u.code}
                  type="button"
                  onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: u.code })}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer ${
                    u.code === unitCode
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {u.code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-0.5 rounded-lg bg-light-surface-container border border-light-outline-variant">
              <button
                type="button"
                onClick={() => setReadingMode('full')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  readingMode === 'full'
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Full Theory
              </button>
              <button
                type="button"
                onClick={() => setReadingMode('quick')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  readingMode === 'quick'
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Quick Revision
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'mindmap', subjectId, unitCode })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-primary/12 border border-light-primary/30 hover:bg-light-primary hover:text-light-on-primary text-xs font-semibold text-light-primary transition-colors cursor-pointer"
              title={`Explore ${unitCode} Interactive Mind Map`}
            >
              <Network className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mind Map</span>
            </button>

            <button
              type="button"
              onClick={downloadUnitNotes}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
              title="Download formatted HTML study notes for this unit"
            >
              <Download className="w-3.5 h-3.5 text-light-primary" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-light-primary" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'pyq', subjectId })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant text-xs font-semibold cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PYQs</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Reader Layout */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[240px_1fr_230px] gap-6 px-4 sm:px-6 lg:px-8 pb-28">
        {/* Left Unit & Topic Nav */}
        <aside className="hidden lg:flex flex-col gap-4 py-8 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto pr-2 no-print">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-light-on-surface-variant">
                {subject.code} · {unitCode}
              </span>
              <span className="text-light-primary tabular-nums">
                {revisedTopics.size}/{unitSummary.topics.length} ({completedPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
                style={{ width: `${completedPct}%` }}
              />
            </div>
            {revisedTopics.size > 0 && (
              <button
                type="button"
                onClick={() => onResetUnit(subjectId, unitCode)}
                className="text-[11px] text-light-on-surface-variant hover:text-light-primary underline self-start cursor-pointer"
              >
                Reset unit progress
              </button>
            )}
          </div>

          {/* In-Subject / In-Unit Quick Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={unitSearch}
              onChange={(e) => setUnitSearch(e.target.value)}
              placeholder={`Search ${subject.code} topics...`}
              aria-label={`Search topics in ${subject.code}`}
              className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-xs text-light-on-surface placeholder:text-light-on-surface-variant"
            />
            {unitSearch && (
              <button
                type="button"
                onClick={() => setUnitSearch('')}
                aria-label="Clear topic search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {unitSearch.trim() && (
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-2 flex flex-col gap-1 max-h-64 overflow-y-auto">
              <span className="text-[10px] font-bold uppercase tracking-wider text-light-on-surface-variant px-1.5 py-0.5">
                {subjectSearchMatches.length} matches in {subject.code}
              </span>
              {subjectSearchMatches.length === 0 ? (
                <p className="text-xs text-light-on-surface-variant px-1.5 py-2">
                  No matching topics found.
                </p>
              ) : (
                subjectSearchMatches.map((hit) => (
                  <button
                    key={`${hit.unitCode}-${hit.topicId}`}
                    type="button"
                    onClick={() => {
                      if (hit.unitCode === unitCode) {
                        jumpToAnchor(hit.anchor);
                      } else {
                        onNavigate({
                          page: 'unit',
                          subjectId,
                          unitCode: hit.unitCode,
                          anchor: hit.anchor,
                        });
                      }
                    }}
                    className="text-left px-2 py-1.5 rounded-lg hover:bg-light-surface-container transition-colors cursor-pointer flex flex-col gap-0.5"
                  >
                    <span className="text-[11px] font-semibold text-light-primary truncate">
                      {hit.unitCode} · {hit.shortLabel}
                    </span>
                    {hit.snippet && (
                      <span className="text-[10px] text-light-on-surface-variant line-clamp-2">
                        {hit.snippet}...
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          )}

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-variant px-2 mb-1">
              Syllabus Units &amp; Topics
            </span>
            {subject.units.map((u) => {
              const isCurrent = u.code === unitCode;
              const isExpanded = expandedUnits.has(u.code);
              const uDone = revisedByKey[getProgressKey(subjectId, u.code)]?.size ?? 0;
              return (
                <div key={u.code} className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleExpandUnit(u.code)}
                      aria-label={isExpanded ? `Collapse ${u.code} topics` : `Expand ${u.code} topics`}
                      className="p-1.5 rounded-md text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer shrink-0"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: u.code })}
                      className={`flex-1 min-w-0 flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                      }`}
                    >
                      <span className="truncate">
                        {u.code}: {u.shortTitle}
                      </span>
                      <span className="tabular-nums opacity-80 shrink-0 ml-1">
                        {uDone}/{u.topicCount}
                      </span>
                    </button>
                  </div>
                  {isExpanded && (
                    <ul className="pl-6 pr-1 py-1 flex flex-col gap-0.5 border-l border-light-outline-variant/60 ml-3">
                      {u.topics.map((t) => {
                        const topicDone = revisedByKey[getProgressKey(subjectId, u.code)]?.has(t.id) ?? false;
                        const isActiveHere = isCurrent && t.id === activeTopicId;
                        return (
                          <li key={t.id}>
                            <button
                              type="button"
                              onClick={() => {
                                if (isCurrent) {
                                  jumpToAnchor(t.anchor);
                                } else {
                                  onNavigate({
                                    page: 'unit',
                                    subjectId,
                                    unitCode: u.code,
                                    anchor: t.anchor,
                                  });
                                }
                              }}
                              className={`w-full text-left flex items-center justify-between gap-1.5 px-2 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                                isActiveHere
                                  ? 'bg-light-primary/12 text-light-primary font-semibold'
                                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/60'
                              }`}
                            >
                              <span className="truncate">{t.shortLabel}</span>
                              {topicDone && <CheckCircle2 className="w-3 h-3 text-success shrink-0" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Note Canvas */}
        <main className="min-w-0">
          {/* Mobile Quick Topic Search */}
          <div className="lg:hidden pt-4 pb-2 no-print">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={unitSearch}
                onChange={(e) => setUnitSearch(e.target.value)}
                placeholder={`Search ${subject.code} topics & exam notes...`}
                aria-label={`Search topics in ${subject.code}`}
                className="w-full pl-8 pr-8 py-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-xs text-light-on-surface"
              />
              {unitSearch && (
                <button
                  type="button"
                  onClick={() => setUnitSearch('')}
                  aria-label="Clear mobile topic search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {unitSearch.trim() && (
              <div className="mt-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-2 flex flex-col gap-1 max-h-52 overflow-y-auto">
                {subjectSearchMatches.length === 0 ? (
                  <p className="text-xs text-light-on-surface-variant px-2 py-1.5">
                    No matching topics found.
                  </p>
                ) : (
                  subjectSearchMatches.map((hit) => (
                    <button
                      key={`mob-${hit.unitCode}-${hit.topicId}`}
                      type="button"
                      onClick={() => {
                        setUnitSearch('');
                        if (hit.unitCode === unitCode) {
                          jumpToAnchor(hit.anchor);
                        } else {
                          onNavigate({
                            page: 'unit',
                            subjectId,
                            unitCode: hit.unitCode,
                            anchor: hit.anchor,
                          });
                        }
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg hover:bg-light-surface-container text-xs font-semibold text-light-primary truncate"
                    >
                      {hit.unitCode} · {hit.shortLabel}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {unitCode === 'U1' && subjectId === 'cs701' && (
            <TopicSections
              readingMode={readingMode}
              revisedTopics={revisedTopics}
              onToggleRevise={(tid) => onToggleComplete(subjectId, unitCode, tid)}
            />
          )}
          {unitCode === 'U1' && subjectId === 'cs702d' && (
            <BigDataSections
              readingMode={readingMode}
              revisedTopics={revisedTopics}
              onToggleRevise={(tid) => onToggleComplete(subjectId, unitCode, tid)}
            />
          )}
          {unitCode === 'U1' && subjectId === 'cs703a' && (
            <CryptoSections
              readingMode={readingMode}
              revisedTopics={revisedTopics}
              onToggleRevise={(tid) => onToggleComplete(subjectId, unitCode, tid)}
            />
          )}
          {richUnitContent && (
            <RichUnitRenderer
              subjectId={subjectId}
              unit={richUnitContent}
              readingMode={readingMode}
              revisedTopics={revisedTopics}
              onToggleRevise={(tid) => onToggleComplete(subjectId, unitCode, tid)}
              renderDiagram={renderStudyDiagram}
              prevUnit={prevUnit ? { code: prevUnit.code, shortTitle: prevUnit.shortTitle } : undefined}
              nextUnit={nextUnit ? { code: nextUnit.code, shortTitle: nextUnit.shortTitle } : undefined}
              onSelectUnit={(c) => onNavigate({ page: 'unit', subjectId, unitCode: c })}
            />
          )}

          {unitCode === 'U1' && nextUnit && (
            <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin pb-6 no-print">
              <div className="pt-6 border-t border-light-outline-variant flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'unit', subjectId, unitCode: nextUnit.code })}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 cursor-pointer"
                >
                  <span>
                    Next: {nextUnit.code} · {nextUnit.shortTitle}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Right Sticky Table of Contents */}
        <aside className="hidden lg:flex flex-col gap-3 py-8 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto pl-2 no-print">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-variant px-2">
            Table of Contents
          </span>
          <ul className="flex flex-col gap-1 border-l border-light-outline-variant pl-2">
            {unitSummary.topics.map((topic) => {
              const isActive = topic.id === activeTopicId;
              const isDone = revisedTopics.has(topic.id);
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    onClick={() => jumpToAnchor(topic.anchor)}
                    className={`w-full text-left flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-light-primary/12 text-light-primary font-semibold'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="truncate">{topic.shortLabel}</span>
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>

      {/* Floating Reading Toolbar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-3 no-print max-w-[95vw]">
        <div className="glass-surface border border-light-outline-variant rounded-2xl shadow-2xl px-3 py-2 flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
          <button
            type="button"
            disabled={!prevTopic}
            onClick={() => prevTopic && jumpToAnchor(prevTopic.anchor)}
            title="Previous topic"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <span className="text-xs font-mono font-semibold text-light-primary px-2 whitespace-nowrap">
            {activeTopic.id}
          </span>

          <button
            type="button"
            disabled={!nextTopic}
            onClick={() => nextTopic && jumpToAnchor(nextTopic.anchor)}
            title="Next topic"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-light-outline-variant mx-1 shrink-0" />

          <button
            type="button"
            onClick={() =>
              onToggleBookmark({
                id: bookmarkIdFor(activeTopic.id),
                kind: 'topic',
                subjectId,
                unitCode,
                anchor: activeTopic.anchor,
                title: activeTopic.title,
                subtitle: `${subject.code} · ${unitCode} (${activeTopic.shortLabel})`,
              })
            }
            aria-pressed={isBookmarked(bookmarkIdFor(activeTopic.id))}
            title="Bookmark active topic"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 ${
              isBookmarked(bookmarkIdFor(activeTopic.id))
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'hover:bg-light-surface-container text-light-on-surface'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${
                isBookmarked(bookmarkIdFor(activeTopic.id)) ? 'fill-current' : ''
              }`}
            />
            <span className="hidden md:inline">Bookmark</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(subjectId, unitCode, activeTopic.id)}
            aria-pressed={revisedTopics.has(activeTopic.id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 ${
              revisedTopics.has(activeTopic.id)
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'hover:bg-light-surface-container text-light-on-surface'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {revisedTopics.has(activeTopic.id) ? 'Completed' : 'Complete'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              copyTopicText(activeTopic.id);
              setFloatingCopied(true);
              setTimeout(() => setFloatingCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer shrink-0"
          >
            {floatingCopied ? (
              <Check className="w-3.5 h-3.5 text-success" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">{floatingCopied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title="Print notes"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </TopicActionsContext.Provider>
  );
}
