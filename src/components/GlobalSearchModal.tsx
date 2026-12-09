import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, Layers, Network, Search, Sparkles, X } from 'lucide-react';
import { getGlobalSearchIndex, type GlobalSearchResult } from '../data/catalogHelpers';
import type { AppRoute } from './Navbar';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function GlobalSearchModal({ open, onClose, onNavigate }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'All' | GlobalSearchResult['kind']>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(() => getGlobalSearchIndex(), []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setKindFilter('All');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = index.filter((item) => {
      if (kindFilter !== 'All' && item.kind !== kindFilter) {
        return false;
      }
      if (!q) {
        return item.kind === 'Subject' || item.kind === 'Unit';
      }
      return item.searchText.includes(q);
    });
    return list.slice(0, 24);
  }, [index, kindFilter, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, kindFilter]);

  const handleSelect = (item: GlobalSearchResult) => {
    if (item.kind === 'Subject') {
      onNavigate({ page: 'subject', subjectId: item.subjectId });
    } else if (item.kind === 'Unit' && item.unitCode) {
      onNavigate({ page: 'unit', subjectId: item.subjectId, unitCode: item.unitCode });
    } else if (item.kind === 'MindMap' && item.unitCode) {
      onNavigate({ page: 'mindmap', subjectId: item.subjectId, unitCode: item.unitCode });
    } else if (item.kind === 'Topic' && item.unitCode) {
      onNavigate({
        page: 'unit',
        subjectId: item.subjectId,
        unitCode: item.unitCode,
        anchor: item.anchor,
      });
    } else if (item.kind === 'Diagram' && item.unitCode) {
      onNavigate({
        page: 'unit',
        subjectId: item.subjectId,
        unitCode: item.unitCode,
      });
    } else if (item.kind === 'PYQ') {
      onNavigate({
        page: 'pyq',
        subjectId: item.subjectId,
        category: item.pyqCategory ?? 'All',
        anchor: item.anchor,
      });
    }
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        handleSelect(filtered[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex]);

  if (!open) return null;

  const kinds: Array<'All' | GlobalSearchResult['kind']> = [
    'All',
    'Subject',
    'Unit',
    'MindMap',
    'Topic',
    'PYQ',
    'Diagram',
  ];

  const iconFor = (kind: GlobalSearchResult['kind']) => {
    switch (kind) {
      case 'Subject':
        return Sparkles;
      case 'Unit':
        return Layers;
      case 'MindMap':
        return Network;
      case 'PYQ':
        return FileText;
      default:
        return BookOpen;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-light-outline-variant">
          <Search className="w-5 h-5 text-light-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects, units, topics, RSA, HDFS, MapReduce, ATAM, PYQs..."
            className="flex-1 bg-transparent text-sm sm:text-base text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded hover:bg-light-surface-container text-light-on-surface-variant cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 bg-light-surface-container-low border-b border-light-outline-variant">
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                kindFilter === k
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-light-outline-variant/60">
          {filtered.length === 0 ? (
            <div className="py-12 px-6 text-center text-sm text-light-on-surface-variant">
              No results matched &ldquo;{query}&rdquo;. Try keywords like <span className="font-mono text-light-primary">HDFS</span>, <span className="font-mono text-light-primary">RSA</span>, or <span className="font-mono text-light-primary">ATAM</span>.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.kind);
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-light-primary/10' : 'hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-light-surface-container flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-light-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-light-on-surface truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-light-on-surface-variant truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-secondary-container text-light-on-secondary-container shrink-0">
                    {item.kind}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between text-[11px] text-light-on-surface-variant">
          <span>↑↓ Navigate · Enter to open · Esc to close</span>
          <span>{filtered.length} matches</span>
        </div>
      </div>
    </div>
  );
}
