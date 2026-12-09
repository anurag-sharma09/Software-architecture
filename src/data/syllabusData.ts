export type ReadingMode = 'full' | 'quick';

export type SubjectId = 'cs701' | 'cs702d' | 'cs703a';

export type UnitCode = 'U1' | 'U2' | 'U3' | 'U4' | 'U5';

export type ActiveView = UnitCode | 'PYQ';

export interface PyqItem {
  id: string;
  category: string;
  label: string;
  question: string;
  intro?: string;
  points?: Array<{ lead: string; text: string }>;
  code?: string;
  diagramHint?: string;
  conclusion?: string;
}

export interface PyqBank {
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  examTip: string;
  categories: string[];
  items: PyqItem[];
}

export interface SchematicNode {
  title: string;
  subtitle: string;
  note: string;
  tone?: 'primary' | 'secondary' | 'success';
}

export interface TopicDepthContent {
  topicId: string;
  introduction: {
    definition: string;
    importance: string;
    relevance: string;
  };
  detailedSections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: Array<{ lead: string; text: string }>;
  }>;
  workingMechanism?: {
    title: string;
    steps: Array<{ step: string; detail: string }>;
  };
  diagram?: {
    title: string;
    nodes: SchematicNode[];
    explanation: string;
  };
  formula?: {
    title: string;
    expression: string;
    variables: Array<{ symbol: string; meaning: string }>;
  };
  codeExample?: {
    title: string;
    code: string;
    lineByLine: Array<{ line: string; explanation: string }>;
    sampleIO?: string;
  };
  examples: {
    beginner: string;
    technical: string;
    numerical?: {
      problem: string;
      steps: string[];
      finalMeaning: string;
    };
  };
  characteristics?: string[];
  prosCons?: {
    advantages: string[];
    disadvantages: string[];
  };
  comparisonTable?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  applications: string[];
  examPrep: {
    keyDefinitions: string[];
    pointsToRemember: string[];
    shortQuestions: Array<{ q: string; a: string }>;
    longQuestions: Array<{ q: string; outline: string[]; pyqRef?: string }>;
    practiceProblem?: string;
    diagramToPractice: string;
  };
  relatedTopics: Array<{ unitCode: UnitCode; topicId: string; label: string }>;
}

export interface TopicNavItem {
  id: string;
  anchor: string;
  shortLabel: string;
  title: string;
}

export interface TopicBullet {
  lead: string;
  text: string;
  fullOnly?: boolean;
}

export interface TopicCard {
  title: string;
  subtitle?: string;
  tone?: 'primary' | 'secondary';
  summary?: string;
  bullets?: TopicBullet[];
}

export interface UnitTopic extends TopicNavItem {
  kicker: string;
  intuition?: string;
  diagramId?: string;
  columns?: 2 | 3;
  cards?: TopicCard[];
  extraSection?: {
    title: string;
    bullets: TopicBullet[];
  };
  codeBlock?: {
    title: string;
    code: string;
    caption?: string;
  };
}

export interface UnitContent {
  code: UnitCode;
  shortTitle: string;
  fullTitle: string;
  heroTitle: string;
  heroDesc: string;
  topics: UnitTopic[];
  blueprint: {
    title: string;
    intro: string;
    steps: Array<{ heading: string; detail: string }>;
  };
}

export interface SyllabusUnitPreview {
  code: UnitCode;
  shortTitle: string;
  topicCount: number;
  fullTitle: string;
  topics: TopicNavItem[];
}

export interface SubjectConfig {
  id: SubjectId;
  code: string;
  shortName: string;
  fullName: string;
  brandTitle: string;
  icon: string;
  textbook: string;
  units: SyllabusUnitPreview[];
}

