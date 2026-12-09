import { BIG_DATA_PYQ } from './bigDataPyq';
import { BIG_DATA_UNITS } from './bigDataUnits';
import { CRYPTO_PYQ } from './cryptoPyq';
import { CRYPTO_UNITS } from './cryptoUnits';
import { CS701_PYQ } from './cs701Pyq';
import { CS701_UNITS } from './cs701Units';
import { SUBJECT_DEPTH } from './depth';
import {
  SUBJECT_LIST,
  SUBJECTS,
  type PyqBank,
  type PyqItem,
  type SubjectId,
  type UnitCode,
} from './syllabusData';

export interface SubjectMeta {
  id: SubjectId;
  category: 'Core' | 'Elective';
  semesterTag: string;
  description: string;
  accentGradient: string;
  diagramCount: number;
  diagrams: Array<{ id: string; title: string; unit: UnitCode; topicTitle: string }>;
}

export const SUBJECT_META: Record<SubjectId, SubjectMeta> = {
  cs701: {
    id: 'cs701',
    category: 'Core',
    semesterTag: 'Core Theory · CS-701',
    description:
      'Quality models, components & connectors, architectural styles, microservices, ATAM/CBAM evaluation, and 7-part documentation.',
    accentGradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    diagramCount: 5,
    diagrams: [
      { id: 'cs701-spiral', title: "Boehm's Spiral Model (4-Quadrant Flowchart)", unit: 'U1', topicTitle: '1.1 Dev Models & Issues' },
      { id: 'cs701-iso9126', title: 'ISO 9126 Software Quality Tree', unit: 'U1', topicTitle: '1.2 Software Quality Model' },
      { id: 'cs701-evolution', title: 'Evolution of Software Architecture', unit: 'U1', topicTitle: '1.3 Intro & Evolution' },
      { id: 'cs701-comp-conn', title: 'Components, Ports & Connectors', unit: 'U1', topicTitle: '1.4 Components & Connectors' },
      { id: 'cs701-abc', title: 'Architecture Business Cycle (ABC)', unit: 'U1', topicTitle: '1.6 Business Cycle (ABC)' },
    ],
  },
  cs702d: {
    id: 'cs702d',
    category: 'Elective',
    semesterTag: 'Dept. Elective · CS-702(D)',
    description:
      'The 5 Vs, HDFS & MapReduce, YARN clusters, Hive & Pig Latin, NoSQL & MongoDB sharding, PageRank, and recommender systems.',
    accentGradient: 'from-violet-500/20 via-blue-500/10 to-transparent',
    diagramCount: 12,
    diagrams: [
      { id: 'bd-5vs', title: 'The 5 Vs of Big Data', unit: 'U1', topicTitle: '1.2 The 5 Vs of Big Data' },
      { id: 'bd-rdbms', title: 'Traditional RDBMS vs. Big Data Pipeline', unit: 'U1', topicTitle: '1.3 Traditional vs Big Data' },
      { id: 'bd-cluster', title: 'Scale-Up vs. Scale-Out Clusters', unit: 'U1', topicTitle: '1.5 Infrastructure & Scale' },
      { id: 'bd-ecosystem', title: 'Big Data 4-Layer Technology Stack', unit: 'U1', topicTitle: '1.6 Technologies & Drivers' },
      { id: 'bd-hdfs', title: 'HDFS NameNode & DataNode Architecture', unit: 'U2', topicTitle: '2.2 HDFS Architecture' },
      { id: 'bd-mapreduce', title: 'MapReduce WordCount Pipeline', unit: 'U2', topicTitle: '2.4 MapReduce Model' },
      { id: 'bd-hive', title: 'Apache Hive Architecture & Metastore', unit: 'U3', topicTitle: '3.1 Hive & Metastore' },
      { id: 'bd-pig', title: 'Pig Latin Nested Data Model', unit: 'U3', topicTitle: '3.4 Pig Latin Model' },
      { id: 'bd-cap', title: "Brewer's CAP Theorem Triangle", unit: 'U4', topicTitle: '4.2 CAP Theorem' },
      { id: 'bd-mongo', title: 'MongoDB BSON Document Hierarchy', unit: 'U4', topicTitle: '4.4 MongoDB & BSON' },
      { id: 'bd-social', title: 'Girvan-Newman Community Detection', unit: 'U5', topicTitle: '5.2 Community Detection' },
      { id: 'bd-recommender', title: 'Collaborative vs. Content vs. Hybrid Recommenders', unit: 'U5', topicTitle: '5.4 Collaborative Filter' },
    ],
  },
  cs703a: {
    id: 'cs703a',
    category: 'Elective',
    semesterTag: 'Open Elective · CS-703(A)',
    description:
      'Modular arithmetic & Extended Euclid, DES/AES & block modes, RSA/ECC/Diffie-Hellman, HMAC/SHA/PKI, TLS, WPA2, PGP, and IPsec.',
    accentGradient: 'from-cyan-500/20 via-violet-500/10 to-transparent',
    diagramCount: 12,
    diagrams: [
      { id: 'cr-security', title: 'CIA Security Triad & X.800 Attacks', unit: 'U1', topicTitle: '1.1 Security Goals & OSI' },
      { id: 'cr-euclid', title: 'Extended Euclid Flow (17⁻¹ mod 43)', unit: 'U1', topicTitle: '1.3 Extended Euclid' },
      { id: 'cr-feistel', title: 'Classical Feistel Cipher Round', unit: 'U1', topicTitle: '1.6 Block Ciphers & Feistel' },
      { id: 'cr-des-aes', title: 'DES (Feistel) vs. AES (SPN)', unit: 'U1', topicTitle: '1.7 DES, 3DES & AES' },
      { id: 'cr-modes', title: 'Symmetric Block Cipher Modes (ECB/CBC/CFB/OFB/CTR)', unit: 'U2', topicTitle: '2.1 Block Cipher Modes' },
      { id: 'cr-rsa', title: 'RSA KeyGen, Encryption & Decryption', unit: 'U2', topicTitle: '2.3 RSA Algorithm' },
      { id: 'cr-hmac', title: 'Double-Pass HMAC Construction', unit: 'U3', topicTitle: '3.1 MAC, HMAC & CMAC' },
      { id: 'cr-kerberos', title: 'Kerberos 3-Step Ticket Flow', unit: 'U3', topicTitle: '3.5 Kerberos Protocol' },
      { id: 'cr-tls', title: 'SSL / TLS Handshake Phases', unit: 'U4', topicTitle: '4.2 SSL / TLS Protocol' },
      { id: 'cr-wpa2', title: 'IEEE 802.11i (WPA2) 4-Way Handshake', unit: 'U4', topicTitle: '4.5 IEEE 802.11i (WPA2)' },
      { id: 'cr-pgp', title: 'PGP Email Pipeline (Sign → ZIP → Encrypt → Radix-64)', unit: 'U5', topicTitle: '5.1 PGP & Web of Trust' },
      { id: 'cr-ipsec', title: 'IPsec Transport vs. Tunnel Mode', unit: 'U5', topicTitle: '5.3 IPsec Modes' },
    ],
  },
};

