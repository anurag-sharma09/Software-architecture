import type { TopicDepthContent } from '../syllabusData';

export const BIG_DATA_DEPTH_U1_U2: Record<string, TopicDepthContent> = {
  '1.1': {
    topicId: '1.1',
    introduction: {
      definition:
        'Big Data refers to datasets whose volume, acquisition speed, and structural diversity exceed the storage, memory, and processing capabilities of traditional single-server relational databases.',
      importance:
        'Over 80% of enterprise and web data today is semi-structured or unstructured (logs, video, IoT telemetry, JSON), making schema-rigid RDBMS pipelines insufficient on their own.',
      relevance:
        'Drives real-time UPI fraud detection, e-commerce personalization, healthcare imaging analytics, and smart-city sensor networks.',
    },
    detailedSections: [
      {
        heading: 'Three Data Classifications & Evolution Eras',
        paragraphs: [
          'Structured data conforms to fixed tabular schemas (SQL rows/columns). Semi-structured data lacks strict relational tables but carries self-describing tags or nested keys (JSON, XML, YAML, clickstream logs). Unstructured data has no predefined data model (MP4 video, CCTV frames, audio, clinical PDFs, social posts).',
          'Architecturally, data evolved from 1980s OLTP/Data Warehouses (GBs of structured records) through 2000s Web 2.0 search indexing (Google GFS & MapReduce papers inspiring Apache Hadoop) to modern streaming Lakehouses combining batch and real-time analytics.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Classification & Evolution of Enterprise Data',
      nodes: [
        { title: 'Structured (~15%)', subtitle: 'Fixed SQL Tables', note: 'ATM ledgers, ERP rows, student marksheets with strict schema.', tone: 'primary' },
        { title: 'Semi-Structured', subtitle: 'JSON / XML / Logs', note: 'Self-describing tags/keys parsed flexibly (Schema-on-Read).', tone: 'secondary' },
        { title: 'Unstructured (~80%)', subtitle: 'Video, Audio, Text', note: 'Requires NLP, computer vision, or distributed object storage.', tone: 'primary' },
        { title: 'Actionable Analytics', subtitle: 'Descriptive → Prescriptive', note: 'Converts raw multi-format streams into ML & business decisions.', tone: 'success' },
      ],
      explanation: 'Modern Big Data pipelines ingest all three data categories simultaneously rather than discarding unstructured logs.',
    },
    examples: {
      beginner: 'An Excel mark-sheet is Structured; a WhatsApp chat export JSON is Semi-Structured; a voice note or CCTV clip is Unstructured.',
      technical: 'An airline jet logs 20 TB of sensor time-series (semi-structured) and maintenance inspection photos (unstructured) per flight.',
    },
    comparisonTable: {
      title: 'Structured vs. Semi-Structured vs. Unstructured Data',
      headers: ['Property', 'Structured', 'Semi-Structured', 'Unstructured'],
      rows: [
        ['Schema', 'Rigid relational schema', 'Flexible tags / nested keys', 'No predefined data model'],
        ['Storage', 'RDBMS (MySQL, Oracle)', 'NoSQL / HDFS / Object Store', 'HDFS / S3 / Blob Storage'],
        ['Querying', 'Standard SQL', 'JSONPath, Hive, MongoDB MQL', 'NLP, ML feature extraction'],
      ],
    },
    applications: ['Social-media sentiment analysis', 'Healthcare DICOM imaging & diagnostics', 'E-commerce clickstream funnels'],
    examPrep: {
      keyDefinitions: ['Big Data: High-volume, high-velocity, and/or high-variety information assets requiring scalable distributed processing.'],
      pointsToRemember: ['Include the 4 analytics tiers: Descriptive (what), Diagnostic (why), Predictive (what next), Prescriptive (best action).'],
      shortQuestions: [{ q: 'What are the 4 types of Big Data analytics?', a: 'Descriptive, Diagnostic, Predictive, and Prescriptive analytics.' }],
      longQuestions: [
        {
          q: 'Explain Big Data, its data types, and types of Big Data analytics including predictive analytics.',
          pyqRef: 'Unit I Q8',
          outline: ['Define Big Data', 'Contrast Structured, Semi-Structured & Unstructured with examples', 'Explain Descriptive, Diagnostic, Predictive & Prescriptive analytics', 'List 8 predictive analytics pipeline steps'],
        },
      ],
      diagramToPractice: 'Structured / Semi-Structured / Unstructured → Data Lake → Analytics',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.2', label: '1.2 The 5 Vs of Big Data' },
      { unitCode: 'U1', topicId: '1.3', label: '1.3 Traditional vs Big Data' },
    ],
  },

  '1.2': {
    topicId: '1.2',
    introduction: {
      definition:
        'The 5 Vs—Volume, Velocity, Variety, Veracity, and Value—form the canonical framework characterizing Big Data scale, arrival speed, format diversity, trustworthiness, and business utility.',
      importance:
        'Helps engineers justify when distributed frameworks like Hadoop/Spark/Kafka are genuinely needed instead of over-engineering a small SQL problem.',
      relevance:
        'Tested directly in almost every RGPV Big Data examination paper.',
    },
    detailedSections: [
      {
        heading: 'Deep Dive into Each V',
        paragraphs: [
          'Volume measures dataset magnitude (terabytes to zettabytes). Velocity measures generation speed and processing SLA (batch vs. millisecond real-time fraud scoring). Variety captures format heterogeneity (SQL + JSON + video + IoT telemetry).',
          'Veracity addresses data uncertainty—missing fields, noisy IoT sensors, duplicate records, and bot spam that corrupt ML models unless cleaned. Value ensures engineering cost translates into measurable ROI, churn reduction, or scientific discovery.',
        ],
      },
    ],
    examples: {
      beginner: 'Volume = ocean of water; Velocity = firehose speed; Variety = rain + river + sea; Veracity = filtering mud out; Value = clean drinking water.',
      technical: 'UPI processes billions of monthly transactions (Volume) flagged in <100 ms (Velocity) across device logs & merchant GPS (Variety) filtered for spoofed requests (Veracity) to stop fraud (Value).',
    },
    characteristics: [
      'Volume: Terabytes → Petabytes → Zettabytes',
      'Velocity: Batch → Micro-batch → Sub-second streaming',
      'Variety: Structured, Semi-Structured & Unstructured',
      'Veracity: Noise, bias & provenance management',
      'Value: Actionable revenue, safety & optimization',
    ],
    applications: ['Real-time fintech fraud scoring', 'Smart-grid & IoT predictive maintenance'],
    examPrep: {
      keyDefinitions: ['5 Vs of Big Data: Volume, Velocity, Variety, Veracity, and Value characterizing Big Data challenges and utility.'],
      pointsToRemember: ['Give one concrete real-world example for EVERY V when writing a 7-mark answer.'],
      shortQuestions: [{ q: 'Why is Veracity critical in Big Data?', a: 'Low-quality, noisy, or duplicated data leads to inaccurate analytics and biased ML predictions ("garbage in, garbage out").' }],
      longQuestions: [
        {
          q: "What are the V's of Big Data? Describe five characteristics with examples.",
          pyqRef: 'Unit I Q1, Q3, Q7',
          outline: ['Define Big Data', 'Draw 5 Vs hub diagram', 'Explain Volume, Velocity, Variety, Veracity & Value with 1 example each', 'Conclude with business impact'],
        },
      ],
      diagramToPractice: 'Central Big Data Hub Connected to 5 Vs',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.1', label: '1.1 Evolution & Data Types' },
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Challenges & Lifecycle' },
    ],
  },

  '1.3': {
    topicId: '1.3',
    introduction: {
      definition:
        'Traditional RDBMS architectures rely on centralized servers, rigid Schema-on-Write ETL pipelines, and ACID transactions, whereas Big Data architectures use distributed commodity clusters, Schema-on-Read ELT, and horizontal scale-out.',
      importance:
        'Understanding the architectural contrast prevents misusing RDBMS for petabyte log lakes or misusing NoSQL/HDFS where strict multi-row banking ACID is mandatory.',
      relevance:
        'Modern enterprises run both side by side: RDBMS for OLTP checkout/ledgers and Big Data lakes for analytics & ML.',
    },
    detailedSections: [
      {
        heading: 'Schema-on-Write (ETL) vs. Schema-on-Read (ELT)',
        paragraphs: [
          'In Traditional RDBMS (ETL), incoming data must be Extracted, Transformed, and validated against a fixed relational schema before Loading. Unmatching fields are rejected. In Big Data (ELT), raw files are Extracted and Loaded immediately into HDFS/S3/NoSQL, and structure is applied dynamically at query time (Hive SerDe, Spark DataFrames).',
        ],
      },
    ],
    examples: {
      beginner: 'RDBMS is like filing documents into pre-labeled strict folders before locking the cabinet; Big Data throws every raw receipt into a searchable warehouse and sorts them only when answering a specific question.',
      technical: 'Sqoop exports daily OLTP order tables from MySQL into HDFS where Hive joins them with raw clickstream JSON logs.',
    },
    comparisonTable: {
      title: 'Traditional RDBMS vs. Big Data Architecture',
      headers: ['Dimension', 'Traditional RDBMS', 'Big Data Systems'],
      rows: [
        ['Data Formats', 'Structured tables only', 'Structured, semi-structured & unstructured'],
        ['Schema Timing', 'Schema-on-Write (ETL)', 'Schema-on-Read (ELT)'],
        ['Scaling Model', 'Vertical (Scale-Up CPU/RAM)', 'Horizontal (Scale-Out commodity nodes)'],
        ['Consistency', 'Strict ACID transactions', 'BASE / Eventual consistency / Write-once'],
        ['Cost per TB', 'High (proprietary SAN/hardware)', 'Low (commodity disks + open-source)'],
      ],
    },
    applications: ['Hybrid OLTP + OLAP enterprise data architectures', 'Offloading historical cold archives from Oracle/SQL Server to HDFS'],
    examPrep: {
      keyDefinitions: ['Schema-on-Read: Deferring schema enforcement until query execution rather than during data ingestion.'],
      pointsToRemember: ['Always draw the ETL vs ELT flow comparison diagram.'],
      shortQuestions: [{ q: 'Does Hadoop replace RDBMS completely?', a: 'No; RDBMS excels at low-latency ACID OLTP transactions while Hadoop excels at petabyte batch analytics.' }],
      longQuestions: [
        {
          q: 'Compare Traditional RDBMS data processing with Big Data architecture.',
          pyqRef: 'Extra Q3',
          outline: ['Define both paradigms', 'Draw RDBMS ETL vs Big Data ELT pipeline', 'Include 5-row comparison table', 'Explain complementary coexistence'],
        },
      ],
      diagramToPractice: 'ETL (Schema-on-Write) vs. ELT (Schema-on-Read) Pipeline',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Hadoop vs RDBMS' },
      { unitCode: 'U4', topicId: '4.1', label: '4.1 NoSQL & BASE' },
    ],
  },

  '1.4': {
    topicId: '1.4',
    introduction: {
      definition:
        'Big Data challenges span the entire data lifecycle—Capture, Storage, Integration/Curation, Processing Speed, Search, Visualization, Scalability, Fault Tolerance, Security/Privacy, and Talent/Cost.',
      importance:
        'Each challenge directly motivates a corresponding Big Data technology (e.g., HDFS solves storage & fault tolerance; Spark solves processing speed; Kafka solves capture).',
      relevance:
        'Every production data-lake deployment must solve data quality, PII governance, and cloud cost control.',
    },
    detailedSections: [
      {
        heading: 'Nine Lifecycle Challenges Explained',
        paragraphs: [
          '1. Storage: Continuously growing petabytes outstrip single SAN arrays. 2. Processing Speed: Sequential CPU scans take hours; parallel execution is mandatory. 3. Data Integration: Merging inconsistent schemas, timezones, and formats across silos. 4. Data Quality: Deduplication and missing-value imputation.',
          '5. Security & Privacy: Encrypting PII, enforcing RBAC, and complying with GDPR/HIPAA. 6. Scalability & 7. Fault Tolerance: Surviving daily commodity disk crashes without downtime. 8. Visualization: Summarizing billions of rows interactively. 9. Skill Shortage & Infrastructure Cost.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Big Data Lifecycle Challenges Mapped to Solutions',
      nodes: [
        { title: 'Capture & Speed', subtitle: 'Velocity Bottleneck', note: 'Solved by Kafka streaming ingestion and Spark in-memory compute.', tone: 'primary' },
        { title: 'Storage & Faults', subtitle: 'Disk Failures', note: 'Solved by HDFS/Cloud Object Storage with 3× block replication.', tone: 'secondary' },
        { title: 'Integration & Quality', subtitle: 'Dirty Silos', note: 'Solved by ETL/ELT pipelines, Pig cleansing, and Schema catalogs.', tone: 'primary' },
        { title: 'Security & Visuals', subtitle: 'Governance & BI', note: 'Solved by Kerberos/encryption, Ranger RBAC, and BI aggregations.', tone: 'success' },
      ],
      explanation: 'Every Big Data challenge maps to a concrete architectural layer in modern data platforms.',
    },
    examples: {
      beginner: 'Collecting rainfall readings from 10,000 weather stations where 5% of sensors send broken negative temperatures requires automated Veracity cleaning.',
      technical: 'In a 2,000-node cluster, statistically at least one disk fails every day—HDFS re-replicates missing blocks automatically without losing jobs.',
    },
    applications: ['Healthcare HIPAA compliance lakes', 'Telecom CDR log aggregation & cleansing'],
    examPrep: {
      keyDefinitions: ['Fault Tolerance: Ability of a distributed cluster to continue operating correctly despite hardware/node failures.'],
      pointsToRemember: ['List at least 7–9 distinct lifecycle challenges with 1-line explanations for full 7 marks.'],
      shortQuestions: [{ q: 'Why is Data Integration difficult in Big Data?', a: 'Sources emit heterogeneous schemas, formats (JSON, CSV, video), and conflicting identifiers.' }],
      longQuestions: [
        {
          q: 'Enlist and explain challenges with Big Data.',
          pyqRef: 'Unit I Q5, Q7',
          outline: ['Define Big Data complexity', 'Explain all 9 lifecycle challenges cleanly', 'Map key solutions (HDFS, Spark, Kafka, Encryption)', 'Include bank fraud example'],
        },
      ],
      diagramToPractice: 'Data Lifecycle Challenges → Technology Solutions Map',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.5', label: '1.5 Infrastructure & Scale' },
      { unitCode: 'U1', topicId: '1.2', label: '1.2 The 5 Vs of Big Data' },
    ],
  },

  '1.5': {
    topicId: '1.5',
    introduction: {
      definition:
        'Big Data Infrastructure combines distributed storage, cluster compute frameworks, resource managers, high-speed networking, and governance across horizontally scaled commodity server clusters.',
      importance:
        'Explains why Big Data relies on Scale-Out (Shared-Nothing) clusters and Data Locality rather than expensive vertical supercomputers.',
      relevance:
        'Underpins AWS EMR, Databricks, Hadoop/YARN clusters, and Kubernetes data platforms.',
    },
    detailedSections: [
      {
        heading: '7 Architectural Layers & Data Locality',
        paragraphs: [
          'A complete Big Data infrastructure comprises: (1) Sources & Ingestion (Kafka/Flume), (2) Distributed Storage (HDFS/NoSQL/S3), (3) Processing Engines (MapReduce/Spark), (4) Resource Management (YARN), (5) Commodity Cluster Hardware & Interconnects, (6) Analytics & Visualization, and (7) Security & Governance.',
          'Rather than copying terabytes across switches to a central compute server, Big Data uses Data Locality—shipping small compute tasks to the exact nodes storing those data blocks.',
        ],
      },
    ],
    examples: {
      beginner: 'Ten workers carrying 100 bricks simultaneously finish far faster—and cost far less—than hiring one mythical giant.',
      technical: 'A 20-node commodity YARN cluster with 10 Gbps networking processes 50 TB in parallel while surviving any 2 node failures seamlessly.',
    },
    comparisonTable: {
      title: 'Scale-Up (Vertical) vs. Scale-Out (Horizontal)',
      headers: ['Feature', 'Scale-Up (Vertical)', 'Scale-Out (Horizontal)'],
      rows: [
        ['Expansion Method', 'Upgrade CPU/RAM on 1 server', 'Add commodity servers to cluster'],
        ['Cost Curve', 'Exponential for high-end hardware', 'Linear & economical'],
        ['Fault Tolerance', 'Single Point of Failure (SPOF)', 'Resilient via replication & task retry'],
        ['Compute Model', 'Shared memory / central disk', 'Shared-Nothing + Data Locality'],
      ],
    },
    applications: ['On-premise Cloudera/Hadoop clusters', 'Elastic cloud EMR & Kubernetes clusters'],
    examPrep: {
      keyDefinitions: [
        'Data Locality: Moving computation tasks close to the physical nodes storing the target data blocks.',
        'Shared-Nothing Architecture: Each node has private CPU, memory, and disk, communicating only over network messages.',
      ],
      pointsToRemember: ['Draw the 7-step flow: Sources → Ingestion → Storage → Processing → YARN → Analytics → Reports.'],
      shortQuestions: [{ q: 'Why does Scale-Out beat Scale-Up for Big Data?', a: 'Vertical hardware hits physical/cost ceilings and creates a single point of failure; horizontal commodity nodes scale linearly.' }],
      longQuestions: [
        {
          q: 'Explain the required infrastructure for Big Data with Scale-Up vs Scale-Out comparison.',
          pyqRef: 'Unit I Q2 · Extra Q2',
          outline: ['Define Big Data infrastructure', 'Explain all 7 infrastructure layers', 'Draw Scale-Up vs Scale-Out diagram', 'Explain Data Locality & Shared-Nothing benefits'],
        },
      ],
      diagramToPractice: 'Scale-Up (1 Server) vs. Scale-Out (Master + Commodity Nodes)',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Technologies & Drivers' },
      { unitCode: 'U2', topicId: '2.2', label: '2.2 HDFS Architecture' },
    ],
  },

  '1.6': {
    topicId: '1.6',
    introduction: {
      definition:
        'Big Data Technologies span ingestion, storage, compute, query, and analytics tools, while Market & Business Drivers explain why digital enterprises invest heavily in data-driven decision making.',
      importance:
        'Connects technical architecture directly to business outcomes—personalization, fraud prevention, predictive maintenance, and competitive forecasting.',
      relevance:
        'Frequently tested in RGPV Unit 1 papers (Q4, Q6, Q9, Q10).',
    },
    detailedSections: [
      {
        heading: 'Market Drivers vs. Business Drivers',
        paragraphs: [
          'Market Drivers stem from external digitization: exploding smartphone/social usage, IoT sensors, falling cloud storage cost, and customer demand for real-time personalized experiences.',
          'Business Drivers reflect internal ROI goals: evidence-based decisions, Customer 360° understanding, product recommendations, operational waste reduction, fraud/risk detection, predictive maintenance, market forecasting, and launching data-monetized products.',
        ],
      },
    ],
    examples: {
      beginner: 'A local shop remembers your favorite snacks manually; Amazon uses Big Data recommendations to personalize 300 million storefronts automatically.',
      technical: 'Kafka ingests real-time clickstreams → Spark Streaming computes session features → NoSQL/Redis serves personalized offers in <20 ms.',
    },
    applications: ['Netflix/Spotify recommendation engines', 'Predictive manufacturing maintenance', 'Real-time payment fraud prevention'],
    examPrep: {
      keyDefinitions: ['Market Drivers: External digital & cost trends generating massive data; Business Drivers: Internal ROI goals motivating analytics.'],
      pointsToRemember: ['Separate Market Drivers (IoT, mobile, cheap cloud) from Business Drivers (8 numbered ROI outcomes).'],
      shortQuestions: [{ q: 'Name 4 Big Data technologies and their stage.', a: 'Kafka (Ingestion), HDFS (Storage), Spark/MapReduce (Processing), Hive (SQL Querying).' }],
      longQuestions: [
        {
          q: 'Explain market and business drivers for Big Data analytics and available technologies.',
          pyqRef: 'Unit I Q4, Q6, Q9, Q10',
          outline: ['Explain Market Drivers', 'List 8 Business Drivers', 'Draw 4-Layer Technology Stack diagram', 'Explain why Hadoop supports Big Data'],
        },
      ],
      diagramToPractice: '4-Layer Big Data Stack (Ingestion → Storage → Processing → Insights)',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Hadoop vs RDBMS' },
      { unitCode: 'U2', topicId: '2.6', label: '2.6 Hadoop Ecosystem' },
    ],
  },

  '2.1': {
    topicId: '2.1',
    introduction: {
      definition:
        'Apache Hadoop is an open-source distributed storage and processing framework built around four core modules—HDFS, MapReduce, YARN, and Hadoop Common—designed to process massive datasets reliably on commodity hardware.',
      importance:
        'Understanding Hadoop’s architecture and exact boundaries vs. RDBMS prevents misapplying batch Hadoop clusters to low-latency transactional workloads.',
      relevance:
        'Forms the foundational bedrock of enterprise data lakes and cloud big-data platforms.',
    },
    detailedSections: [
      {
        heading: 'Why Hadoop Succeeds on Commodity Hardware',
        paragraphs: [
          'Created by Doug Cutting and Mike Cafarella after Google’s GFS (2003) and MapReduce (2004) papers, Hadoop assumes hardware failures are normal, enforces write-once/read-many streaming access for high throughput, and scales horizontally from 10 to 10,000+ servers.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Four Core Building Blocks of Apache Hadoop',
      nodes: [
        { title: 'HDFS', subtitle: 'Distributed Storage', note: 'NameNode + DataNodes storing replicated 128 MB blocks.', tone: 'primary' },
        { title: 'YARN', subtitle: 'Resource Manager', note: 'ResourceManager + NodeManagers + ApplicationMaster.', tone: 'secondary' },
        { title: 'MapReduce', subtitle: 'Parallel Compute', note: 'Batch Map, Shuffle/Sort, and Reduce execution.', tone: 'primary' },
        { title: 'Hadoop Common', subtitle: 'Shared Utilities', note: 'Java libraries, RPC, I/O, and compression codecs.', tone: 'success' },
      ],
      explanation: 'Hadoop Common underpins HDFS storage, YARN resource scheduling, and MapReduce/Spark compute engines.',
    },
    examples: {
      beginner: 'Like a library system: HDFS is the bookshelves across rooms, YARN is the librarian assigning desks, and MapReduce is teams summarizing chapters in parallel.',
      technical: 'A telecom operator stores 100 TB of daily Call Detail Records in HDFS and runs nightly MapReduce/Spark billing aggregations via YARN.',
    },
    comparisonTable: {
      title: 'Apache Hadoop vs. Traditional RDBMS',
      headers: ['Criterion', 'Apache Hadoop', 'Traditional RDBMS'],
      rows: [
        ['Data Variety', 'Structured, semi-structured & unstructured', 'Structured tables only'],
        ['Volume', 'Petabytes to Exabytes', 'Gigabytes to low Terabytes'],
        ['Processing Style', 'Batch / high-throughput streaming scans', 'Interactive low-latency OLTP transactions'],
        ['Integrity', 'Write-once, read-many (no row updates)', 'Full ACID row-level updates/deletes'],
        ['Schema', 'Schema-on-Read', 'Schema-on-Write'],
      ],
    },
    applications: ['Large-scale ETL batch warehouses', 'Log archiving & historical ML feature generation'],
    examPrep: {
      keyDefinitions: ['Apache Hadoop: Open-source framework providing distributed storage (HDFS), scheduling (YARN), and parallel processing (MapReduce).'],
      pointsToRemember: ['Always list all 4 core modules: HDFS, MapReduce, YARN, Hadoop Common.'],
      shortQuestions: [{ q: 'What is Hadoop Common?', a: 'The foundational module supplying shared Java libraries, OS abstractions, RPC, and filesystem APIs needed by HDFS, YARN, and MapReduce.' }],
      longQuestions: [
        {
          q: 'List components of Hadoop and explain building blocks with neat sketch.',
          pyqRef: 'Unit II Q1, Q3 · Unit I Q10',
          outline: ['Define Apache Hadoop', 'Draw 4-layer Hadoop building blocks sketch', 'Explain HDFS, YARN, MapReduce & Common', 'Include Hadoop vs RDBMS comparison table'],
        },
      ],
      diagramToPractice: 'Hadoop Building Blocks Stack (App → MapReduce → YARN → HDFS + Common)',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.2', label: '2.2 HDFS Architecture' },
      { unitCode: 'U2', topicId: '2.5', label: '2.5 YARN Architecture' },
    ],
  },

  '2.2': {
    topicId: '2.2',
    introduction: {
      definition:
        'HDFS (Hadoop Distributed File System) is a fault-tolerant, write-once/read-many distributed filesystem storing multi-gigabyte/terabyte files split into large blocks (128 MB default) across worker DataNodes coordinated by a master NameNode.',
      importance:
        'HDFS solves single-disk limits and hardware failure through automatic rack-aware replication and direct client-to-DataNode streaming.',
      relevance:
        'HDFS architecture is one of the single most frequently asked topics in RGPV Big Data papers.',
    },
    detailedSections: [
      {
        heading: 'NameNode Metadata (FsImage & EditLog) vs. Secondary NameNode',
        paragraphs: [
          'The NameNode holds the entire namespace tree and block-to-DataNode map in RAM for fast lookups, backed on disk by `FsImage` (snapshot) and `EditLog` (transaction log of file creates/deletes). DataNodes report stored blocks via Block Reports and send Heartbeats every 3 seconds; if a DataNode is silent for 10 minutes, NameNode marks it dead and re-replicates its blocks.',
          'Crucial Exam Point: The Secondary NameNode is NOT a live failover backup—it is a checkpoint daemon that periodically downloads FsImage + EditLog, merges them, and uploads the compacted FsImage back.',
        ],
      },
      {
        heading: 'Rack-Aware 3× Block Replication Policy',
        paragraphs: [
          'With default replication factor 3, HDFS places Replica 1 on the local node (or local rack), Replica 2 on a node in a DIFFERENT rack (protecting against top-of-rack switch failure), and Replica 3 on a different node in that same second rack (balancing cross-rack write bandwidth).',
        ],
      },
    ],
    examples: {
      beginner: 'Tearing a 300-page book into three 100-page chapters and photocopying each chapter onto three separate shelves across two buildings.',
      technical: 'A 300 MB file in HDFS (128 MB block size) splits into Block 1 (128 MB), Block 2 (128 MB), and Block 3 (44 MB), stored as 9 block replicas across the cluster.',
      numerical: {
        problem: 'Calculate total physical storage used in HDFS for a 600 MB file with 128 MB block size and replication factor 3.',
        steps: [
          'Number of blocks = ceil(600 / 128) = 4 full blocks (512 MB) + 1 partial block (88 MB) = 5 blocks',
          'Logical file size = 600 MB (partial last block uses only 88 MB, not full 128 MB)',
          'Total replicated storage = 600 MB × 3 = 1,800 MB (~1.76 GB)',
        ],
        finalMeaning: 'HDFS splits the file into 5 blocks consuming 1,800 MB across DataNodes.',
      },
    },
    prosCons: {
      advantages: ['High streaming throughput on large files', 'Built-in fault tolerance via 3× replication', 'Runs on inexpensive commodity hardware'],
      disadvantages: ['Millions of tiny files exhaust NameNode RAM (150 bytes metadata per block)', 'No arbitrary in-place random byte updates'],
    },
    applications: ['Enterprise Hadoop Data Lakes', 'Spark & Hive durable table storage'],
    examPrep: {
      keyDefinitions: [
        'NameNode: Master daemon managing HDFS namespace and block mappings.',
        'Secondary NameNode: Checkpoint daemon merging FsImage and EditLog periodically.',
      ],
      pointsToRemember: ['Always clarify Secondary NameNode ≠ Hot Standby.', 'State 128 MB block size and 3× rack-aware placement.'],
      shortQuestions: [{ q: 'Why does HDFS use large 128 MB blocks?', a: 'To minimize disk seek-time overhead relative to transfer time and reduce metadata entries in NameNode RAM.' }],
      longQuestions: [
        {
          q: 'Define HDFS and explain its Master-Worker architecture and fault tolerance in detail.',
          pyqRef: 'Unit II Q4, Q6, Q7, Q9',
          outline: ['Define HDFS & block concept', 'Draw NameNode + Secondary NameNode + DataNodes diagram', 'Explain FsImage/EditLog, Heartbeats, and 3× Rack Awareness', 'State advantages & small-file limitation'],
        },
      ],
      diagramToPractice: 'HDFS Client ↔ NameNode (Metadata) & Client ↔ DataNodes (3× Blocks)',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.3', label: '2.3 HDFS Commands & I/O' },
      { unitCode: 'U2', topicId: '2.4', label: '2.4 MapReduce Model' },
    ],
  },

  '2.3': {
    topicId: '2.3',
    introduction: {
      definition:
        'HDFS provides a POSIX-like shell CLI (`hdfs dfs`) for managing distributed directories/files and executes optimized parallel Read and pipelined Write protocols directly between clients and DataNodes.',
      importance:
        'Mastering the Read/Write pipeline and `hdfs dfs` commands is essential both for lab exams and RGPV theory questions.',
      relevance:
        'Used daily by data engineers inspecting partitions, staging datasets, and debugging cluster storage.',
    },
    detailedSections: [
      {
        heading: 'Block Replication & Rack Awareness Policy',
        paragraphs: [
          'HDFS defaults to a replication factor of 3 (`dfs.replication=3`) to guarantee high availability across commodity servers. Rack Awareness places Replica 1 on the client’s local node (or local rack), Replica 2 on a DataNode in a different remote rack, and Replica 3 on a different node within that same remote rack.',
          'This layout protects against both single-node failure and top-of-rack switch failure while keeping inter-rack network traffic to a single cross-rack hop during writes.',
        ],
        bullets: [
          { lead: 'Client Read Path', text: 'DFSClient fetches the sorted block list from NameNode and opens an FSDataInputStream directly to the closest DataNode.' },
          { lead: 'Client Write Path', text: 'FSDataOutputStream streams 64 KB packets sequentially through a DataNode TCP pipeline (`DN1 → DN2 → DN3`).' },
          { lead: 'Safe Mode & Under-Replication', text: 'NameNode monitors DataNode block reports and triggers automatic re-replication whenever a replica count drops below 3.' },
        ],
      },
    ],
    workingMechanism: {
      title: 'HDFS Write Pipeline vs. Read Anatomy',
      steps: [
        { step: 'Write — Step 1 (Create & Pipeline)', detail: 'Client calls NameNode.create(); NameNode checks permissions and returns 3 target DataNodes (DN1 → DN2 → DN3).' },
        { step: 'Write — Step 2 (Packet Streaming)', detail: 'Client splits block into 64 KB packets, streams to DN1, which forwards to DN2, which forwards to DN3 in a pipeline.' },
        { step: 'Write — Step 3 (Reverse ACKs)', detail: 'DN3 → DN2 → DN1 send acknowledgments back; once all blocks finish, client calls complete().' },
        { step: 'Read — Direct Nearest Replica', detail: 'Client asks NameNode for block locations (sorted by network proximity) and streams each block directly from the nearest DataNode.' },
      ],
    },
    codeExample: {
      title: 'Essential HDFS Shell Commands (Line-by-Line)',
      code: `hdfs dfs -mkdir -p /rgpv/bigdata
hdfs dfs -put marks.csv /rgpv/bigdata/
hdfs dfs -ls /rgpv/bigdata
hdfs dfs -cat /rgpv/bigdata/marks.csv
hdfs dfs -get /rgpv/bigdata/marks.csv ./local_copy.csv
hdfs dfs -rm /rgpv/bigdata/marks.csv`,
      lineByLine: [
        { line: '-mkdir -p /rgpv/bigdata', explanation: 'Creates directory hierarchy in HDFS namespace.' },
        { line: '-put marks.csv ...', explanation: 'Uploads local file into HDFS across DataNode pipelines.' },
        { line: '-ls /rgpv/bigdata', explanation: 'Lists permissions, replication factor, owner, size, and path.' },
        { line: '-cat ...', explanation: 'Streams file contents to terminal stdout.' },
        { line: '-get ...', explanation: 'Downloads file from HDFS DataNodes to local disk.' },
        { line: '-rm ...', explanation: 'Moves file to Trash / deletes blocks from cluster.' },
      ],
    },
    examples: {
      beginner: 'Writing to HDFS is like passing a bucket down a fire-brigade line (DN1 → DN2 → DN3) rather than walking back and forth three times.',
      technical: 'Running `hdfs fsck /data/sales.parquet -files -blocks -locations` prints every 128 MB block ID and which DataNodes hold its 3 replicas.',
    },
    applications: ['Data ingestion scripts & cluster administration', 'Troubleshooting under-replicated HDFS blocks'],
    examPrep: {
      keyDefinitions: ['Write Pipeline: Chained DataNode streaming (Client → DN1 → DN2 → DN3) avoiding 3× upload bandwidth from client.'],
      pointsToRemember: ['Data NEVER passes through the NameNode during read/write—only metadata passes through NameNode.'],
      shortQuestions: [{ q: 'Difference between `-put` and `-copyFromLocal`?', a: 'Both copy local files to HDFS; `-put` also supports reading from stdin and multiple sources.' }],
      longQuestions: [
        {
          q: 'Define HDFS. Discuss its Read/Write anatomy and common HDFS commands.',
          pyqRef: 'Unit II Q4',
          outline: ['Define HDFS', 'Trace Read path (nearest DataNode)', 'Trace Write pipeline (64 KB packets + ACKs)', 'List 6 hdfs dfs commands with examples'],
        },
      ],
      diagramToPractice: 'HDFS Write Pipeline (Client → DN1 → DN2 → DN3 with ACK arrows)',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.2', label: '2.2 HDFS Architecture' },
      { unitCode: 'U2', topicId: '2.4', label: '2.4 MapReduce Model' },
    ],
  },

  '2.4': {
    topicId: '2.4',
    introduction: {
      definition:
        'MapReduce is Hadoop’s functional batch-processing programming model that splits giant datasets into parallel Map tasks, groups intermediate records via Shuffle & Sort, and aggregates final results in Reduce tasks.',
      importance:
        'Abstracts distributed synchronization, network transfers, and task failure retries behind two clean user functions: `map()` and `reduce()`.',
      relevance:
        'Foundational batch paradigm behind Hadoop, Hive, Pig, and modern distributed data-parallel frameworks.',
    },
    detailedSections: [
      {
        heading: 'Mapper, Combiner, Partitioner, Formats & Reducer',
        paragraphs: [
          'InputFormat (default `TextInputFormat`) splits files into logical InputSplits and uses `RecordReader` to emit `(byteOffset, line)` pairs. Mapper emits intermediate `(K2, V2)` pairs.',
          'Optional Combiner acts as a local mini-reducer on mapper nodes (reducing network shuffle traffic—safe only for associative/commutative ops like SUM/COUNT, NOT AVG). Partitioner (`hash(K2) mod R`) routes identical keys to the same Reducer. Reducer sorts and sums/aggregates values, writing output via `OutputFormat` (`TextOutputFormat`).',
        ],
      },
    ],
    examples: {
      beginner: 'Counting votes across 100 classrooms: each teacher counts their room locally (Map + Combiner), bundles sheets by candidate (Partition + Shuffle), and the principal adds candidate totals (Reduce).',
      technical: 'Input `"cat dog cat"`: Map emits `(cat,1), (dog,1), (cat,1)` → Shuffle/Sort groups `cat:[1,1], dog:[1]` → Reduce outputs `(cat,2), (dog,1)`.',
    },
    comparisonTable: {
      title: 'Mapper vs. Combiner vs. Partitioner vs. Reducer',
      headers: ['Component', 'Runs Where', 'Role'],
      rows: [
        ['Mapper', 'DataNode holding InputSplit', 'Transforms input records to intermediate (K2, V2)'],
        ['Combiner', 'Mapper node (optional)', 'Local pre-aggregation cutting shuffle bandwidth'],
        ['Partitioner', 'Mapper output buffer', 'Assigns key K2 to a specific Reducer index'],
        ['Reducer', 'Assigned YARN container', 'Aggregates sorted (K2, list(V2)) → final HDFS output'],
      ],
    },
    applications: ['Batch web-index inverted indexes', 'Log aggregation & ETL summarization'],
    examPrep: {
      keyDefinitions: ['Shuffle and Sort: Phase that transfers mapper outputs across nodes and groups values by sorted key for reducers.'],
      pointsToRemember: ['Always walk through the `"cat dog cat"` WordCount trace!', 'Warn that Combiner cannot be used directly for Average (AVG).'],
      shortQuestions: [{ q: 'Why can’t a Combiner compute Average directly?', a: 'Average is non-associative: avg(avg(2,4), 10) = 6.5 ≠ avg(2,4,10) = 5.33; emit (sum, count) pairs instead.' }],
      longQuestions: [
        {
          q: 'Explain MapReduce types, formats, Mapper, Reducer, Combiner with an example.',
          pyqRef: 'Unit II Q2, Q5 · Extra Q1',
          outline: ['Define MapReduce model', 'Draw InputSplit → Map → Shuffle/Sort → Reduce diagram', 'Explain Combiner, Partitioner, InputFormat/OutputFormat', 'Trace WordCount example'],
        },
      ],
      diagramToPractice: 'WordCount Map → Combiner → Shuffle/Sort → Reduce Pipeline',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.5', label: '2.5 YARN Architecture' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 Hive vs Pig vs MR' },
    ],
  },

  '2.5': {
    topicId: '2.5',
    introduction: {
      definition:
        'YARN (Yet Another Resource Negotiator), introduced in Hadoop 2.0, decouples cluster resource management from job execution monitoring so MapReduce, Spark, Tez, and Flink can share a single Hadoop cluster.',
      importance:
        'Eliminated the Hadoop 1.x JobTracker scalability ceiling (~4,000 nodes) and single-engine lock-in.',
      relevance:
        'Powers multi-tenant enterprise data clusters running batch ETL, interactive SQL, and Spark ML simultaneously.',
    },
    detailedSections: [
      {
        heading: 'YARN Daemons & Container Lifecycle',
        paragraphs: [
          'ResourceManager (RM) is the global master containing the Scheduler (allocates RAM/vCore Containers via Capacity/Fair policies) and ApplicationsManager (negotiates the first container for an ApplicationMaster).',
          'NodeManager (NM) runs on every worker node monitoring container CPU/RAM usage. ApplicationMaster (AM) is spun up per submitted job—it negotiates task containers from RM and coordinates execution with NodeManagers.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: YARN ResourceManager, NodeManager & ApplicationMaster',
      nodes: [
        { title: 'Client Submit', subtitle: 'App Submission', note: 'Submits Spark/MR job to ResourceManager ApplicationsManager.', tone: 'primary' },
        { title: 'ResourceManager', subtitle: 'Scheduler + ASM', note: 'Allocates Containers (RAM + vCores) globally across queues.', tone: 'secondary' },
        { title: 'ApplicationMaster', subtitle: 'Per-Job Coordinator', note: 'Runs inside Container 0; requests task containers & handles retries.', tone: 'primary' },
        { title: 'NodeManagers', subtitle: 'Worker Containers', note: 'Launch & monitor isolated task containers on DataNodes.', tone: 'success' },
      ],
      explanation: 'YARN splits MRv1 JobTracker into a global ResourceManager and per-application ApplicationMasters.',
    },
    examples: {
      beginner: 'YARN ResourceManager is the university exam controller assigning classrooms; each ApplicationMaster is a department professor managing one specific exam inside their assigned rooms.',
      technical: 'A cluster runs an hourly Spark ML job (80% RAM) and a daily Hive-on-Tez report (20% RAM) concurrently under YARN Capacity Scheduler.',
    },
    comparisonTable: {
      title: 'Hadoop 1.x (MRv1) vs. Hadoop 2.x/3.x (YARN)',
      headers: ['Dimension', 'MRv1 (JobTracker)', 'YARN'],
      rows: [
        ['Resource + Job Control', 'Coupled inside single JobTracker', 'Split: ResourceManager + per-job ApplicationMaster'],
        ['Scalability Limit', '~4,000 nodes bottleneck', '10,000+ nodes'],
        ['Supported Engines', 'MapReduce only', 'MapReduce, Spark, Tez, Flink, Storm'],
      ],
    },
    applications: ['Multi-tenant Spark + Hive enterprise clusters', 'Dynamic queue isolation for batch vs interactive SQL'],
    examPrep: {
      keyDefinitions: ['YARN: Hadoop resource-management layer splitting global resource scheduling from per-application lifecycle coordination.'],
      pointsToRemember: ['Name all 4 YARN entities: ResourceManager, NodeManager, ApplicationMaster, Container.'],
      shortQuestions: [{ q: 'What is a Container in YARN?', a: 'A resource lease bundling allocated CPU cores, memory, and environment on a single NodeManager.' }],
      longQuestions: [
        {
          q: 'Briefly discuss MapReduce and YARN architecture.',
          pyqRef: 'Unit II Q8',
          outline: ['Define YARN & why MRv1 failed', 'Draw RM ↔ AM ↔ NM diagram', 'Explain RM (Scheduler/ASM), NM & AM', 'Compare MRv1 vs YARN'],
        },
      ],
      diagramToPractice: 'Client → ResourceManager ↔ NodeManager / ApplicationMaster',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.4', label: '2.4 MapReduce Model' },
      { unitCode: 'U2', topicId: '2.6', label: '2.6 Hadoop Ecosystem' },
    ],
  },

  '2.6': {
    topicId: '2.6',
    introduction: {
      definition:
        'The Hadoop Ecosystem encompasses specialized ingestion, storage, query, workflow, and coordination tools layered around HDFS, YARN, and Hadoop Common.',
      importance:
        'Real Big Data pipelines combine multiple ecosystem tools rather than writing raw Java MapReduce for every task.',
      relevance:
        'Understanding which tool solves ingestion (Sqoop/Flume/Kafka), SQL (Hive), scripting (Pig), NoSQL (HBase), and coordination (ZooKeeper) is essential for system design and RGPV exams.',
    },
    detailedSections: [
      {
        heading: 'Role of Each Ecosystem Tool',
        paragraphs: [
          'Sqoop ("SQL-to-Hadoop") transfers bulk relational tables between MySQL/Oracle and HDFS/Hive. Flume streams distributed web/application logs reliably into HDFS. Kafka acts as a high-throughput pub-sub event bus.',
          'ZooKeeper provides distributed locks, configuration sync, and NameNode high-availability leader election. Oozie schedules directed acyclic graphs (DAGs) of Hive/Pig/Spark jobs. HBase provides random low-latency column-family reads/writes atop HDFS.',
        ],
      },
    ],
    examples: {
      beginner: 'Hadoop is an airport hub: Sqoop & Flume are cargo trucks bringing goods in, HDFS is the warehouse, Hive/Pig are sorting machines, and ZooKeeper is air-traffic control.',
      technical: 'Oozie triggers a nightly DAG: Sqoop imports Oracle orders → Hive aggregates regional totals → Spark refreshes recommendations.',
    },
    comparisonTable: {
      title: 'Hadoop Ecosystem Quick Reference',
      headers: ['Tool', 'Category', 'Primary Purpose'],
      rows: [
        ['Sqoop', 'Bulk Ingestion', 'Bidirectional RDBMS ↔ HDFS/Hive transfer'],
        ['Flume / Kafka', 'Stream Ingestion', 'Log collection & real-time event streaming'],
        ['Hive / Pig', 'Query & ETL', 'SQL warehousing (Hive) & dataflow scripting (Pig)'],
        ['HBase', 'NoSQL on HDFS', 'Real-time random reads/writes on wide tables'],
        ['ZooKeeper / Oozie', 'Ops & Scheduling', 'Distributed coordination & DAG workflow orchestration'],
      ],
    },
    applications: ['End-to-end enterprise ETL pipelines', 'High-Availability HDFS NameNode failover (ZooKeeper)'],
    examPrep: {
      keyDefinitions: ['Apache Sqoop: CLI tool transferring bulk data between relational databases and Hadoop HDFS/Hive.'],
      pointsToRemember: ['Distinguish Sqoop (structured RDBMS batch) from Flume (unstructured log streams).'],
      shortQuestions: [{ q: 'What is the role of Apache ZooKeeper?', a: 'Centralized distributed coordination service managing configuration, naming, synchronization, and HA leader election.' }],
      longQuestions: [
        {
          q: 'Write a detailed note on the Hadoop Ecosystem and its components.',
          pyqRef: 'Extra Q3',
          outline: ['Define Hadoop ecosystem', 'Draw layered stack diagram', 'Summarize Sqoop, Flume, Kafka, Hive, Pig, HBase, Oozie & ZooKeeper', 'Include comparison table'],
        },
      ],
      diagramToPractice: 'Hadoop Ecosystem Layered Architecture Diagram',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 Hive & Metastore' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Pig Latin Model' },
    ],
  },
};
