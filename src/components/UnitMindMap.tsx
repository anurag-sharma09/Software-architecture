import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  BookOpen,
  ChevronsDownUp,
  ChevronsUpDown,
  Eye,
  GitBranch,
  Layers,
  Maximize2,
  Minimize2,
  Network,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
  Maximize,
} from 'lucide-react';
import {
  buildUnitMindMap,
  type MindMapConceptNode,
  type MindMapTier,
} from '../data/mindmaps/buildUnitMindMap';
import type { SubjectId, UnitCode } from '../data/syllabusData';
import { renderStudyDiagram } from './DiagramRegistry';
import type { AppRoute } from './Navbar';

const BRANCH_PALETTE = [
  { border: '#3B82F6', bg: 'rgba(59, 130, 246, 0.14)', pill: '#2563EB', text: '#60A5FA' },
  { border: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.14)', pill: '#7C3AED', text: '#A78BFA' },
  { border: '#06B6D4', bg: 'rgba(6, 182, 212, 0.14)', pill: '#0891B2', text: '#22D3EE' },
  { border: '#10B981', bg: 'rgba(16, 185, 129, 0.14)', pill: '#059669', text: '#34D399' },
  { border: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)', pill: '#D97706', text: '#FBBF24' },
  { border: '#EC4899', bg: 'rgba(236, 72, 153, 0.14)', pill: '#DB2777', text: '#F472B6' },
  { border: '#6366F1', bg: 'rgba(99, 102, 241, 0.14)', pill: '#4F46E5', text: '#818CF8' },
];

interface FlowNodePayload extends Record<string, unknown> {
  concept: MindMapConceptNode;
  side: 'center' | 'left' | 'right';
  isExpanded: boolean;
  hasChildren: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  dimmed: boolean;
  onToggleExpand: (id: string) => void;
}

type MindMapFlowNode = Node<FlowNodePayload, 'conceptNode'>;

const ConceptFlowNode = memo(function ConceptFlowNode({ data }: NodeProps<MindMapFlowNode>) {
  const { concept, side, isExpanded, hasChildren, isSelected, isHighlighted, dimmed, onToggleExpand } =
    data;
  const palette = BRANCH_PALETTE[concept.branchIndex % BRANCH_PALETTE.length];

  const handleCls = '!w-2 !h-2 !border-0 !bg-transparent';

  if (concept.tier === 'central') {
    return (
      <div
        className={`relative rounded-2xl px-5 py-4 min-w-[220px] max-w-[260px] text-center bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-xl border-2 transition-all ${
          isSelected ? 'border-amber-300 ring-4 ring-blue-500/30' : 'border-blue-300/60'
        }`}
      >
        <Handle type="source" position={Position.Right} id="r-out" className={handleCls} />
        <Handle type="source" position={Position.Left} id="l-out" className={handleCls} />
        <div className="text-[10px] font-mono uppercase tracking-wider text-blue-100">
          Central Unit Hub
        </div>
        <div className="font-headline font-bold text-base mt-0.5 leading-snug">{concept.label}</div>
        {concept.sublabel && (
          <div className="text-xs text-blue-100/90 mt-1 line-clamp-2">{concept.sublabel}</div>
        )}
      </div>
    );
  }

  const tierStyles: Record<Exclude<MindMapTier, 'central'>, string> = {
    primary: 'min-w-[210px] max-w-[250px] px-3.5 py-2.5 rounded-xl font-semibold shadow-md',
    secondary: 'min-w-[185px] max-w-[225px] px-3 py-2 rounded-lg font-medium shadow-sm',
    tertiary: 'min-w-[175px] max-w-[220px] px-2.5 py-1.5 rounded-lg text-xs',
  };

  return (
    <div
      style={{
        borderColor: isHighlighted ? '#F59E0B' : isSelected ? '#60A5FA' : palette.border,
        backgroundColor: concept.tier === 'primary' ? palette.bg : 'var(--surface-card)',
        opacity: dimmed ? 0.34 : 1,
      }}
      className={`relative border transition-all cursor-pointer select-none ${
        tierStyles[concept.tier]
      } ${isSelected ? 'ring-2 ring-blue-500/50 scale-[1.02]' : ''} ${
        isHighlighted ? 'ring-2 ring-amber-400/70' : ''
      }`}
    >
      <Handle
        type="target"
        position={side === 'left' ? Position.Right : Position.Left}
        id={side === 'left' ? 'r-in' : 'l-in'}
        className={handleCls}
      />
      <Handle
        type="source"
        position={side === 'left' ? Position.Left : Position.Right}
        id={side === 'left' ? 'l-out' : 'r-out'}
        className={handleCls}
      />

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            {concept.tier === 'primary' && (
              <span
                style={{ backgroundColor: palette.pill }}
                className="w-2 h-2 rounded-full shrink-0"
              />
            )}
            <span className="text-[10px] font-mono uppercase tracking-wider text-light-on-surface-variant">
              {concept.tier === 'primary'
                ? 'Topic'
                : concept.tier === 'secondary'
                  ? 'Subtopic'
                  : 'Concept'}
            </span>
            {concept.isExamImportant && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[9px] font-bold">
                <Sparkles className="w-2.5 h-2.5" />
                {concept.pyqBadge ? 'PYQ' : 'Exam'}
              </span>
            )}
          </div>
          <div className="text-light-on-surface leading-snug text-xs sm:text-[13px]">
            {concept.label}
          </div>
          {concept.sublabel && concept.tier !== 'primary' && (
            <div className="text-[10px] text-light-on-surface-variant mt-0.5 truncate">
              {concept.sublabel}
            </div>
          )}
        </div>

        {hasChildren && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(concept.id);
            }}
            aria-label={isExpanded ? `Collapse ${concept.label}` : `Expand ${concept.label}`}
            title={isExpanded ? 'Collapse branch' : 'Expand branch'}
            className="mt-0.5 w-6 h-6 rounded-md bg-light-surface-container border border-light-outline-variant hover:border-light-primary text-light-on-surface inline-flex items-center justify-center text-xs font-bold shrink-0 cursor-pointer"
          >
            {isExpanded ? '−' : '+'}
          </button>
        )}
      </div>
    </div>
  );
});