export const PYQ_BANKS: Record<SubjectId, PyqBank> = {
  cs701: CS701_PYQ,
  cs702d: BIG_DATA_PYQ,
  cs703a: CRYPTO_PYQ,
};

export function getSubjectTotals(subjectId: SubjectId) {
  const subject = SUBJECTS[subjectId];
  const unitCount = subject.units.length;
  const topicCount = subject.units.reduce((sum, u) => sum + u.topics.length, 0);
  const pyqCount = PYQ_BANKS[subjectId].items.length;
  const diagramCount = SUBJECT_META[subjectId].diagramCount;
  return { unitCount, topicCount, pyqCount, diagramCount };
}

export function getPlatformTotals() {
  const subjectCount = SUBJECT_LIST.length;
  let unitCount = 0;
  let topicCount = 0;
  let pyqCount = 0;
  let diagramCount = 0;
  for (const subject of SUBJECT_LIST) {
    const t = getSubjectTotals(subject.id);
    unitCount += t.unitCount;
    topicCount += t.topicCount;
    pyqCount += t.pyqCount;
    diagramCount += t.diagramCount;
  }
  return { subjectCount, unitCount, topicCount, pyqCount, diagramCount };
}

/**
 * Identifies repeated exam concepts strictly from actual PYQ question frequency
 * inside the given bank (e.g. topics asked 2+ times across the paper/years).
 */
