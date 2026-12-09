import { SUBJECT_META } from '../catalogHelpers';
import { SUBJECT_DEPTH } from '../depth';
import { SUBJECTS, type SubjectId, type UnitCode } from '../syllabusData';

export type MindMapTier = 'central' | 'primary' | 'secondary' | 'tertiary';

export interface MindMapConceptNode {
  id: string;
  tier: MindMapTier;
  label: string;
  sublabel?: string;
  topicId?: string;
  topicAnchor?: string;
  branchIndex: number;
  parentId?: string;
  summary: string;
  details: string[];
  formula?: string;
  diagramId?: string;
  isExamImportant: boolean;
  pyqBadge?: string;
  childrenIds: string[];
}

export interface MindMapRelationEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  kind: 'hierarchy' | 'cross';
}

export interface UnitMindMapData {
  subjectId: SubjectId;
  subjectCode: string;
  unitCode: UnitCode;
  unitTitle: string;
  nodes: MindMapConceptNode[];
  edges: MindMapRelationEdge[];
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export function buildUnitMindMap(subjectId: SubjectId, unitCode: UnitCode): UnitMindMapData {
  const subject = SUBJECTS[subjectId];
  const unit = subject.units.find((u) => u.code === unitCode) ?? subject.units[0];
  const meta = SUBJECT_META[subjectId];
  const depthMap = SUBJECT_DEPTH[subjectId] ?? {};

  const nodes: MindMapConceptNode[] = [];
  const edges: MindMapRelationEdge[] = [];
  const nodeMap = new Map<string, MindMapConceptNode>();

  const addNode = (node: MindMapConceptNode) => {
    nodes.push(node);
    nodeMap.set(node.id, node);
    if (node.parentId) {
      const parent = nodeMap.get(node.parentId);
      if (parent && !parent.childrenIds.includes(node.id)) {
        parent.childrenIds.push(node.id);
      }
      edges.push({
        id: `e:${node.parentId}->${node.id}`,
        source: node.parentId,
        target: node.id,
        kind: 'hierarchy',
      });
    }
  };

  const centralId = `central:${subjectId}:${unit.code}`;
  addNode({
    id: centralId,
    tier: 'central',
    label: `${subject.code} · ${unit.code}`,
    sublabel: unit.shortTitle,
    branchIndex: 0,
    summary: unit.fullTitle,
    details: [
      `${subject.fullName} (${subject.code})`,
      `${unit.topics.length} core syllabus topics mapped in this unit.`,
      `Primary Reference: ${subject.textbook}`,
    ],
    isExamImportant: true,
    childrenIds: [],
  });

  const topicPrimaryIdMap = new Map<string, string>();
  const unitTopicIds = new Set(unit.topics.map((t) => t.id));

  unit.topics.forEach((topic, tIdx) => {
    const branchIndex = tIdx % 7;
    const depth = depthMap[topic.id];
    const matchingDiagram = meta.diagrams.find(
      (d) => d.unit === unit.code && d.topicTitle.startsWith(topic.id),
    );
    const pyqRef = depth?.examPrep.longQuestions.find((lq) => lq.pyqRef)?.pyqRef;
    const isExamImportant = Boolean(pyqRef || depth?.formula || matchingDiagram);

    const primaryId = `primary:${topic.id}`;
    topicPrimaryIdMap.set(topic.id, primaryId);

    const introDetails: string[] = [];
    if (depth) {
      introDetails.push(depth.introduction.definition);
      introDetails.push(`Why it matters: ${depth.introduction.importance}`);
      if (depth.examPrep.pointsToRemember[0]) {
        introDetails.push(`Exam Tip: ${depth.examPrep.pointsToRemember[0]}`);
      }
    }

    addNode({
      id: primaryId,
      tier: 'primary',
      label: topic.shortLabel,
      sublabel: matchingDiagram ? 'Includes Diagram' : pyqRef ? 'PYQ Linked' : `Topic ${topic.id}`,
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: centralId,
      summary: depth?.introduction.definition ?? topic.title,
      details: introDetails,
      formula: depth?.formula?.expression,
      diagramId: matchingDiagram?.id,
      isExamImportant,
      pyqBadge: pyqRef,
      childrenIds: [],
    });

    if (!depth) return;

    // 1. Definition & Core Theory
    const defSecId = `sec:${topic.id}:def`;
    addNode({
      id: defSecId,
      tier: 'secondary',
      label: 'Definition & Core',
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: primaryId,
      summary: depth.introduction.definition,
      details: [depth.introduction.importance, depth.introduction.relevance],
      isExamImportant: false,
      childrenIds: [],
    });

    addNode({
      id: `ter:${topic.id}:def:1`,
      tier: 'tertiary',
      label: truncateText(depth.examPrep.keyDefinitions[0] ?? 'Key Definition', 42),
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: defSecId,
      summary: depth.examPrep.keyDefinitions[0] ?? depth.introduction.definition,
      details: depth.examPrep.keyDefinitions,
      isExamImportant: true,
      childrenIds: [],
    });

    if (depth.detailedSections[0]) {
      const firstSec = depth.detailedSections[0];
      addNode({
        id: `ter:${topic.id}:def:2`,
        tier: 'tertiary',
        label: truncateText(firstSec.heading, 42),
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: defSecId,
        summary: firstSec.paragraphs[0] ?? firstSec.heading,
        details: [
          ...firstSec.paragraphs,
          ...(firstSec.bullets?.map((b) => `${b.lead}: ${b.text}`) ?? []),
        ],
        isExamImportant: false,
        childrenIds: [],
      });
    }

    // 2. Working Mechanism & Architecture
    if (depth.workingMechanism || depth.diagram || matchingDiagram) {
      const workSecId = `sec:${topic.id}:work`;
      const workTitle = depth.workingMechanism?.title ?? depth.diagram?.title ?? 'Architecture & Flow';
      addNode({
        id: workSecId,
        tier: 'secondary',
        label: truncateText(workTitle, 32),
        sublabel: matchingDiagram ? 'SVG Visual' : 'Mechanism',
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: primaryId,
        summary: depth.diagram?.explanation ?? `Step-by-step working of ${topic.shortLabel}.`,
        details:
          depth.workingMechanism?.steps.map((s) => `${s.step}: ${s.detail}`) ??
          depth.diagram?.nodes.map((n) => `${n.title}: ${n.note}`) ??
          [],
        diagramId: matchingDiagram?.id,
        isExamImportant: Boolean(matchingDiagram || depth.workingMechanism),
        childrenIds: [],
      });

      if (depth.workingMechanism) {
        depth.workingMechanism.steps.slice(0, 3).forEach((st, idx) => {
          addNode({
            id: `ter:${topic.id}:work:${idx}`,
            tier: 'tertiary',
            label: truncateText(st.step, 40),
            topicId: topic.id,
            topicAnchor: topic.anchor,
            branchIndex,
            parentId: workSecId,
            summary: st.detail,
            details: [st.step, st.detail],
            diagramId: matchingDiagram?.id,
            isExamImportant: false,
            childrenIds: [],
          });
        });
      } else if (depth.diagram) {
        depth.diagram.nodes.slice(0, 3).forEach((nd, idx) => {
          addNode({
            id: `ter:${topic.id}:diag:${idx}`,
            tier: 'tertiary',
            label: truncateText(nd.title, 40),
            sublabel: nd.subtitle,
            topicId: topic.id,
            topicAnchor: topic.anchor,
            branchIndex,
            parentId: workSecId,
            summary: nd.note,
            details: [`Component: ${nd.title} (${nd.subtitle})`, nd.note, depth.diagram!.explanation],
            diagramId: matchingDiagram?.id,
            isExamImportant: false,
            childrenIds: [],
          });
        });
      }
    }

    // 3. Key Types / Characteristics / Bullets
    const charItems =
      depth.characteristics ??
      depth.detailedSections.flatMap((s) => s.bullets?.map((b) => `${b.lead} — ${b.text}`) ?? []);
    if (charItems.length > 0) {
      const charSecId = `sec:${topic.id}:char`;
      addNode({
        id: charSecId,
        tier: 'secondary',
        label: depth.characteristics ? 'Characteristics & Types' : 'Key Components',
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: primaryId,
        summary: `Core properties and building blocks for ${topic.shortLabel}.`,
        details: charItems.slice(0, 5),
        isExamImportant: false,
        childrenIds: [],
      });

      charItems.slice(0, 3).forEach((item, idx) => {
        const shortHeading = item.split(/[:—–-]/)[0]?.trim() || item;
        addNode({
          id: `ter:${topic.id}:char:${idx}`,
          tier: 'tertiary',
          label: truncateText(shortHeading, 40),
          topicId: topic.id,
          topicAnchor: topic.anchor,
          branchIndex,
          parentId: charSecId,
          summary: item,
          details: [item],
          isExamImportant: false,
          childrenIds: [],
        });
      });
    }

    // 4. Formula / Code / Numerical
    if (depth.formula || depth.codeExample || depth.examples.numerical) {
      const techSecId = `sec:${topic.id}:formula`;
      addNode({
        id: techSecId,
        tier: 'secondary',
        label: depth.formula ? 'Formula & Math' : depth.codeExample ? 'Code & Syntax' : 'Solved Numerical',
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: primaryId,
        summary:
          depth.formula?.title ??
          depth.codeExample?.title ??
          depth.examples.numerical?.problem ??
          'Technical formulation',
        details: [
          ...(depth.formula
            ? [
                depth.formula.expression,
                ...depth.formula.variables.map((v) => `${v.symbol}: ${v.meaning}`),
              ]
            : []),
          ...(depth.codeExample ? [depth.codeExample.code] : []),
          ...(depth.examples.numerical
            ? [depth.examples.numerical.problem, ...depth.examples.numerical.steps]
            : []),
        ],
        formula: depth.formula?.expression,
        isExamImportant: true,
        childrenIds: [],
      });

      if (depth.formula) {
        addNode({
          id: `ter:${topic.id}:formula:expr`,
          tier: 'tertiary',
          label: truncateText(depth.formula.expression, 40),
          topicId: topic.id,
          topicAnchor: topic.anchor,
          branchIndex,
          parentId: techSecId,
          summary: depth.formula.title,
          details: depth.formula.variables.map((v) => `${v.symbol}: ${v.meaning}`),
          formula: depth.formula.expression,
          isExamImportant: true,
          childrenIds: [],
        });
      }

      if (depth.examples.numerical) {
        addNode({
          id: `ter:${topic.id}:formula:num`,
          tier: 'tertiary',
          label: 'Worked Numerical Example',
          topicId: topic.id,
          topicAnchor: topic.anchor,
          branchIndex,
          parentId: techSecId,
          summary: depth.examples.numerical.problem,
          details: [...depth.examples.numerical.steps, depth.examples.numerical.finalMeaning],
          isExamImportant: true,
          childrenIds: [],
        });
      }

      if (depth.codeExample) {
        addNode({
          id: `ter:${topic.id}:formula:code`,
          tier: 'tertiary',
          label: truncateText(depth.codeExample.title, 40),
          topicId: topic.id,
          topicAnchor: topic.anchor,
          branchIndex,
          parentId: techSecId,
          summary: depth.codeExample.sampleIO ?? depth.codeExample.title,
          details: [
            depth.codeExample.code,
            ...depth.codeExample.lineByLine.map((l) => `${l.line} → ${l.explanation}`),
          ],
          isExamImportant: false,
          childrenIds: [],
        });
      }
    }

    // 5. Examples, Pros/Cons & Applications
    const appSecId = `sec:${topic.id}:apps`;
    addNode({
      id: appSecId,
      tier: 'secondary',
      label: depth.comparisonTable ? 'Comparison & Applications' : 'Examples & Applications',
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: primaryId,
      summary: depth.examples.technical,
      details: [
        `Beginner Analogy: ${depth.examples.beginner}`,
        `Technical Use: ${depth.examples.technical}`,
        ...depth.applications.map((a) => `Application: ${a}`),
      ],
      isExamImportant: false,
      childrenIds: [],
    });

    addNode({
      id: `ter:${topic.id}:apps:ex`,
      tier: 'tertiary',
      label: 'Real-World & Technical Example',
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: appSecId,
      summary: depth.examples.beginner,
      details: [depth.examples.beginner, depth.examples.technical],
      isExamImportant: false,
      childrenIds: [],
    });

    if (depth.prosCons || depth.comparisonTable) {
      addNode({
        id: `ter:${topic.id}:apps:trade`,
        tier: 'tertiary',
        label: depth.comparisonTable ? truncateText(depth.comparisonTable.title, 40) : 'Advantages & Limitations',
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: appSecId,
        summary:
          depth.comparisonTable?.title ??
          `Tradeoffs and engineering limits of ${topic.shortLabel}.`,
        details: [
          ...(depth.prosCons?.advantages.map((a) => `+ Advantage: ${a}`) ?? []),
          ...(depth.prosCons?.disadvantages.map((d) => `- Limitation: ${d}`) ?? []),
          ...(depth.comparisonTable
            ? depth.comparisonTable.rows.slice(0, 4).map((r) => r.join(' | '))
            : []),
        ],
        isExamImportant: false,
        childrenIds: [],
      });
    }

    // 6. RGPV Exam Prep
    const examSecId = `sec:${topic.id}:exam`;
    addNode({
      id: examSecId,
      tier: 'secondary',
      label: 'RGPV Exam Prep',
      sublabel: pyqRef ? 'PYQ Highlight' : `${depth.examPrep.longQuestions.length} Long Q`,
      topicId: topic.id,
      topicAnchor: topic.anchor,
      branchIndex,
      parentId: primaryId,
      summary: depth.examPrep.diagramToPractice,
      details: [
        ...depth.examPrep.pointsToRemember,
        ...depth.examPrep.longQuestions.map((lq) => `${lq.q}${lq.pyqRef ? ` (${lq.pyqRef})` : ''}`),
      ],
      isExamImportant: true,
      pyqBadge: pyqRef,
      childrenIds: [],
    });

    if (depth.examPrep.shortQuestions[0]) {
      addNode({
        id: `ter:${topic.id}:exam:sq`,
        tier: 'tertiary',
        label: 'Short Q & Viva Answer',
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: examSecId,
        summary: depth.examPrep.shortQuestions[0].q,
        details: depth.examPrep.shortQuestions.flatMap((sq) => [`Q: ${sq.q}`, `A: ${sq.a}`]),
        isExamImportant: true,
        childrenIds: [],
      });
    }

    if (depth.examPrep.longQuestions[0]) {
      const lq = depth.examPrep.longQuestions[0];
      addNode({
        id: `ter:${topic.id}:exam:lq`,
        tier: 'tertiary',
        label: truncateText(lq.q, 40),
        sublabel: lq.pyqRef,
        topicId: topic.id,
        topicAnchor: topic.anchor,
        branchIndex,
        parentId: examSecId,
        summary: lq.q,
        details: lq.outline.map((o, idx) => `${idx + 1}. ${o}`),
        isExamImportant: true,
        pyqBadge: lq.pyqRef,
        childrenIds: [],
      });
    }
  });

  // Cross-concept edges between related topics inside the same unit
  const seenCross = new Set<string>();
  for (const topic of unit.topics) {
    const depth = depthMap[topic.id];
    const sourceId = topicPrimaryIdMap.get(topic.id);
    if (!depth || !sourceId) continue;
    for (const rel of depth.relatedTopics) {
      if (rel.unitCode === unit.code && unitTopicIds.has(rel.topicId) && rel.topicId !== topic.id) {
        const targetId = topicPrimaryIdMap.get(rel.topicId);
        if (!targetId) continue;
        const pairKey = [sourceId, targetId].sort().join('--');
        if (!seenCross.has(pairKey)) {
          seenCross.add(pairKey);
          edges.push({
            id: `cross:${pairKey}`,
            source: sourceId,
            target: targetId,
            label: 'Related concept',
            kind: 'cross',
          });
        }
      }
    }
  }

  return {
    subjectId,
    subjectCode: subject.code,
    unitCode: unit.code,
    unitTitle: unit.fullTitle,
    nodes,
    edges,
  };
}