export const SUBJECTS: Record<SubjectId, SubjectConfig> = {
  cs701: {
    id: 'cs701',
    code: 'CS701',
    shortName: 'Software Architecture',
    fullName: 'CS701 · Software Architecture',
    brandTitle: 'CS701 ArchNotes',
    icon: 'architecture',
    textbook: 'Bass, Clements & Kazman — Software Architecture in Practice (2nd Ed.)',
    units: [
      {
        code: 'U1',
        shortTitle: 'Foundations & ABC',
        topicCount: 7,
        fullTitle: 'Unit 1: Software Architecture Foundations & Quality',
        topics: [
          { id: '1.1', anchor: 'topic-1-1', shortLabel: '1.1 Dev Models & Issues', title: 'Software Development Methodology & Models (with Issues)' },
          { id: '1.2', anchor: 'topic-1-2', shortLabel: '1.2 Software Quality Model', title: "Software Quality Model (ISO 9126 & McCall's)" },
          { id: '1.3', anchor: 'topic-1-3', shortLabel: '1.3 Intro & Evolution', title: 'Introduction & Evolution of Software Architecture' },
          { id: '1.4', anchor: 'topic-1-4', shortLabel: '1.4 Components & Connectors', title: 'Software Components & Connectors' },
          { id: '1.5', anchor: 'topic-1-5', shortLabel: '1.5 Architecture Frameworks', title: 'Common Software Architecture Frameworks' },
          { id: '1.6', anchor: 'topic-1-6', shortLabel: '1.6 Business Cycle (ABC)', title: 'Architecture Business Cycle (ABC)' },
          { id: '1.7', anchor: 'topic-1-7', shortLabel: '1.7 Patterns & Ref Models', title: 'Architectural Patterns, Reference Models & Reference Architectures' },
        ],
      },
      {
        code: 'U2',
        shortTitle: 'Models & Styles',
        topicCount: 6,
        fullTitle: 'Unit 2: Models & Architectural Styles',
        topics: [
          { id: '2.1', anchor: 'topic-2-1', shortLabel: '2.1 Dataflow & Pipes', title: 'Dataflow Systems & Pipes-and-Filters' },
          { id: '2.2', anchor: 'topic-2-2', shortLabel: '2.2 Call-Return & Layered', title: 'Call-and-Return & Layered Architectural Styles' },
          { id: '2.3', anchor: 'topic-2-3', shortLabel: '2.3 Event-Driven Systems', title: 'Event-Driven & Implicit Invocation Architecture' },
          { id: '2.4', anchor: 'topic-2-4', shortLabel: '2.4 Microservices & Reactive', title: 'Microservices & Reactive Systems' },
          { id: '2.5', anchor: 'topic-2-5', shortLabel: '2.5 RESTful Architecture', title: 'RESTful Architectural Style & Constraints' },
          { id: '2.6', anchor: 'topic-2-6', shortLabel: '2.6 Repository & Blackboard', title: 'Repository, Blackboard & Heterogeneous Styles' },
        ],
      },
      {
        code: 'U3',
        shortTitle: 'Tech & Middleware',
        topicCount: 6,
        fullTitle: 'Unit 3: Implementation Technologies & Middleware',
        topics: [
          { id: '3.1', anchor: 'topic-3-1', shortLabel: '3.1 ADLs & UML Modeling', title: 'Architecture Description Languages (ADLs) & UML' },
          { id: '3.2', anchor: 'topic-3-2', shortLabel: '3.2 Struts & Hibernate', title: 'Struts MVC & Hibernate ORM Frameworks' },
          { id: '3.3', anchor: 'topic-3-3', shortLabel: '3.3 Node.js & Angular', title: 'Modern Web Stacks: Node.js & Angular' },
          { id: '3.4', anchor: 'topic-3-4', shortLabel: '3.4 J2EE / Jakarta EE', title: 'J2EE / Jakarta EE Multi-Tier Architecture' },
          { id: '3.5', anchor: 'topic-3-5', shortLabel: '3.5 JDBC, JNDI & JMS', title: 'Enterprise Middleware: JDBC, JNDI & JMS' },
          { id: '3.6', anchor: 'topic-3-6', shortLabel: '3.6 RMI & CORBA', title: 'Distributed Objects: Java RMI & CORBA' },
        ],
      },
      {
        code: 'U4',
        shortTitle: 'Analysis & ATAM',
        topicCount: 5,
        fullTitle: 'Unit 4: Architecture Analysis & Design',
        topics: [
          { id: '4.1', anchor: 'topic-4-1', shortLabel: '4.1 ATAM Evaluation', title: 'Architecture Tradeoff Analysis Method (ATAM)' },
          { id: '4.2', anchor: 'topic-4-2', shortLabel: '4.2 CBAM Economics', title: 'Cost Benefit Analysis Method (CBAM)' },
          { id: '4.3', anchor: 'topic-4-3', shortLabel: '4.3 ARID Design Reviews', title: 'Active Reviews for Intermediate Designs (ARID)' },
          { id: '4.4', anchor: 'topic-4-4', shortLabel: '4.4 Attribute-Driven (ADD)', title: 'Attribute-Driven Design (ADD) Method' },
          { id: '4.5', anchor: 'topic-4-5', shortLabel: '4.5 Reuse & DSSA', title: 'Architecture Reuse & Domain-Specific Architecture (DSSA)' },
        ],
      },
      {
        code: 'U5',
        shortTitle: 'Documentation',
        topicCount: 5,
        fullTitle: 'Unit 5: Architecture Documentation',
        topics: [
          { id: '5.1', anchor: 'topic-5-1', shortLabel: '5.1 Sound Documentation', title: 'Principles of Sound Architecture Documentation' },
          { id: '5.2', anchor: 'topic-5-2', shortLabel: '5.2 Views & Refinement', title: 'Architectural Views, Viewtypes & Refinement' },
          { id: '5.3', anchor: 'topic-5-3', shortLabel: '5.3 Context Diagrams', title: 'System Context Diagrams & Scope Boundaries' },
          { id: '5.4', anchor: 'topic-5-4', shortLabel: '5.4 Documenting Variability', title: 'Documenting Variability & Software Product Lines' },
          { id: '5.5', anchor: 'topic-5-5', shortLabel: '5.5 Interfaces & 7-Part', title: 'Documenting Interfaces & View Packet 7-Part Template' },
        ],
      },
    ],
  },

  cs702d: {
    id: 'cs702d',
    code: 'CS702(D)',
    shortName: 'Big Data',
    fullName: 'CS702(D) · Big Data',
    brandTitle: 'CS702(D) DataNotes',
    icon: 'hub',
    textbook: 'Tom White — Hadoop: The Definitive Guide (4th Ed.) & Rajaraman/Ullman — Mining of Massive Datasets',
    units: [
      {
        code: 'U1',
        shortTitle: 'Intro to Big Data',
        topicCount: 6,
        fullTitle: 'Unit 1: Introduction to Big Data & Ecosystem Foundations',
        topics: [
          { id: '1.1', anchor: 'topic-1-1', shortLabel: '1.1 Evolution & Data Types', title: 'Introduction, Evolution & Types of Big Data' },
          { id: '1.2', anchor: 'topic-1-2', shortLabel: '1.2 The 5 Vs of Big Data', title: 'Characteristics of Big Data (Volume, Velocity, Variety, Veracity, Value)' },
          { id: '1.3', anchor: 'topic-1-3', shortLabel: '1.3 Traditional vs Big Data', title: 'Traditional RDBMS Data vs. Big Data Architecture' },
          { id: '1.4', anchor: 'topic-1-4', shortLabel: '1.4 Challenges & Lifecycle', title: 'Challenges in Handling Big Data' },
          { id: '1.5', anchor: 'topic-1-5', shortLabel: '1.5 Infrastructure & Scale', title: 'Big Data Infrastructure: Scale-Up vs. Scale-Out Clusters' },
          { id: '1.6', anchor: 'topic-1-6', shortLabel: '1.6 Technologies & Drivers', title: 'Big Data Technologies & Market/Business Drivers' },
        ],
      },
      {
        code: 'U2',
        shortTitle: 'Hadoop & MapReduce',
        topicCount: 6,
        fullTitle: 'Unit 2: Introduction to Hadoop & Big Data Technologies',
        topics: [
          { id: '2.1', anchor: 'topic-2-1', shortLabel: '2.1 Hadoop vs RDBMS', title: 'Apache Hadoop Overview & Hadoop vs. RDBMS' },
          { id: '2.2', anchor: 'topic-2-2', shortLabel: '2.2 HDFS Architecture', title: 'HDFS Architecture (NameNode, DataNode & Replication)' },
          { id: '2.3', anchor: 'topic-2-3', shortLabel: '2.3 HDFS Commands & I/O', title: 'Basic HDFS Shell Commands & Read/Write Anatomy' },
          { id: '2.4', anchor: 'topic-2-4', shortLabel: '2.4 MapReduce Model', title: 'MapReduce Programming Model & Execution Flow' },
          { id: '2.5', anchor: 'topic-2-5', shortLabel: '2.5 YARN Architecture', title: 'YARN (ResourceManager, NodeManager & Containers)' },
          { id: '2.6', anchor: 'topic-2-6', shortLabel: '2.6 Hadoop Ecosystem', title: 'Hadoop Common & Ecosystem Tools Overview' },
        ],
      },
      {
        code: 'U3',
        shortTitle: 'Hive & Pig',
        topicCount: 6,
        fullTitle: 'Unit 3: Processing Big Data (Apache Hive & Apache Pig)',
        topics: [
          { id: '3.1', anchor: 'topic-3-1', shortLabel: '3.1 Hive & Metastore', title: 'Apache Hive Architecture & Metastore' },
          { id: '3.2', anchor: 'topic-3-2', shortLabel: '3.2 HiveQL & Tables', title: 'HiveQL Data Types, Managed/External Tables & Partitioning' },
          { id: '3.3', anchor: 'topic-3-3', shortLabel: '3.3 Hive UDFs', title: 'User-Defined Functions (UDF, UDAF, UDTF) in Hive' },
          { id: '3.4', anchor: 'topic-3-4', shortLabel: '3.4 Pig Latin Model', title: 'Apache Pig & Pig Latin Data Model (Atom, Tuple, Bag, Map)' },
          { id: '3.5', anchor: 'topic-3-5', shortLabel: '3.5 Pig Modes & Ops', title: 'Pig Execution Modes & Relational Operators' },
          { id: '3.6', anchor: 'topic-3-6', shortLabel: '3.6 Hive vs Pig vs MR', title: 'Hive vs. Pig vs. MapReduce Comparison' },
        ],
      },
      {
        code: 'U4',
        shortTitle: 'NoSQL & MongoDB',
        topicCount: 6,
        fullTitle: 'Unit 4: NoSQL Databases & MongoDB',
        topics: [
          { id: '4.1', anchor: 'topic-4-1', shortLabel: '4.1 NoSQL & BASE', title: 'Rationale Behind NoSQL & BASE vs. ACID' },
          { id: '4.2', anchor: 'topic-4-2', shortLabel: '4.2 CAP Theorem', title: 'CAP Theorem (Consistency, Availability, Partition Tolerance)' },
          { id: '4.3', anchor: 'topic-4-3', shortLabel: '4.3 4 NoSQL Models', title: 'Four NoSQL Database Models (KV, Document, Column, Graph)' },
          { id: '4.4', anchor: 'topic-4-4', shortLabel: '4.4 MongoDB & BSON', title: 'MongoDB Architecture & BSON Document Model' },
          { id: '4.5', anchor: 'topic-4-5', shortLabel: '4.5 MongoDB CRUD', title: 'MongoDB CRUD Operations & Aggregation Pipeline' },
          { id: '4.6', anchor: 'topic-4-6', shortLabel: '4.6 Indexing & Sharding', title: 'Indexing, Replica Sets & Sharding in MongoDB' },
        ],
      },
      {
        code: 'U5',
        shortTitle: 'Social Graph Mining',
        topicCount: 5,
        fullTitle: 'Unit 5: Mining Social Network Graphs',
        topics: [
          { id: '5.1', anchor: 'topic-5-1', shortLabel: '5.1 Graphs & Centrality', title: 'Social Networks as Graphs & Centrality Metrics' },
          { id: '5.2', anchor: 'topic-5-2', shortLabel: '5.2 Community Detection', title: 'Community Detection & Girvan-Newman Clustering' },
          { id: '5.3', anchor: 'topic-5-3', shortLabel: '5.3 PageRank & Links', title: 'PageRank & Link Analysis Foundations' },
          { id: '5.4', anchor: 'topic-5-4', shortLabel: '5.4 Collaborative Filter', title: 'Recommender Systems: Collaborative Filtering' },
          { id: '5.5', anchor: 'topic-5-5', shortLabel: '5.5 Content & Hybrid', title: 'Content-Based Filtering & Hybrid Recommendation Engines' },
        ],
      },
    ],
  },

  cs703a: {
    id: 'cs703a',
    code: 'CS703(A)',
    shortName: 'Cryptography',
    fullName: 'CS703(A) · Cryptography & Info Security',
    brandTitle: 'CS703(A) CryptoNotes',
    icon: 'enhanced_encryption',
    textbook: 'William Stallings — Cryptography and Network Security (6th/7th Ed.) & Atul Kahate',
    units: [
      {
        code: 'U1',
        shortTitle: 'Math & Classical Crypto',
        topicCount: 7,
        fullTitle: 'Unit 1: Mathematical Foundations, Classical & Symmetric Ciphers',
        topics: [
          { id: '1.1', anchor: 'topic-1-1', shortLabel: '1.1 Security Goals & OSI', title: 'Security Goals (CIA Triad) & OSI Security Architecture' },
          { id: '1.2', anchor: 'topic-1-2', shortLabel: '1.2 Number Theory & Mod', title: 'Number Theory, Modular Arithmetic & Euler’s Totient' },
          { id: '1.3', anchor: 'topic-1-3', shortLabel: '1.3 Extended Euclid', title: 'Euclidean & Extended Euclidean Algorithm (Modular Inverse)' },
          { id: '1.4', anchor: 'topic-1-4', shortLabel: '1.4 Substitution Ciphers', title: 'Classical Substitution Ciphers (Caesar, Playfair, Hill, Vigenère)' },
          { id: '1.5', anchor: 'topic-1-5', shortLabel: '1.5 Transposition & Stego', title: 'Transposition Ciphers, Rotor Machines & Steganography' },
          { id: '1.6', anchor: 'topic-1-6', shortLabel: '1.6 Block Ciphers & Feistel', title: 'Symmetric Block Cipher Principles & Feistel Structure' },
          { id: '1.7', anchor: 'topic-1-7', shortLabel: '1.7 DES, 3DES & AES', title: 'DES, Triple DES, AES & Differential/Linear Cryptanalysis' },
        ],
      },
      {
        code: 'U2',
        shortTitle: 'Modes & Public-Key',
        topicCount: 6,
        fullTitle: 'Unit 2: Block Cipher Operation & Public-Key Cryptography',
        topics: [
          { id: '2.1', anchor: 'topic-2-1', shortLabel: '2.1 Block Cipher Modes', title: 'Block Cipher Modes of Operation (ECB, CBC, CFB, OFB, CTR)' },
          { id: '2.2', anchor: 'topic-2-2', shortLabel: '2.2 Public-Key Principles', title: 'Principles of Public-Key Cryptosystems' },
          { id: '2.3', anchor: 'topic-2-3', shortLabel: '2.3 RSA Algorithm', title: 'RSA Algorithm (Key Generation, Encryption & Worked Example)' },
          { id: '2.4', anchor: 'topic-2-4', shortLabel: '2.4 Diffie-Hellman & MITM', title: 'Diffie-Hellman Key Exchange & Man-in-the-Middle Attack' },
          { id: '2.5', anchor: 'topic-2-5', shortLabel: '2.5 ElGamal Cryptosystem', title: 'ElGamal Public-Key Cryptosystem' },
          { id: '2.6', anchor: 'topic-2-6', shortLabel: '2.6 Elliptic Curve (ECC)', title: 'Elliptic Curve Cryptography (ECC) Foundations' },
        ],
      },
      {
        code: 'U3',
        shortTitle: 'Hash, Signatures & PKI',
        topicCount: 6,
        fullTitle: 'Unit 3: Authentication, Hash Functions & Key Management',
        topics: [
          { id: '3.1', anchor: 'topic-3-1', shortLabel: '3.1 MAC, HMAC & CMAC', title: 'Message Authentication Requirements, MAC, HMAC & CMAC' },
          { id: '3.2', anchor: 'topic-3-2', shortLabel: '3.2 MD5 & SHA Hash', title: 'Cryptographic Hash Functions (MD5, SHA-1 & SHA-256)' },
          { id: '3.3', anchor: 'topic-3-3', shortLabel: '3.3 Birthday Attack', title: 'Birthday Attack & Collision Resistance' },
          { id: '3.4', anchor: 'topic-3-4', shortLabel: '3.4 Digital Signatures', title: 'Digital Signatures (DSS / DSA & ElGamal Scheme)' },
          { id: '3.5', anchor: 'topic-3-5', shortLabel: '3.5 Kerberos Protocol', title: 'Kerberos Authentication Service (AS, TGS & Tickets)' },
          { id: '3.6', anchor: 'topic-3-6', shortLabel: '3.6 X.509 & PKI', title: 'X.509 Certificates & Public Key Infrastructure (PKI)' },
        ],
      },
      {
        code: 'U4',
        shortTitle: 'TLS, SSH & Wireless',
        topicCount: 5,
        fullTitle: 'Unit 4: Transport-Level & Wireless Network Security',
        topics: [
          { id: '4.1', anchor: 'topic-4-1', shortLabel: '4.1 Web Threats & HTTPS', title: 'Web Security Considerations & HTTPS Architecture' },
          { id: '4.2', anchor: 'topic-4-2', shortLabel: '4.2 SSL / TLS Protocol', title: 'SSL / TLS Handshake & Record Protocol' },
          { id: '4.3', anchor: 'topic-4-3', shortLabel: '4.3 Secure Shell (SSH)', title: 'SSH Architecture (Transport, User Auth & Connection Layers)' },
          { id: '4.4', anchor: 'topic-4-4', shortLabel: '4.4 Wireless & WEP Flaws', title: 'Wireless Security Threats & WEP Vulnerabilities' },
          { id: '4.5', anchor: 'topic-4-5', shortLabel: '4.5 IEEE 802.11i (WPA2)', title: 'IEEE 802.11i (RSN / WPA2) & 4-Way Handshake' },
        ],
      },
      {
        code: 'U5',
        shortTitle: 'PGP, IPsec & Cases',
        topicCount: 6,
        fullTitle: 'Unit 5: Email Security, IP Security & Case Studies',
        topics: [
          { id: '5.1', anchor: 'topic-5-1', shortLabel: '5.1 PGP & Web of Trust', title: 'Pretty Good Privacy (PGP) Services & Web of Trust' },
          { id: '5.2', anchor: 'topic-5-2', shortLabel: '5.2 S/MIME Security', title: 'S/MIME Email Security & Comparison with PGP' },
          { id: '5.3', anchor: 'topic-5-3', shortLabel: '5.3 IPsec Modes', title: 'IPsec Architecture: Transport Mode vs. Tunnel Mode' },
          { id: '5.4', anchor: 'topic-5-4', shortLabel: '5.4 AH, ESP & IKE', title: 'Authentication Header (AH), ESP & Internet Key Exchange (IKE)' },
          { id: '5.5', anchor: 'topic-5-5', shortLabel: '5.5 SMC & Virtual Voting', title: 'Case Studies: Secure Multiparty Computation & Virtual Elections' },
          { id: '5.6', anchor: 'topic-5-6', shortLabel: '5.6 SSO, Payments & XSS', title: 'Case Studies: SSO, Secure Payment Transactions & XSS Defense' },
        ],
      },
    ],
  },
};

export const SUBJECT_LIST: SubjectConfig[] = [
  SUBJECTS.cs701,
  SUBJECTS.cs702d,
  SUBJECTS.cs703a,
];