const CONCEPT_GROUPS: Array<{ tag: string; keywords: string[] }> = [
  { tag: 'HDFS', keywords: ['hdfs', 'hadoop distributed file system', 'namenode', 'datanode'] },
  { tag: 'MapReduce', keywords: ['mapreduce', 'mapper', 'reducer', 'combiner'] },
  { tag: 'NoSQL', keywords: ['nosql'] },
  { tag: '5 Vs & Challenges', keywords: ['characteristics of big data', "v's of big data", 'challenges'] },
  { tag: 'Social Network Mining', keywords: ['social network', 'clustering', 'recommender'] },
  { tag: 'Diffie-Hellman', keywords: ['diffie-hellman'] },
  { tag: 'DES & 3DES', keywords: ['des algorithm', 'key generation of des', 'triple des'] },
  { tag: 'DSS / Signatures', keywords: ['digital signature', 'dss'] },
  { tag: 'Firewall', keywords: ['firewall'] },
  { tag: 'DoS Attacks', keywords: ['dos attack'] },
  { tag: 'Schnorr Scheme', keywords: ['schnorr'] },
  { tag: 'SSL / TLS', keywords: ['ssl', 'tls'] },
  { tag: 'ATAM / ADD / ARID', keywords: ['atam', 'arid', 'attribute-driven design'] },
  { tag: 'Sound Documentation', keywords: ['sound documentation', 'sound software architecture documentation', 'seven-part', '7-part'] },
  { tag: 'ABC (Business Cycle)', keywords: ['business cycle'] },
  { tag: 'ADL', keywords: ['architecture description language', '(adl)'] },
  { tag: 'Microservices / REST', keywords: ['microservices', 'rest'] },
  { tag: 'Node.js / Angular / J2EE', keywords: ['node.js', 'angular', 'j2ee'] },
];

export function getRepeatedPyqTags(bank: PyqBank): Map<string, string> {
  const conceptHits = new Map<string, string[]>();
  for (const item of bank.items) {
    const qLower = item.question.toLowerCase();
    for (const group of CONCEPT_GROUPS) {
      if (group.keywords.some((kw) => qLower.includes(kw))) {
        const list = conceptHits.get(group.tag) ?? [];
        list.push(item.id);
        conceptHits.set(group.tag, list);
        break;
      }
    }
  }

  const repeatedByItem = new Map<string, string>();
  for (const [tag, ids] of conceptHits.entries()) {
    if (ids.length >= 2) {
      for (const id of ids) {
        repeatedByItem.set(id, `Repeated · ${tag} (${ids.length}×)`);
      }
    }
  }
  return repeatedByItem;
}

export interface GlobalSearchResult {
  id: string;
  kind: 'Subject' | 'Unit' | 'MindMap' | 'Topic' | 'PYQ' | 'Diagram';
  subjectId: SubjectId;
  subjectCode: string;
  unitCode?: UnitCode;
  anchor?: string;
  pyqCategory?: string;
  title: string;
  subtitle: string;
  searchText: string;
}

let cachedIndex: GlobalSearchResult[] | null = null;