const NODE_TYPES = {
  conceptNode: ConceptFlowNode,
};

function MindMapCanvasInner({
  subjectId,
  unitCode,
  heightClass = 'h-[620px]',
  onNavigate,
}: {
  subjectId: SubjectId;
  unitCode: UnitCode;
  heightClass?: string;
  onNavigate: (route: AppRoute) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  const mapData = useMemo(() => buildUnitMindMap(subjectId, unitCode), [subjectId, unitCode]);

  const nodeById = useMemo(() => {
    const m = new Map<string, MindMapConceptNode>();
    for (const n of mapData.nodes) m.set(n.id, n);
    return m;
  }, [mapData.nodes]);

  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [manualPositions, setManualPositions] = useState<Record<string, { x: number; y: number }>>(
    {},
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightExamOnly, setHighlightExamOnly] = useState(false);
  const [showCrossLinks, setShowCrossLinks] = useState(true);
  const [showDiagramPreview, setShowDiagramPreview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset expand state when subject/unit changes: Central expanded + first Primary topic expanded
  useEffect(() => {
    const central = mapData.nodes.find((n) => n.tier === 'central');
    const firstPrimary = mapData.nodes.find((n) => n.tier === 'primary');
    const initial = new Set<string>();
    if (central) initial.add(central.id);
    if (firstPrimary) initial.add(firstPrimary.id);
    setExpandedIds(initial);
    setManualPositions({});
    setSelectedNodeId(central?.id ?? null);
    setSearchQuery('');
    setShowDiagramPreview(false);
    setTimeout(() => fitView({ padding: 0.2, duration: 250 }), 80);
  }, [mapData, fitView]);

  const toggleExpand = useCallback((nodeId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    const next = new Set<string>();
    for (const n of mapData.nodes) {
      if (n.childrenIds.length > 0) next.add(n.id);
    }
    setExpandedIds(next);
    setTimeout(() => fitView({ padding: 0.16, duration: 300 }), 80);
  }, [fitView, mapData.nodes]);

  const collapseToTopics = useCallback(() => {
    const central = mapData.nodes.find((n) => n.tier === 'central');
    setExpandedIds(central ? new Set([central.id]) : new Set());
    setTimeout(() => fitView({ padding: 0.22, duration: 300 }), 80);
  }, [fitView, mapData.nodes]);

  // Search matching + auto-expand ancestors
  const searchMatchIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set<string>();
    const matches = new Set<string>();
    for (const n of mapData.nodes) {
      const text = `${n.label} ${n.sublabel ?? ''} ${n.summary} ${n.details.join(' ')} ${
        n.formula ?? ''
      }`.toLowerCase();
      if (text.includes(q)) {
        matches.add(n.id);
      }
    }
    return matches;
  }, [mapData.nodes, searchQuery]);

  useEffect(() => {
    if (searchMatchIds.size === 0) return;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      for (const id of searchMatchIds) {
        let cur = nodeById.get(id)?.parentId;
        while (cur) {
          next.add(cur);
          cur = nodeById.get(cur)?.parentId;
        }
      }
      return next;
    });
    const firstMatch = Array.from(searchMatchIds)[0];
    if (firstMatch) {
      setSelectedNodeId(firstMatch);
      setTimeout(() => fitView({ padding: 0.25, duration: 350 }), 100);
    }
  }, [fitView, nodeById, searchMatchIds]);

  // Bilateral clean tree layout
  const { flowNodes, flowEdges } = useMemo(() => {
    const central = mapData.nodes.find((n) => n.tier === 'central');
    const primaries = mapData.nodes.filter((n) => n.tier === 'primary');
    if (!central) return { flowNodes: [] as MindMapFlowNode[], flowEdges: [] as Edge[] };

    const splitIdx = Math.ceil(primaries.length / 2);
    const rightPrimaries = primaries.slice(0, splitIdx);
    const leftPrimaries = primaries.slice(splitIdx);

    const visibleChildrenOf = (nodeId: string): MindMapConceptNode[] => {
      if (!expandedIds.has(nodeId)) return [];
      const n = nodeById.get(nodeId);
      if (!n) return [];
      return n.childrenIds.map((cid) => nodeById.get(cid)).filter(Boolean) as MindMapConceptNode[];
    };

    const UNIT_HEIGHT = 76;
    const subtreeHeight = (nodeId: string): number => {
      const kids = visibleChildrenOf(nodeId);
      if (kids.length === 0) return UNIT_HEIGHT;
      return Math.max(
        UNIT_HEIGHT,
        kids.reduce((acc, k) => acc + subtreeHeight(k.id), 0) + (kids.length - 1) * 14,
      );
    };

    const computedPositions = new Map<string, { x: number; y: number; side: 'center' | 'left' | 'right' }>();
    const visibleSet = new Set<string>([central.id]);

    const placeSide = (list: MindMapConceptNode[], side: 'left' | 'right') => {
      if (list.length === 0) return;
      const totalH = list.reduce((sum, p) => sum + subtreeHeight(p.id), 0) + (list.length - 1) * 28;
      let cursorY = -totalH / 2;
      const dir = side === 'right' ? 1 : -1;

      for (const p of list) {
        visibleSet.add(p.id);
        const pH = subtreeHeight(p.id);
        const pCenterY = cursorY + pH / 2;
        computedPositions.set(p.id, { x: dir * 340, y: pCenterY, side });

        const secList = visibleChildrenOf(p.id);
        let secCursor = pCenterY - pH / 2;
        for (const sec of secList) {
          visibleSet.add(sec.id);
          const sH = subtreeHeight(sec.id);
          const sCenterY = secCursor + sH / 2;
          computedPositions.set(sec.id, { x: dir * 670, y: sCenterY, side });

          const terList = visibleChildrenOf(sec.id);
          let terCursor = sCenterY - sH / 2;
          for (const ter of terList) {
            visibleSet.add(ter.id);
            const tCenterY = terCursor + UNIT_HEIGHT / 2;
            computedPositions.set(ter.id, { x: dir * 990, y: tCenterY, side });
            terCursor += UNIT_HEIGHT + 14;
          }

          secCursor += sH + 14;
        }
        cursorY += pH + 28;
      }
    };

    computedPositions.set(central.id, { x: 0, y: 0, side: 'center' });
    placeSide(rightPrimaries, 'right');
    placeSide(leftPrimaries, 'left');

    const nodesOut: MindMapFlowNode[] = [];
    for (const id of visibleSet) {
      const concept = nodeById.get(id);
      const pos = computedPositions.get(id);
      if (!concept || !pos) continue;
      const finalPos = manualPositions[id] ?? { x: pos.x, y: pos.y };
      const isHighlighted =
        searchMatchIds.has(id) || (highlightExamOnly && concept.isExamImportant);
      const dimmed =
        (searchMatchIds.size > 0 && !searchMatchIds.has(id)) ||
        (highlightExamOnly && !concept.isExamImportant && concept.tier !== 'central');

      nodesOut.push({
        id,
        type: 'conceptNode',
        position: finalPos,
        data: {
          concept,
          side: pos.side,
          isExpanded: expandedIds.has(id),
          hasChildren: concept.childrenIds.length > 0,
          isSelected: selectedNodeId === id,
          isHighlighted,
          dimmed,
          onToggleExpand: toggleExpand,
        },
      });
    }

    const edgesOut: Edge[] = [];
    for (const e of mapData.edges) {
      if (!visibleSet.has(e.source) || !visibleSet.has(e.target)) continue;
      if (e.kind === 'cross' && !showCrossLinks) continue;

      const targetConcept = nodeById.get(e.target);
      const targetPos = computedPositions.get(e.target);
      const sourcePos = computedPositions.get(e.source);
      const palette =
        BRANCH_PALETTE[(targetConcept?.branchIndex ?? 0) % BRANCH_PALETTE.length];

      if (e.kind === 'cross') {
        edgesOut.push({
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: sourcePos?.side === 'left' ? 'l-out' : 'r-out',
          targetHandle: targetPos?.side === 'left' ? 'r-in' : 'l-in',
          type: 'default',
          animated: true,
          label: 'Related',
          labelStyle: { fontSize: 10, fill: '#A78BFA', fontWeight: 600 },
          labelBgStyle: { fill: 'var(--surface-card)', fillOpacity: 0.9 },
          style: {
            stroke: '#8B5CF6',
            strokeWidth: 1.5,
            strokeDasharray: '5 4',
          },
        });
      } else {
        edgesOut.push({
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: targetPos?.side === 'left' ? 'l-out' : 'r-out',
          targetHandle: targetPos?.side === 'left' ? 'r-in' : 'l-in',
          type: 'default',
          style: {
            stroke: palette.border,
            strokeWidth: targetConcept?.tier === 'primary' ? 2.4 : 1.7,
            opacity: 0.85,
          },
        });
      }
    }

    return { flowNodes: nodesOut, flowEdges: edgesOut };
  }, [
    expandedIds,
    highlightExamOnly,
    manualPositions,
    mapData.edges,
    mapData.nodes,
    nodeById,
    searchMatchIds,
    selectedNodeId,
    showCrossLinks,
    toggleExpand,
  ]);

  const selectedNode = useMemo(
    () => (selectedNodeId ? nodeById.get(selectedNodeId) ?? null : null),
    [nodeById, selectedNodeId],
  );

  const toggleFullscreen = () => {
    if (!isFullscreen && wrapperRef.current?.requestFullscreen) {
      wrapperRef.current.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen((prev) => !prev);
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col shadow-xl ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen w-screen' : heightClass
      }`}
    >
      {/* Top Interactive Toolbar */}
      <div className="border-b border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center shrink-0">
            <Network className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-light-on-surface truncate">
              {mapData.subjectCode} · {mapData.unitCode} Knowledge Graph
            </div>
            <div className="text-[11px] text-light-on-surface-variant truncate">
              {mapData.nodes.length} Concept Nodes · Click any node to inspect &amp; open notes
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Mind Map Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find concept in map..."
              aria-label="Search inside mind map"
              className="pl-8 pr-7 py-1.5 w-44 sm:w-52 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant focus:border-light-primary focus:outline-none text-xs text-light-on-surface"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear mind map search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setHighlightExamOnly((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              highlightExamOnly
                ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
            }`}
            title="Highlight important exam and PYQ topics"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Exam Focus</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCrossLinks((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              showCrossLinks
                ? 'bg-violet-500/15 text-violet-400 border-violet-500/40'
                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
            }`}
            title="Toggle related concept connections"
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Links</span>
          </button>

          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
            title="Expand all branches"
          >
            <ChevronsUpDown className="w-3.5 h-3.5 text-light-primary" />
            <span className="hidden sm:inline">Expand All</span>
          </button>

          <button
            type="button"
            onClick={collapseToTopics}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
            title="Collapse to main topics"
          >
            <ChevronsDownUp className="w-3.5 h-3.5 text-light-primary" />
            <span className="hidden sm:inline">Collapse</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setManualPositions({});
              setTimeout(() => fitView({ padding: 0.2, duration: 280 }), 50);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
            title="Reset node positions & center view"
          >
            <RotateCcw className="w-3.5 h-3.5 text-light-primary" />
            <span className="hidden lg:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen mode'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen mode'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Canvas + Inspector Split */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row relative">
        <div className="flex-1 min-h-[360px] relative">
          <ReactFlow
            nodes={flowNodes}
            edges={flowEdges}
            nodeTypes={NODE_TYPES}
            onNodeClick={(_evt, node) => {
              setSelectedNodeId(node.id);
              setShowDiagramPreview(false);
            }}
            onNodeDragStop={(_evt, node) => {
              setManualPositions((prev) => ({
                ...prev,
                [node.id]: { x: node.position.x, y: node.position.y },
              }));
            }}
            fitView
            minZoom={0.22}
            maxZoom={1.9}
            panOnDrag
            nodesDraggable
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1.2}
              color="var(--border-color)"
            />
            <MiniMap
              pannable
              zoomable
              nodeStrokeWidth={2}
              className="!bg-light-surface-container-low !border !border-light-outline-variant !rounded-xl"
            />
          </ReactFlow>

          {/* Zoom Controls Overlay */}
          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-1 shadow-lg">
            <button
              type="button"
              onClick={() => zoomIn({ duration: 200 })}
              className="p-1.5 rounded-lg hover:bg-light-surface-container text-light-on-surface cursor-pointer"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => zoomOut({ duration: 200 })}
              className="p-1.5 rounded-lg hover:bg-light-surface-container text-light-on-surface cursor-pointer"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => fitView({ padding: 0.2, duration: 250 })}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-light-surface-container text-xs font-semibold text-light-on-surface cursor-pointer"
              title="Fit mind map to screen"
            >
              <Maximize className="w-3.5 h-3.5 text-light-primary" />
              <span>Fit</span>
            </button>
          </div>

          {/* Clear Legend Overlay */}
          <div className="hidden sm:flex absolute top-3 left-3 z-10 flex-wrap items-center gap-2 rounded-xl bg-light-surface-container-lowest/92 border border-light-outline-variant px-3 py-1.5 text-[11px] text-light-on-surface-variant shadow-sm backdrop-blur-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-light-on-surface">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-600" />
              Unit Hub
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              Main Topic
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded border border-violet-400" />
              Subtopic / Concept
            </span>
            <span className="inline-flex items-center gap-1 text-amber-400">
              <Sparkles className="w-3 h-3" />
              Exam / PYQ
            </span>
            <span className="inline-flex items-center gap-1 text-violet-400">
              --- Related Link
            </span>
          </div>
        </div>

        {/* Selected Node Inspector Drawer */}
        {selectedNode && (
          <aside className="w-full lg:w-[340px] border-t lg:border-t-0 lg:border-l border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-3 overflow-y-auto max-h-[280px] lg:max-h-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-light-primary/15 text-light-primary border border-light-primary/30">
                  {selectedNode.tier}
                </span>
                {selectedNode.isExamImportant && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    <Sparkles className="w-2.5 h-2.5" />
                    {selectedNode.pyqBadge ? 'PYQ Relevant' : 'High-Yield Concept'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedNodeId(null)}
                aria-label="Close inspector"
                className="p-1 rounded-md hover:bg-light-surface-container text-light-on-surface-variant cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="font-headline text-base font-bold text-light-on-surface leading-snug">
                {selectedNode.label}
              </h3>
              {selectedNode.pyqBadge && (
                <p className="text-[11px] font-semibold text-amber-400 mt-1">
                  Exam Link: {selectedNode.pyqBadge}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm text-light-on-surface leading-relaxed">
              {selectedNode.summary}
            </p>

            {selectedNode.formula && (
              <pre className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-2.5 text-xs font-mono text-light-primary overflow-x-auto whitespace-pre-wrap">
                {selectedNode.formula}
              </pre>
            )}

            {selectedNode.details.length > 0 && (
              <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-3 flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-light-on-surface-variant">
                  Key Explanation Points
                </span>
                <ul className="list-disc pl-4 flex flex-col gap-1.5 text-xs text-light-on-surface-variant">
                  {selectedNode.details.slice(0, 6).map((item, idx) => (
                    <li key={idx} className="leading-relaxed whitespace-pre-wrap">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedNode.diagramId && (
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setShowDiagramPreview((p) => !p)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant text-xs font-semibold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showDiagramPreview ? 'Hide Interactive Diagram' : 'Preview Related Diagram'}</span>
                </button>
                {showDiagramPreview && (
                  <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-2 overflow-x-auto">
                    {renderStudyDiagram(selectedNode.diagramId)}
                  </div>
                )}
              </div>
            )}

            <div className="mt-auto pt-2 border-t border-light-outline-variant flex flex-col gap-2">
              {selectedNode.childrenIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => toggleExpand(selectedNode.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-on-surface cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-light-primary" />
                  <span>
                    {expandedIds.has(selectedNode.id)
                      ? `Collapse Branch (${selectedNode.childrenIds.length})`
                      : `Expand Branch (${selectedNode.childrenIds.length})`}
                  </span>
                </button>
              )}

              {selectedNode.topicAnchor && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'unit',
                      subjectId,
                      unitCode,
                      anchor: selectedNode.topicAnchor,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Complete Topic Notes</span>
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

export interface UnitMindMapProps {
  subjectId: SubjectId;
  unitCode: UnitCode;
  heightClass?: string;
  onNavigate: (route: AppRoute) => void;
}

export function UnitMindMap(props: UnitMindMapProps) {
  return (
    <ReactFlowProvider>
      <MindMapCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
