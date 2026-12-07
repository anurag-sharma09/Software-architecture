export type ReadingMode = 'full' | 'quick';

export type SubjectId = 'cs701' | 'cs702d' | 'cs703a';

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

export interface SubjectConfig {
  id: SubjectId;
  code: string;
  shortName: string;
  fullName: string;
  brandTitle: string;
  icon: string;
  unit1ShortTitle: string;
  unit1HeroTitle: string;
  unit1HeroDesc: string;
  textbook: string;
  examBlueprintTitle: string;
  unit1Topics: TopicNavItem[];
  otherUnits: SyllabusUnitPreview[];
}

export const SUBJECTS: Record<SubjectId, SubjectConfig> = {
  cs701: {
    id: 'cs701',
    code: 'CS701',
    shortName: 'Software Architecture',
    fullName: 'CS701 · Software Architecture',
    brandTitle: 'CS701 ArchNotes',
    icon: 'architecture',
    unit1ShortTitle: 'Foundations & ABC',
    unit1HeroTitle: 'Unit 1: Software Architecture Foundations & Quality',
    unit1HeroDesc:
      'Point-by-point theoretical notes tailored for RGPV CS701 pen-and-paper exams. Each topic pairs plain intuition with exam-ready bullet points, redrawable flowcharts, and real-world examples.',
    textbook: 'Bass, Clements & Kazman — Software Architecture in Practice (2nd Ed.)',
    examBlueprintTitle: '7-Mark RGPV Exam Answer Blueprint: CS701 Unit 1 Strategy',
    unit1Topics: [
      {
        id: '1.1',
        anchor: 'topic-1-1',
        shortLabel: '1.1 Dev Models & Issues',
        title: 'Software Development Methodology & Models (with Issues)',
      },
      {
        id: '1.2',
        anchor: 'topic-1-2',
        shortLabel: '1.2 Software Quality Model',
        title: "Software Quality Model (ISO 9126 & McCall's)",
      },
      {
        id: '1.3',
        anchor: 'topic-1-3',
        shortLabel: '1.3 Intro & Evolution',
        title: 'Introduction & Evolution of Software Architecture',
      },
      {
        id: '1.4',
        anchor: 'topic-1-4',
        shortLabel: '1.4 Components & Connectors',
        title: 'Software Components & Connectors',
      },
      {
        id: '1.5',
        anchor: 'topic-1-5',
        shortLabel: '1.5 Architecture Frameworks',
        title: 'Common Software Architecture Frameworks',
      },
      {
        id: '1.6',
        anchor: 'topic-1-6',
        shortLabel: '1.6 Business Cycle (ABC)',
        title: 'Architecture Business Cycle (ABC)',
      },
      {
        id: '1.7',
        anchor: 'topic-1-7',
        shortLabel: '1.7 Patterns & Ref Models',
        title: 'Architectural Patterns, Reference Models & Reference Architectures',
      },
    ],
    otherUnits: [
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
    ],
  },

  cs702d: {
    id: 'cs702d',
    code: 'CS702(D)',
    shortName: 'Big Data',
    fullName: 'CS702(D) · Big Data',
    brandTitle: 'CS702(D) DataNotes',
    icon: 'hub',
    unit1ShortTitle: 'Intro to Big Data',
    unit1HeroTitle: 'Unit 1: Introduction to Big Data & Ecosystem Foundations',
    unit1HeroDesc:
      'Exam-focused notes for RGPV CS702(D) Big Data. Covers data classification, the 5 Vs, Traditional RDBMS vs. Big Data, lifecycle challenges, distributed scale-out infrastructure, and business drivers.',
    textbook: 'Tom White — Hadoop: The Definitive Guide (4th Ed.) & Rajaraman/Ullman — Mining of Massive Datasets',
    examBlueprintTitle: '7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 1 Strategy',
    unit1Topics: [
      {
        id: '1.1',
        anchor: 'topic-1-1',
        shortLabel: '1.1 Evolution & Data Types',
        title: 'Introduction, Evolution & Types of Big Data',
      },
      {
        id: '1.2',
        anchor: 'topic-1-2',
        shortLabel: '1.2 The 5 Vs of Big Data',
        title: 'Characteristics of Big Data (Volume, Velocity, Variety, Veracity, Value)',
      },
      {
        id: '1.3',
        anchor: 'topic-1-3',
        shortLabel: '1.3 Traditional vs Big Data',
        title: 'Traditional RDBMS Data vs. Big Data Architecture',
      },
      {
        id: '1.4',
        anchor: 'topic-1-4',
        shortLabel: '1.4 Challenges & Lifecycle',
        title: 'Challenges in Handling Big Data',
      },
      {
        id: '1.5',
        anchor: 'topic-1-5',
        shortLabel: '1.5 Infrastructure & Scale',
        title: 'Big Data Infrastructure: Scale-Up vs. Scale-Out Clusters',
      },
      {
        id: '1.6',
        anchor: 'topic-1-6',
        shortLabel: '1.6 Technologies & Drivers',
        title: 'Big Data Technologies & Market/Business Drivers',
      },
    ],
    otherUnits: [
      {
        code: 'U2',
        shortTitle: 'Hadoop & MapReduce',
        topicCount: 6,
        fullTitle: 'Unit 2: Introduction to Hadoop & Big Data Technologies',
        topics: [
          'Apache Hadoop Overview & Hadoop vs. RDBMS',
          'HDFS Architecture (NameNode, DataNode, Secondary NameNode)',
          'Block Replication & Basic HDFS Commands',
          'MapReduce Programming Model (Map, Shuffle/Sort, Reduce)',
          'YARN (ResourceManager & NodeManager)',
          'Hadoop Common & Ecosystem Overview',
        ],
      },
      {
        code: 'U3',
        shortTitle: 'Hive & Pig',
        topicCount: 6,
        fullTitle: 'Unit 3: Processing Big Data (Apache Hive & Apache Pig)',
        topics: [
          'Apache Hive Architecture & Metastore',
          'HiveQL Data Types, Tables (Managed vs External) & Partitioning',
          'User-Defined Functions (UDFs) in Hive',
          'Apache Pig Latin Data Model (Atom, Tuple, Bag, Map)',
          'Pig Execution Modes (Local vs MapReduce)',
          'Hive vs Pig vs MapReduce Comparison',
        ],
      },
      {
        code: 'U4',
        shortTitle: 'NoSQL & MongoDB',
        topicCount: 6,
        fullTitle: 'Unit 4: NoSQL Databases & MongoDB',
        topics: [
          'Rationale Behind NoSQL & BASE vs ACID',
          'CAP Theorem (Consistency, Availability, Partition Tolerance)',
          '4 NoSQL Models (Key-Value, Document, Column-Family, Graph)',
          'MongoDB Architecture & BSON Document Model',
          'MongoDB CRUD Operations & Aggregation Pipeline',
          'Indexing, Sharding & Schema Design',
        ],
      },
      {
        code: 'U5',
        shortTitle: 'Social Graph Mining',
        topicCount: 5,
        fullTitle: 'Unit 5: Mining Social Network Graphs',
        topics: [
          'Social Networks as Graphs & Centrality Metrics',
          'Community Detection & Girvan-Newman Clustering',
          'PageRank & Link Analysis Foundations',
          'Recommender Systems: Collaborative Filtering',
          'Content-Based Filtering & Hybrid Engines',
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
    unit1ShortTitle: 'Math & Classical Crypto',
    unit1HeroTitle: 'Unit 1: Mathematical Foundations, Classical & Symmetric Ciphers',
    unit1HeroDesc:
      'Exam-ready notes for RGPV CS703(A) Cryptography & Information Security. Covers CIA & OSI security architecture, modular arithmetic, Extended Euclid inverses, classical ciphers, Feistel structure, DES, 3DES, and AES.',
    textbook: 'William Stallings — Cryptography and Network Security (6th/7th Ed.) & Atul Kahate',
    examBlueprintTitle: '7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 1 Strategy',
    unit1Topics: [
      {
        id: '1.1',
        anchor: 'topic-1-1',
        shortLabel: '1.1 Security Goals & OSI',
        title: 'Security Goals (CIA Triad) & OSI Security Architecture',
      },
      {
        id: '1.2',
        anchor: 'topic-1-2',
        shortLabel: '1.2 Number Theory & Mod',
        title: 'Number Theory, Modular Arithmetic & Euler’s Totient',
      },
      {
        id: '1.3',
        anchor: 'topic-1-3',
        shortLabel: '1.3 Extended Euclid',
        title: 'Euclidean & Extended Euclidean Algorithm (Modular Inverse)',
      },
      {
        id: '1.4',
        anchor: 'topic-1-4',
        shortLabel: '1.4 Substitution Ciphers',
        title: 'Classical Substitution Ciphers (Caesar, Playfair, Hill, Vigenère)',
      },
      {
        id: '1.5',
        anchor: 'topic-1-5',
        shortLabel: '1.5 Transposition & Stego',
        title: 'Transposition Ciphers, Rotor Machines & Steganography',
      },
      {
        id: '1.6',
        anchor: 'topic-1-6',
        shortLabel: '1.6 Block Ciphers & Feistel',
        title: 'Symmetric Block Cipher Principles & Feistel Structure',
      },
      {
        id: '1.7',
        anchor: 'topic-1-7',
        shortLabel: '1.7 DES, 3DES & AES',
        title: 'DES, Triple DES, AES & Differential/Linear Cryptanalysis',
      },
    ],
    otherUnits: [
      {
        code: 'U2',
        shortTitle: 'Modes & Public-Key',
        topicCount: 6,
        fullTitle: 'Unit 2: Block Cipher Operation & Public-Key Cryptography',
        topics: [
          'Block Cipher Modes (ECB, CBC, CFB, OFB, CTR)',
          'Principles of Public-Key Cryptosystems',
          'RSA Algorithm (Key Generation, Encryption & Decryption)',
          'Diffie-Hellman Key Exchange & Man-in-the-Middle',
          'ElGamal Cryptosystem',
          'Elliptic Curve Cryptography (ECC) Basics',
        ],
      },
      {
        code: 'U3',
        shortTitle: 'Hash, Signatures & PKI',
        topicCount: 6,
        fullTitle: 'Unit 3: Authentication, Hash Functions & Key Management',
        topics: [
          'Message Authentication Codes (MAC, HMAC, CMAC)',
          'Cryptographic Hash Functions (MD5 & SHA Family)',
          'Birthday Attack & Collision Resistance',
          'Digital Signatures (DSS / DSA & ElGamal Scheme)',
          'Kerberos Authentication Protocol',
          'X.509 Certificates & Public Key Infrastructure (PKI)',
        ],
      },
      {
        code: 'U4',
        shortTitle: 'TLS, SSH & Wireless',
        topicCount: 5,
        fullTitle: 'Unit 4: Transport-Level & Wireless Network Security',
        topics: [
          'Web Security Threats & HTTPS Architecture',
          'SSL / TLS Handshake & Record Protocol',
          'Secure Shell (SSH) Architecture & Tunneling',
          'Wireless Security Threats & WEP Vulnerabilities',
          'IEEE 802.11i (WPA2 / RSN) Wireless Security',
        ],
      },
      {
        code: 'U5',
        shortTitle: 'PGP, IPsec & Cases',
        topicCount: 6,
        fullTitle: 'Unit 5: Email Security, IP Security & Case Studies',
        topics: [
          'Pretty Good Privacy (PGP) & Web of Trust',
          'S/MIME Email Security',
          'IPsec Architecture (Transport vs Tunnel Mode)',
          'Authentication Header (AH), ESP & IKE',
          'Secure Multiparty Computation & Virtual Elections',
          'Single Sign-On (SSO), Secure Payments & XSS Defense',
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

export const UNIT_1_TOPICS = SUBJECTS.cs701.unit1Topics;
export const OTHER_UNITS = SUBJECTS.cs701.otherUnits;