export function getGlobalSearchIndex(): GlobalSearchResult[] {
  if (cachedIndex) {
    return cachedIndex;
  }

  const results: GlobalSearchResult[] = [];

  for (const subject of SUBJECT_LIST) {
    const meta = SUBJECT_META[subject.id];
    results.push({
      id: `sub-${subject.id}`,
      kind: 'Subject',
      subjectId: subject.id,
      subjectCode: subject.code,
      title: `${subject.code} — ${subject.shortName}`,
      subtitle: meta.description,
      searchText: `${subject.code} ${subject.shortName} ${subject.fullName} ${meta.description} ${subject.textbook}`.toLowerCase(),
    });

    for (const unit of subject.units) {
      results.push({
        id: `unit-${subject.id}-${unit.code}`,
        kind: 'Unit',
        subjectId: subject.id,
        subjectCode: subject.code,
        unitCode: unit.code,
        title: `${subject.code} ${unit.code}: ${unit.shortTitle}`,
        subtitle: unit.fullTitle,
        searchText: `${subject.code} ${unit.code} ${unit.shortTitle} ${unit.fullTitle}`.toLowerCase(),
      });

      results.push({
        id: `mindmap-${subject.id}-${unit.code}`,
        kind: 'MindMap',
        subjectId: subject.id,
        subjectCode: subject.code,
        unitCode: unit.code,
        title: `${subject.code} ${unit.code} Interactive Mind Map`,
        subtitle: `${unit.shortTitle} · ${unit.topics.length} branches`,
        searchText: `${subject.code} ${subject.shortName} ${unit.code} ${unit.shortTitle} mind map knowledge graph`.toLowerCase(),
      });

      // Pull detailed text for U2-U5 if available
      const richUnit =
        unit.code === 'U1'
          ? null
          : subject.id === 'cs701'
            ? CS701_UNITS[unit.code]
            : subject.id === 'cs702d'
              ? BIG_DATA_UNITS[unit.code]
              : CRYPTO_UNITS[unit.code];

      for (const topic of unit.topics) {
        const richTopic = richUnit?.topics.find((t) => t.id === topic.id);
        const depthTopic = SUBJECT_DEPTH[subject.id]?.[topic.id];
        const depthExtra = depthTopic
          ? [
              depthTopic.introduction.definition,
              depthTopic.introduction.importance,
              depthTopic.formula?.expression ?? '',
              ...depthTopic.examPrep.keyDefinitions,
              ...depthTopic.examPrep.pointsToRemember,
            ].join(' ')
          : '';
        const extra = richTopic
          ? [
              richTopic.intuition ?? '',
              ...(richTopic.cards ?? []).map(
                (c) => `${c.title} ${c.summary ?? ''} ${(c.bullets ?? []).map((b) => `${b.lead} ${b.text}`).join(' ')}`,
              ),
              richTopic.codeBlock?.code ?? '',
            ].join(' ')
          : '';

        results.push({
          id: `topic-${subject.id}-${unit.code}-${topic.id}`,
          kind: 'Topic',
          subjectId: subject.id,
          subjectCode: subject.code,
          unitCode: unit.code,
          anchor: topic.anchor,
          title: topic.title,
          subtitle: `${subject.code} · ${unit.code} (${topic.shortLabel})`,
          searchText: `${subject.code} ${subject.shortName} ${unit.code} ${topic.shortLabel} ${topic.title} ${extra} ${depthExtra}`.toLowerCase(),
        });
      }
    }

    for (const diag of meta.diagrams) {
      results.push({
        id: `diag-${diag.id}`,
        kind: 'Diagram',
        subjectId: subject.id,
        subjectCode: subject.code,
        unitCode: diag.unit,
        title: diag.title,
        subtitle: `${subject.code} · ${diag.unit} · ${diag.topicTitle}`,
        searchText: `${subject.code} ${diag.title} ${diag.topicTitle} diagram`.toLowerCase(),
      });
    }

    const pyqBank = PYQ_BANKS[subject.id];
    for (const pyq of pyqBank.items) {
      const ans = [
        pyq.intro ?? '',
        pyq.code ?? '',
        pyq.diagramHint ?? '',
        ...(pyq.points ?? []).map((p) => `${p.lead} ${p.text}`),
      ].join(' ');
      results.push({
        id: `pyq-${pyq.id}`,
        kind: 'PYQ',
        subjectId: subject.id,
        subjectCode: subject.code,
        pyqCategory: pyq.category,
        anchor: pyq.id,
        title: pyq.question,
        subtitle: `${subject.code} · ${pyq.label}`,
        searchText: `${subject.code} ${pyq.label} ${pyq.category} ${pyq.question} ${ans}`.toLowerCase(),
      });
    }
  }

  cachedIndex = results;
  return results;
}

export function getUnitImportantQuestions(subjectId: SubjectId, unitCode: UnitCode): PyqItem[] {
  const bank = PYQ_BANKS[subjectId];
  const romanMap: Record<UnitCode, string> = {
    U1: 'Unit I',
    U2: 'Unit II',
    U3: 'Unit III',
    U4: 'Unit IV',
    U5: 'Unit V',
  };
  if (subjectId !== 'cs701') {
    return bank.items.filter((item) => item.category === romanMap[unitCode]);
  }
  const unit = SUBJECTS.cs701.units.find((u) => u.code === unitCode);
  if (!unit) {
    return [];
  }
  const keywords = unit.topics
    .flatMap((t) => t.title.toLowerCase().split(/\W+/))
    .filter((w) => w.length >= 4 && !['with', 'from', 'models', 'model', 'software', 'architecture', 'systems'].includes(w));
  return bank.items
    .filter((item) => {
      const q = item.question.toLowerCase();
      return keywords.some((kw) => q.includes(kw));
    })
    .slice(0, 6);
}
