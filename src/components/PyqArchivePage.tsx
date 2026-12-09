import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  FileText,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { getRepeatedPyqTags, PYQ_BANKS } from '../data/catalogHelpers';
import { SUBJECT_LIST, SUBJECTS, type PyqItem, type SubjectId } from '../data/syllabusData';
import { getProgressKey, type BookmarkItem } from '../hooks/useLearningStore';

interface PyqArchivePageProps {
  initialSubject?: SubjectId | 'all';
  initialCategory?: string;
  initialAnchor?: string;
  revisedByKey: Record<string, Set<string>>;
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  onTogglePracticed: (subjectId: SubjectId, questionId: string) => void;
  onRecordVisit: (visit: {
    key: string;
    subjectId: SubjectId;
    view: 'PYQ';
    title: string;
    subtitle: string;
  }) => void;
}

interface TaggedPyq extends PyqItem {
  subjectId: SubjectId;
  subjectCode: string;
  repeatedTag?: string;
}

export function PyqArchivePage({
  initialSubject = 'all',
  initialCategory = 'All',
  initialAnchor,
  revisedByKey,
  isBookmarked,
  onToggleBookmark,
  onTogglePracticed,
  onRecordVisit,
}: PyqArchivePageProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>(initialSubject);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (initialAnchor) initial.add(initialAnchor);
    return initial;
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);

  useEffect(() => {
    setSelectedSubject(initialSubject);
    setSelectedCategory(initialCategory);
  }, [initialSubject, initialCategory]);

  useEffect(() => {
    if (initialAnchor) {
      setExpandedIds((prev) => new Set(prev).add(initialAnchor));
      const timer = setTimeout(() => {
        const el = document.getElementById(initialAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [initialAnchor]);

  useEffect(() => {
    if (selectedSubject !== 'all') {
      onRecordVisit({
        key: `${selectedSubject}:PYQ`,
        subjectId: selectedSubject,
        view: 'PYQ',
        title: `${SUBJECTS[selectedSubject].code} Solved PYQ Archive`,
        subtitle: `${PYQ_BANKS[selectedSubject].items.length} solved questions`,
      });
    }
  }, [selectedSubject, onRecordVisit]);

  const allItems = useMemo<TaggedPyq[]>(() => {
    const list: TaggedPyq[] = [];
    for (const sub of SUBJECT_LIST) {
      if (selectedSubject !== 'all' && sub.id !== selectedSubject) continue;
      const bank = PYQ_BANKS[sub.id];
      const repeated = getRepeatedPyqTags(bank);
      for (const item of bank.items) {
        list.push({
          ...item,
          subjectId: sub.id,
          subjectCode: sub.code,
          repeatedTag: repeated.get(item.id),
        });
      }
    }
    return list;
  }, [selectedSubject]);

  const categories = useMemo(() => {
    if (selectedSubject === 'all') {
      return Array.from(new Set(allItems.map((i) => i.category)));
    }
    return PYQ_BANKS[selectedSubject].categories;
  }, [allItems, selectedSubject]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (onlyRepeated && !item.repeatedTag) return false;
      if (!q) return true;
      const hay = [
        item.subjectCode,
        item.label,
        item.question,
        item.intro ?? '',
        item.code ?? '',
        item.diagramHint ?? '',
        item.conclusion ?? '',
        ...(item.points ?? []).map((p) => `${p.lead} ${p.text}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allItems, onlyRepeated, searchQuery, selectedCategory]);

  // Expand top 4 by default when switching subject if nothing expanded
  useEffect(() => {
    if (!initialAnchor && filteredItems.length > 0) {
      setExpandedIds(new Set(filteredItems.slice(0, 3).map((i) => i.id)));
    }
  }, [selectedSubject, selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedIds(new Set(filteredItems.map((i) => i.id)));
  const collapseAll = () => setExpandedIds(new Set());

  const copySolution = (item: TaggedPyq) => {
    const lines = [
      `[${item.subjectCode} · ${item.label}] ${item.question}`,
      item.intro ?? '',
      ...(item.points ?? []).map((p) => `- ${p.lead}: ${p.text}`),
      item.code ? `\n${item.code}` : '',
      item.diagramHint ? `Diagram/Flow: ${item.diagramHint}` : '',
      item.conclusion ? `Conclusion: ${item.conclusion}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(lines).catch(() => {});
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const downloadExamSheetHtml = () => {
    const title =
      selectedSubject === 'all'
        ? 'RGPV VII-Sem CSE — All Solved PYQs'
        : `${SUBJECTS[selectedSubject].code} ${SUBJECTS[selectedSubject].shortName} — Solved PYQs`;

    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const bodyHtml = filteredItems
      .map(
        (item, idx) => `
      <section style="margin-bottom:22px;padding-bottom:16px;border-bottom:1px solid #cbd5e1;page-break-inside:avoid;">
        <div style="font-size:11px;font-weight:700;color:#1d4ed8;text-transform:uppercase;">${escapeHtml(item.subjectCode)} · ${escapeHtml(item.label)}</div>
        <h2 style="font-size:16px;margin:4px 0 8px;">${idx + 1}. ${escapeHtml(item.question)}</h2>
        ${item.intro ? `<p style="margin:0 0 8px;">${escapeHtml(item.intro)}</p>` : ''}
        ${
          item.points?.length
            ? `<ul style="margin:0 0 8px;padding-left:20px;">${item.points
                .map((p) => `<li style="margin-bottom:4px;"><strong>${escapeHtml(p.lead)}:</strong> ${escapeHtml(p.text)}</li>`)
                .join('')}</ul>`
            : ''
        }
        ${item.code ? `<pre style="background:#f1f5f9;padding:10px;border-radius:6px;overflow-x:auto;font-size:12px;">${escapeHtml(item.code)}</pre>` : ''}
        ${item.diagramHint ? `<p style="background:#fef3c7;padding:8px;border-radius:6px;font-size:13px;"><strong>Exam Sketch / Flow:</strong> ${escapeHtml(item.diagramHint)}</p>` : ''}
        ${item.conclusion ? `<p style="font-size:13px;color:#475569;"><strong>Conclusion:</strong> ${escapeHtml(item.conclusion)}</p>` : ''}
      </section>`,
      )
      .join('');

    const htmlDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:840px;margin:32px auto;padding:0 20px;color:#0f172a;line-height:1.55;}</style>
</head>
<body>
<h1 style="margin-bottom:4px;">${escapeHtml(title)}</h1>
<p style="color:#475569;margin-top:0;margin-bottom:24px;">RGPV Bhopal VII-Sem CSE · ${filteredItems.length} Questions (${escapeHtml(selectedCategory)})</p>
${bodyHtml}
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedSubject === 'all' ? 'rgpv-vii-sem' : selectedSubject}-pyq-archive.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-7">
      {/* Header */}
      <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-light-primary text-light-on-primary">
              DIGITAL EXAM ARCHIVE
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-light-secondary-container text-light-on-secondary-container tabular-nums">
              {filteredItems.length} of {allItems.length} Questions Shown
            </span>
          </div>
          <h1 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface">
            Previous Year Question Papers &amp; Solutions
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant">
            Subject-wise, year-wise, and unit-wise solved RGPV examination archive with repeated-topic highlights, expandable solutions, printable PDF preview, and practice tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
          <button
            type="button"
            onClick={() => setPdfPreviewOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-sm font-semibold text-light-on-surface cursor-pointer"
          >
            <Eye className="w-4 h-4 text-light-primary" />
            <span>PDF Preview</span>
          </button>
          <button
            type="button"
            onClick={downloadExamSheetHtml}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-sm font-semibold text-light-on-surface cursor-pointer"
          >
            <Download className="w-4 h-4 text-light-secondary" />
            <span>Download Sheet</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Subject Switcher */}
      <div className="flex flex-col gap-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSubject('all');
              setSelectedCategory('All');
            }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              selectedSubject === 'all'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
            }`}
          >
            All Subjects ({Object.values(PYQ_BANKS).reduce((s, b) => s + b.items.length, 0)})
          </button>
          {SUBJECT_LIST.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => {
                setSelectedSubject(sub.id);
                setSelectedCategory('All');
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                selectedSubject === sub.id
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {sub.code} · {sub.shortName} ({PYQ_BANKS[sub.id].items.length})
            </button>
          ))}
        </div>

        {/* Category (Year / Unit) Pills + Repeated Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-light-secondary text-white border-light-secondary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              All Units / Years
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-light-secondary text-white border-light-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyRepeated((p) => !p)}
              aria-pressed={onlyRepeated}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                onlyRepeated
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Repeated Only</span>
            </button>
            <button
              type="button"
              onClick={expandAll}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions, theorems, commands, RSA, HDFS, ATAM..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-sm text-light-on-surface"
          />
        </div>
      </div>

      {/* Question Cards */}
      <div className="flex flex-col gap-4">
        {filteredItems.length === 0 ? (
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-10 text-center text-sm text-light-on-surface-variant">
            No PYQ questions match your current filters.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = expandedIds.has(item.id);
            const practiced =
              revisedByKey[getProgressKey(item.subjectId, 'PYQ')]?.has(item.id) ?? false;
            const bmId = `pyq:${item.subjectId}:${item.id}`;
            const saved = isBookmarked(bmId);

            return (
              <article
                key={item.id}
                id={item.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-light-primary/12 text-light-primary font-mono text-[11px] font-bold">
                        {item.subjectCode}
                      </span>
                      <span className="font-mono text-xs font-semibold text-light-secondary">
                        {item.label}
                      </span>
                      {item.repeatedTag && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          {item.repeatedTag}
                        </span>
                      )}
                    </div>
                    <h2 className="font-headline text-base sm:text-lg font-bold text-light-on-surface">
                      {item.question}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0 no-print">
                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmark({
                          id: bmId,
                          kind: 'pyq',
                          subjectId: item.subjectId,
                          anchor: item.id,
                          pyqCategory: item.category,
                          title: item.question,
                          subtitle: `${item.subjectCode} · ${item.label}`,
                        })
                      }
                      aria-pressed={saved}
                      title="Bookmark question"
                      className={`p-2 rounded-lg border text-xs cursor-pointer ${
                        saved
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary/40'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => copySolution(item)}
                      title="Copy question & answer"
                      className="p-2 rounded-lg border bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-success" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onTogglePracticed(item.subjectId, item.id)}
                      aria-pressed={practiced}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                        practiced
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{practiced ? 'Practiced' : 'Mark Practiced'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary text-xs font-semibold cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Answer' : 'View Answer'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-3">
                    {item.intro && (
                      <p className="text-sm sm:text-base text-light-on-surface leading-relaxed">
                        {item.intro}
                      </p>
                    )}

                    {item.points && item.points.length > 0 && (
                      <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm sm:text-base text-light-on-surface">
                        {item.points.map((pt, idx) => (
                          <li key={`${item.id}-pt-${idx}`}>
                            <strong>{pt.lead}:</strong> {pt.text}
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.code && (
                      <pre className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3.5 overflow-x-auto font-mono text-xs sm:text-sm text-light-on-surface leading-relaxed">
                        <code>{item.code}</code>
                      </pre>
                    )}

                    {item.diagramHint && (
                      <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant px-3.5 py-2.5 text-xs sm:text-sm">
                        <strong>Exam Sketch / Flow:</strong> {item.diagramHint}
                      </div>
                    )}

                    {item.conclusion && (
                      <p className="text-xs sm:text-sm text-light-on-surface-variant">
                        <strong>Conclusion:</strong> {item.conclusion}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* PDF / Printable Paper Preview Modal */}
      {pdfPreviewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPdfPreviewOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Printable PDF preview"
        >
          <div
            className="w-full max-w-4xl max-h-[88vh] rounded-2xl bg-white text-slate-900 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-700" />
                <div>
                  <h2 className="font-headline font-bold text-base text-slate-900">
                    Exam Paper Sheet Preview ({filteredItems.length} Questions)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Click Print / Save PDF to export cleanly via browser PDF printer
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={downloadExamSheetHtml}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download HTML
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPdfPreviewOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-700 cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6">
              {filteredItems.map((item, idx) => (
                <div key={`pdf-${item.id}`} className="pb-5 border-b border-slate-200">
                  <div className="text-[11px] font-bold text-blue-700 uppercase">
                    {item.subjectCode} · {item.label}
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">
                    Q{idx + 1}. {item.question}
                  </h3>
                  {item.intro && <p className="text-sm text-slate-700 mt-1.5">{item.intro}</p>}
                  {item.points && (
                    <ul className="list-disc pl-5 mt-2 flex flex-col gap-1 text-sm text-slate-700">
                      {item.points.map((pt, i) => (
                        <li key={i}>
                          <strong>{pt.lead}:</strong> {pt.text}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.code && (
                    <pre className="mt-2 bg-slate-100 border border-slate-200 rounded p-3 text-xs font-mono text-slate-800 overflow-x-auto">
                      {item.code}
                    </pre>
                  )}
                  {item.diagramHint && (
                    <p className="mt-2 bg-amber-50 border border-amber-200 rounded px-3 py-2 text-xs text-amber-900">
                      <strong>Sketch / Flow:</strong> {item.diagramHint}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
