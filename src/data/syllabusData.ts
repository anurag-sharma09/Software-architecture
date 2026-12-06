export type ReadingMode = 'full' | 'quick';

export interface TopicNavItem {
  id: string;
  anchor: string;
  shortLabel: string;
  title: string;
}

export interface SyllabusUnitPreview {
  code: string;
  shortTitle: string;
  topicCount: number;
  fullTitle: string;
  topics: string[];
}

export const UNIT_1_TOPICS: TopicNavItem[] = [
  { id: '1.1', anchor: 'topic-1-1', shortLabel: '1.1 Dev Models & Issues', title: 'Software Development Methodology & Models (with Issues)' },
  { id: '1.2', anchor: 'topic-1-2', shortLabel: '1.2 Software Quality Model', title: "Software Quality Model (ISO 9126 & McCall's)" },
  { id: '1.3', anchor: 'topic-1-3', shortLabel: '1.3 Intro & Evolution', title: 'Introduction & Evolution of Software Architecture' },
  { id: '1.4', anchor: 'topic-1-4', shortLabel: '1.4 Components & Connectors', title: 'Software Components & Connectors' },
  { id: '1.5', anchor: 'topic-1-5', shortLabel: '1.5 Architecture Frameworks', title: 'Common Software Architecture Frameworks' },
  { id: '1.6', anchor: 'topic-1-6', shortLabel: '1.6 Business Cycle (ABC)', title: 'Architecture Business Cycle (ABC)' },
  { id: '1.7', anchor: 'topic-1-7', shortLabel: '1.7 Patterns & Ref Models', title: 'Architectural Patterns, Reference Models & Reference Architectures' },
];

export const OTHER_UNITS: SyllabusUnitPreview[] = [
  {
    code: 'U2',
    shortTitle: 'Models & Styles',
    topicCount: 9,
    fullTitle: 'Unit 2: Models & Architectural Styles',
    topics: [
      'Dataflow Systems',
      'Pipes & Filters',
      'Call-and-Return / Layered Systems',
      'Event-Driven & Implicit Invocation',
      'Microservices Architecture',
      'Reactive Systems',
      'RESTful Architectural Style',
      'Repository & Blackboard Models',
      'Heterogeneous Architectures',
    ],
  },
  {
    code: 'U3',
    shortTitle: 'Tech & Middleware',
    topicCount: 8,
    fullTitle: 'Unit 3: Implementation Technologies & Middleware',
    topics: [
      'Architecture Description Languages (ADLs)',
      'Struts & Hibernate Frameworks',
      'Node.js & Angular Stacks',
      'J2EE / Jakarta EE Architecture',
      'JDBC & JNDI Services',
      'JMS Messaging',
      'RMI & CORBA Distributed Objects',
      'UML Architectural Modeling',
    ],
  },
  {
    code: 'U4',
    shortTitle: 'Analysis & ATAM',
    topicCount: 6,
    fullTitle: 'Unit 4: Architecture Analysis & Design',
    topics: [
      'Cost Benefit Analysis Method (CBAM)',
      'Architecture Tradeoff Analysis Method (ATAM)',
      'Active Reviews for Intermediate Designs (ARID)',
      'Attribute-Driven Design (ADD)',
      'Architecture Reuse Strategies',
      'Domain-Specific Software Architecture (DSSA)',
    ],
  },
  {
    code: 'U5',
    shortTitle: 'Documentation',
    topicCount: 5,
    fullTitle: 'Unit 5: Architecture Documentation',
    topics: [
      'Principles of Sound Documentation',
      'Refinement & Views',
      'Context Diagrams',
      'Documenting Variability',
      'Documenting Interfaces & 7-Part Template',
    ],
  },
];
