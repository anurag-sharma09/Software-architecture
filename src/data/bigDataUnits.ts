import type { UnitContent } from './syllabusData';

export const BIG_DATA_UNITS: Record<'U2' | 'U3' | 'U4' | 'U5', UnitContent> = {
  U2: {
    code: 'U2',
    shortTitle: 'Hadoop & MapReduce',
    fullTitle: 'Unit 2: Introduction to Hadoop & Big Data Technologies',
    heroTitle: 'Unit 2: Apache Hadoop, HDFS, MapReduce & YARN',
    heroDesc:
      'Complete RGPV CS702(D) Unit 2 study guide covering Hadoop vs. RDBMS, HDFS Master-Worker architecture, shell commands, MapReduce execution pipeline, YARN resource scheduling, and the Hadoop ecosystem.',
    topics: [
      {
        id: '2.1',
        anchor: 'topic-2-1',
        shortLabel: '2.1 Hadoop vs RDBMS',
        kicker: 'TOPIC 2.1 · APACHE HADOOP',
        title: 'Apache Hadoop Overview & Hadoop vs. RDBMS',
        intuition:
          'Apache Hadoop is an open-source distributed framework inspired by Google GFS and MapReduce papers that lets clusters of commodity servers store and process petabytes reliably.',
        columns: 2,
        cards: [
          {
            title: 'Core Hadoop Pillars',
            tone: 'primary',
            bullets: [
              { lead: 'HDFS', text: 'Distributed fault-tolerant filesystem storing large files across commodity disks.' },
              { lead: 'MapReduce', text: 'Batch parallel processing engine operating directly where data blocks live.' },
              { lead: 'YARN & Common', text: 'Cluster resource negotiator (YARN) plus shared Java utilities & serialization libraries.', fullOnly: true },
            ],
          },
          {
            title: 'Hadoop vs. Traditional RDBMS',
            tone: 'secondary',
            bullets: [
              { lead: 'Data & Schema', text: 'RDBMS handles structured GB/TB (Schema-on-Write); Hadoop handles multi-format PB (Schema-on-Read).' },
              { lead: 'Throughput vs Latency', text: 'RDBMS excels at low-latency point lookups (OLTP); Hadoop excels at high-throughput batch scans.' },
              { lead: 'Integrity & Scaling', text: 'RDBMS enforces ACID on vertical hardware; Hadoop scales horizontally using write-once/read-many files.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.2',
        anchor: 'topic-2-2',
        shortLabel: '2.2 HDFS Architecture',
        kicker: 'TOPIC 2.2 · DISTRIBUTED STORAGE',
        title: 'HDFS Architecture (NameNode, DataNode & Replication)',
        intuition:
          'HDFS splits huge files into 128 MB blocks (default in Hadoop 2.x/3.x) and replicates each block across 3 DataNodes so no single disk or rack failure loses data.',
        diagramId: 'bd-hdfs',
        columns: 2,
        cards: [
          {
            title: 'Master Daemons',
            tone: 'primary',
            bullets: [
              { lead: 'NameNode', text: 'Manages directory namespace, permissions, and block-to-DataNode mappings in RAM via FsImage & EditLog.' },
              { lead: 'Secondary NameNode', text: 'Periodically checkpoints FsImage + EditLog; it is a checkpoint helper, not an automatic failover node.', fullOnly: true },
            ],
          },
          {
            title: 'Worker Daemons & Rack Awareness',
            tone: 'secondary',
            bullets: [
              { lead: 'DataNodes', text: 'Store/retrieve 128 MB blocks and send periodic Heartbeats (3s) & Block Reports to NameNode.' },
              { lead: '3× Replication Policy', text: 'Replica 1 on local node/rack; Replica 2 on a different rack; Replica 3 on another node in that second rack.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.3',
        anchor: 'topic-2-3',
        shortLabel: '2.3 HDFS Commands & I/O',
        kicker: 'TOPIC 2.3 · HDFS OPERATIONS',
        title: 'Basic HDFS Shell Commands & Read/Write Anatomy',
        codeBlock: {
          title: 'Essential HDFS Shell Commands (Exam Ready)',
          code: `hdfs dfs -mkdir -p /user/rgpv/input        # Create directory in HDFS
hdfs dfs -put local.csv /user/rgpv/input/  # Upload file from local to HDFS
hdfs dfs -ls /user/rgpv/input              # List files & replication factor
hdfs dfs -cat /user/rgpv/input/local.csv   # Print HDFS file contents
hdfs dfs -get /user/rgpv/output/part-r-00000 ./  # Download file to local disk
hdfs dfs -rm -r /user/rgpv/temp            # Delete directory recursively`,
          caption: 'Exam tip: Write 4–5 hdfs dfs commands with exact flags to score full marks on HDFS operation questions.',
        },
        extraSection: {
          title: 'Write Pipeline & Fault Recovery',
          bullets: [
            { lead: 'Write Pipeline', text: 'Client gets 3 target DataNodes from NameNode, streams 64 KB packets to DN1 → DN2 → DN3, and receives reverse ACKs.' },
            { lead: 'Read Path', text: 'NameNode returns the nearest DataNode for each block; client reads directly in parallel.' },
          ],
        },
      },
      {
        id: '2.4',
        anchor: 'topic-2-4',
        shortLabel: '2.4 MapReduce Model',
        kicker: 'TOPIC 2.4 · PARALLEL COMPUTE',
        title: 'MapReduce Programming Model & Execution Flow',
        intuition:
          'MapReduce turns massive batch jobs into two pure functions: Map extracts key-value facts in parallel across blocks, and Reduce combines everything sharing the same key.',
        diagramId: 'bd-mapreduce',
        columns: 2,
        cards: [
          {
            title: 'Mapper, Combiner & Partitioner',
            tone: 'primary',
            bullets: [
              { lead: 'Map(K1, V1) → list(K2, V2)', text: 'Processes one InputSplit and emits intermediate key-value pairs.' },
              { lead: 'Combiner (Mini-Reducer)', text: 'Runs locally on Mapper output to cut network shuffle traffic (must be associative/commutative).', fullOnly: true },
              { lead: 'Partitioner', text: 'Hashes key K2 (hash(K2) mod R) so identical keys reach the same Reducer.', fullOnly: true },
            ],
          },
          {
            title: 'Shuffle, Sort & Reducer',
            tone: 'secondary',
            bullets: [
              { lead: 'Shuffle & Sort', text: 'Transfers map outputs across the network and groups values by sorted key.' },
              { lead: 'Reduce(K2, list(V2)) → list(K3, V3)', text: 'Aggregates values per key and writes final output files to HDFS.' },
            ],
          },
        ],
      },
      {
        id: '2.5',
        anchor: 'topic-2-5',
        shortLabel: '2.5 YARN Architecture',
        kicker: 'TOPIC 2.5 · RESOURCE MANAGEMENT',
        title: 'YARN (ResourceManager, NodeManager & Containers)',
        columns: 2,
        cards: [
          {
            title: 'YARN Components (Hadoop 2.x+)',
            tone: 'primary',
            bullets: [
              { lead: 'ResourceManager (Global Master)', text: 'Arbitrates cluster CPU/RAM across applications via Scheduler & ApplicationsManager.' },
              { lead: 'NodeManager (Per-Node Agent)', text: 'Launches and monitors resource Containers (CPU + RAM) on each worker node.' },
              { lead: 'ApplicationMaster (Per-Job)', text: 'Negotiates containers from RM for one job and tracks task failures/retries.', fullOnly: true },
            ],
          },
          {
            title: 'Why YARN Replaced MRv1 JobTracker',
            tone: 'secondary',
            bullets: [
              { lead: 'Scalability Bottleneck Solved', text: 'MRv1 JobTracker handled both scheduling and task monitoring (~4,000 node limit); YARN splits them.' },
              { lead: 'Multi-Engine Support', text: 'Allows MapReduce, Apache Spark, Tez, and Flink to share the same HDFS cluster simultaneously.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.6',
        anchor: 'topic-2-6',
        shortLabel: '2.6 Hadoop Ecosystem',
        kicker: 'TOPIC 2.6 · ECOSYSTEM TOOLS',
        title: 'Hadoop Common & Ecosystem Tools Overview',
        columns: 3,
        cards: [
          {
            title: 'Ingestion: Sqoop & Flume',
            tone: 'primary',
            summary: 'Sqoop imports/exports structured tables between RDBMS and HDFS; Flume streams unstructured server logs into HDFS.',
          },
          {
            title: 'Coordination: ZooKeeper & Oozie',
            tone: 'primary',
            summary: 'ZooKeeper provides distributed locks/leader election (HA NameNode); Oozie schedules DAG workflows of Hadoop jobs.',
          },
          {
            title: 'Query & NoSQL: Hive, Pig & HBase',
            tone: 'secondary',
            summary: 'Hive provides SQL-on-Hadoop, Pig provides dataflow scripting, and HBase offers low-latency random reads/writes on HDFS.',
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 2 Strategy',
      intro: 'For HDFS, MapReduce, or YARN questions in Unit 2, structure your answer as follows:',
      steps: [
        { heading: 'State Core Purpose (2 lines)', detail: 'Define HDFS block storage, MapReduce key-value compute, or YARN resource scheduling.' },
        { heading: 'Draw Master-Worker Diagram', detail: 'Sketch NameNode + Secondary NameNode + 3 DataNodes, or the 4-box MapReduce WordCount trace.' },
        { heading: 'Explain Each Daemon / Phase', detail: 'Highlight 128 MB blocks, 3× rack-aware replication, Shuffle & Sort, or RM/NM/AM roles.' },
        { heading: 'Include CLI or WordCount Example', detail: 'Add 3–4 hdfs dfs commands or a 2-line WordCount trace for full marks.' },
      ],
    },
  },

  U3: {
    code: 'U3',
    shortTitle: 'Hive & Pig',
    fullTitle: 'Unit 3: Processing Big Data (Apache Hive & Apache Pig)',
    heroTitle: 'Unit 3: Data Warehousing & Scripting with Hive & Pig',
    heroDesc:
      'Exam-focused RGPV CS702(D) Unit 3 guide covering Apache Hive architecture, Metastore, Managed vs. External tables, Partitioning, UDFs, Pig Latin data model, execution modes, and Hive vs. Pig comparisons.',
    topics: [
      {
        id: '3.1',
        anchor: 'topic-3-1',
        shortLabel: '3.1 Hive & Metastore',
        kicker: 'TOPIC 3.1 · APACHE HIVE',
        title: 'Apache Hive Architecture & Metastore',
        intuition:
          'Apache Hive puts a familiar SQL interface (HiveQL) on top of HDFS so analysts can query petabytes without writing Java MapReduce code.',
        diagramId: 'bd-hive',
        columns: 2,
        cards: [
          {
            title: 'Hive Query Execution Flow',
            tone: 'primary',
            bullets: [
              { lead: 'Driver & Compiler', text: 'Driver manages session lifecycle; Compiler parses HiveQL into an AST and builds a logical/physical DAG.' },
              { lead: 'Optimizer & Execution Engine', text: 'Applies predicate pushdown/join reordering and submits MapReduce/Tez/Spark tasks to YARN.', fullOnly: true },
            ],
          },
          {
            title: 'Metastore Modes (Derby vs. RDBMS)',
            tone: 'secondary',
            bullets: [
              { lead: 'Embedded (Derby)', text: 'Default single-session mode for testing; only one Hive CLI can connect at a time.' },
              { lead: 'Remote / Local MySQL', text: 'Production setup where multiple clients query a shared MySQL/PostgreSQL Metastore service.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '3.2',
        anchor: 'topic-3-2',
        shortLabel: '3.2 HiveQL & Tables',
        kicker: 'TOPIC 3.2 · HIVEQL & STORAGE',
        title: 'HiveQL Data Types, Managed/External Tables & Partitioning',
        columns: 2,
        cards: [
          {
            title: 'Managed (Internal) vs. External Tables',
            tone: 'primary',
            bullets: [
              { lead: 'Managed Table', text: 'Hive owns both metadata and HDFS data; DROP TABLE deletes both schema and underlying files.' },
              { lead: 'External Table', text: 'Hive owns only metadata (LOCATION clause); DROP TABLE removes metadata while keeping HDFS files intact.' },
            ],
          },
          {
            title: 'Partitioning & Bucketing',
            tone: 'secondary',
            bullets: [
              { lead: 'Partitioning', text: 'Splits table directory by column value (e.g., year=2026/) to prune scans and speed up WHERE queries.' },
              { lead: 'Bucketing (CLUSTERED BY)', text: 'Hashes rows into fixed bucket files for efficient sampling and bucket-map joins.', fullOnly: true },
            ],
          },
        ],
        codeBlock: {
          title: 'HiveQL Partitioned External Table & Complex Types',
          code: `CREATE EXTERNAL TABLE student_logs (
  roll_no INT,
  name STRING,
  marks MAP<STRING, INT>,
  tags ARRAY<STRING>
)
PARTITIONED BY (sem INT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY ','
LOCATION '/user/rgpv/logs';`,
          caption: 'Hive supports primitive types (INT, STRING, DOUBLE, BOOLEAN) and complex types (ARRAY, MAP, STRUCT).',
        },
      },
      {
        id: '3.3',
        anchor: 'topic-3-3',
        shortLabel: '3.3 Hive UDFs',
        kicker: 'TOPIC 3.3 · EXTENSIBILITY',
        title: 'User-Defined Functions (UDF, UDAF, UDTF) in Hive',
        columns: 3,
        cards: [
          {
            title: 'UDF (1 Row → 1 Value)',
            tone: 'primary',
            summary: 'Operates on a single row and outputs one scalar value (e.g., UPPER(), custom grade calculator). Extends org.apache.hadoop.hive.ql.exec.UDF.',
          },
          {
            title: 'UDAF (N Rows → 1 Value)',
            tone: 'primary',
            summary: 'User-Defined Aggregate Function combining multiple rows into one result (e.g., SUM(), AVG(), custom weighted mean).',
          },
          {
            title: 'UDTF (1 Row → N Rows)',
            tone: 'secondary',
            summary: 'User-Defined Table-Generating Function expanding one row into multiple rows/columns (e.g., EXPLODE(array)).',
          },
        ],
      },
      {
        id: '3.4',
        anchor: 'topic-3-4',
        shortLabel: '3.4 Pig Latin Model',
        kicker: 'TOPIC 3.4 · APACHE PIG',
        title: 'Apache Pig & Pig Latin Data Model (Atom, Tuple, Bag, Map)',
        intuition:
          'Apache Pig is a high-level procedural dataflow platform originally built at Yahoo! where Pig Latin scripts compile automatically into optimized MapReduce jobs.',
        diagramId: 'bd-pig',
        codeBlock: {
          title: 'Pig Latin WordCount / Filter Script Example',
          code: `logs = LOAD '/input/marks.csv' USING PigStorage(',') AS (id:int, dept:chararray, score:int);
cse_top = FILTER logs BY dept == 'CSE' AND score >= 75;
grouped = GROUP cse_top BY dept;
avg_out = FOREACH grouped GENERATE group, AVG(cse_top.score);
STORE avg_out INTO '/output/cse_avg';`,
          caption: 'Pig uses lazy evaluation: MapReduce jobs start only when DUMP or STORE is executed.',
        },
      },
      {
        id: '3.5',
        anchor: 'topic-3-5',
        shortLabel: '3.5 Pig Modes & Ops',
        kicker: 'TOPIC 3.5 · EXECUTION & OPERATORS',
        title: 'Pig Execution Modes & Relational Operators',
        columns: 2,
        cards: [
          {
            title: 'Execution Modes',
            tone: 'primary',
            bullets: [
              { lead: 'Local Mode (-x local)', text: 'Runs on a single JVM reading/writing the local filesystem—ideal for testing small scripts.' },
              { lead: 'MapReduce Mode (-x mapreduce)', text: 'Default mode; translates Pig Latin operators into MapReduce jobs running on HDFS/YARN.' },
              { lead: 'Invocation Ways', text: 'Interactive (Grunt shell), Batch (pig script.pig), or Embedded inside Java programs.', fullOnly: true },
            ],
          },
          {
            title: 'Key Relational Operators',
            tone: 'secondary',
            bullets: [
              { lead: 'LOAD / STORE / DUMP', text: 'Read data, save to HDFS, or print results to console.' },
              { lead: 'FILTER / FOREACH / ORDER BY', text: 'Row selection, column projection/transformation, and sorting.' },
              { lead: 'GROUP / COGROUP / JOIN', text: 'Collect tuples by key (GROUP on 1 bag, COGROUP across multiple relations).', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '3.6',
        anchor: 'topic-3-6',
        shortLabel: '3.6 Hive vs Pig vs MR',
        kicker: 'TOPIC 3.6 · EXAM COMPARISON',
        title: 'Hive vs. Pig vs. MapReduce Comparison',
        columns: 3,
        cards: [
          {
            title: 'Apache Hive',
            tone: 'primary',
            bullets: [
              { lead: 'Language', text: 'Declarative SQL-like (HiveQL).' },
              { lead: 'Target User', text: 'Data analysts & BI teams.' },
              { lead: 'Schema', text: 'Requires Metastore schema; best for structured reporting.', fullOnly: true },
            ],
          },
          {
            title: 'Apache Pig',
            tone: 'secondary',
            bullets: [
              { lead: 'Language', text: 'Procedural dataflow (Pig Latin).' },
              { lead: 'Target User', text: 'Data engineers & ETL developers.' },
              { lead: 'Schema', text: 'Optional schema; excels at dirty/semi-structured ETL pipelines.', fullOnly: true },
            ],
          },
          {
            title: 'Java MapReduce',
            tone: 'primary',
            bullets: [
              { lead: 'Language', text: 'Low-level Java / Python Streaming.' },
              { lead: 'Target User', text: 'Systems programmers.' },
              { lead: 'Control', text: 'Maximum control & performance tuning at higher development effort.', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 3 Strategy',
      intro: 'Score cleanly on Hive & Pig questions in Unit 3 with this 4-step pattern:',
      steps: [
        { heading: 'Clarify Purpose (Hive vs. Pig)', detail: 'State Hive = declarative SQL data warehouse; Pig = procedural ETL dataflow.' },
        { heading: 'Draw Architecture or Data Model', detail: 'Sketch Hive Client → Driver/Compiler/Metastore → Execution Engine, or Pig Atom/Tuple/Bag/Map.' },
        { heading: 'Write a 4-Line Code Snippet', detail: 'Include a short CREATE EXTERNAL TABLE or Pig LOAD/FILTER/GROUP/STORE example.' },
        { heading: 'Contrast Key Variants', detail: 'Explicitly contrast Managed vs. External tables or Local vs. MapReduce modes.' },
      ],
    },
  },

  U4: {
    code: 'U4',
    shortTitle: 'NoSQL & MongoDB',
    fullTitle: 'Unit 4: NoSQL Databases & MongoDB',
    heroTitle: 'Unit 4: NoSQL Models, CAP Theorem & MongoDB',
    heroDesc:
      'Complete RGPV CS702(D) Unit 4 study guide covering BASE vs. ACID, Brewer’s CAP Theorem, the 4 NoSQL categories, MongoDB BSON documents, CRUD & aggregation pipelines, indexing, and sharding.',
    topics: [
      {
        id: '4.1',
        anchor: 'topic-4-1',
        shortLabel: '4.1 NoSQL & BASE',
        kicker: 'TOPIC 4.1 · NOSQL RATIONALE',
        title: 'Rationale Behind NoSQL & BASE vs. ACID',
        intuition:
          'NoSQL ("Not Only SQL") emerged to handle massive horizontal scaling, rapid schema changes, and semi-structured JSON payloads where rigid relational joins slow down.',
        columns: 2,
        cards: [
          {
            title: 'ACID (Traditional RDBMS)',
            tone: 'primary',
            bullets: [
              { lead: 'Atomicity & Consistency', text: 'All-or-nothing transactions moving database between valid states.' },
              { lead: 'Isolation & Durability', text: 'Concurrent transactions do not interfere and committed writes survive crashes.' },
            ],
          },
          {
            title: 'BASE (Distributed NoSQL)',
            tone: 'secondary',
            bullets: [
              { lead: 'Basically Available', text: 'System guarantees responses even when some cluster nodes fail.' },
              { lead: 'Soft-State & Eventual Consistency', text: 'State may change over time without input, converging across replicas once writes settle.' },
            ],
          },
        ],
      },
      {
        id: '4.2',
        anchor: 'topic-4-2',
        shortLabel: '4.2 CAP Theorem',
        kicker: 'TOPIC 4.2 · DISTRIBUTED TRADE-OFFS',
        title: 'CAP Theorem (Consistency, Availability, Partition Tolerance)',
        intuition:
          'Eric Brewer’s CAP Theorem states that during a network partition (P), a distributed data store can guarantee at most two of three properties—so real clusters choose either CP or AP.',
        diagramId: 'bd-cap',
      },
      {
        id: '4.3',
        anchor: 'topic-4-3',
        shortLabel: '4.3 4 NoSQL Models',
        kicker: 'TOPIC 4.3 · TAXONOMY',
        title: 'Four NoSQL Database Models (KV, Document, Column, Graph)',
        columns: 2,
        cards: [
          {
            title: '1. Key-Value & 2. Document Stores',
            tone: 'primary',
            bullets: [
              { lead: 'Key-Value (Redis, DynamoDB)', text: 'O(1) hash lookup by opaque key; ideal for session caches, shopping carts, and leaderboards.' },
              { lead: 'Document (MongoDB, CouchDB)', text: 'Stores self-describing JSON/BSON documents; supports rich secondary indexes and nested fields.' },
            ],
          },
          {
            title: '3. Column-Family & 4. Graph Stores',
            tone: 'secondary',
            bullets: [
              { lead: 'Column-Family (Cassandra, HBase)', text: 'Stores sparse columns grouped into column families by row key; built for write-heavy IoT/time-series.' },
              { lead: 'Graph (Neo4j, Amazon Neptune)', text: 'Stores nodes and labeled relationships; ideal for social graphs, fraud rings, and route planning.' },
            ],
          },
        ],
      },
      {
        id: '4.4',
        anchor: 'topic-4-4',
        shortLabel: '4.4 MongoDB & BSON',
        kicker: 'TOPIC 4.4 · MONGODB ARCHITECTURE',
        title: 'MongoDB Architecture & BSON Document Model',
        diagramId: 'bd-mongo',
        extraSection: {
          title: 'Schema Design: Embedding vs. Referencing',
          bullets: [
            { lead: 'Embedding (Denormalized)', text: 'Store related sub-documents inside one document (1-to-few) so a single read fetches everything.' },
            { lead: 'Referencing (Normalized)', text: 'Store ObjectId links across collections (1-to-many/many-to-many) when child arrays grow unbounded.' },
          ],
        },
      },
      {
        id: '4.5',
        anchor: 'topic-4-5',
        shortLabel: '4.5 MongoDB CRUD',
        kicker: 'TOPIC 4.5 · QUERIES & AGGREGATION',
        title: 'MongoDB CRUD Operations & Aggregation Pipeline',
        codeBlock: {
          title: 'MongoDB Shell CRUD & Aggregation Reference',
          code: `// Create
db.students.insertOne({ roll: 101, name: "Anurag", sem: 7, marks: 89 });

// Read with filter & projection
db.students.find({ sem: 7, marks: { $gte: 75 } }, { name: 1, marks: 1, _id: 0 });

// Update
db.students.updateOne({ roll: 101 }, { $set: { marks: 92 } });

// Delete
db.students.deleteOne({ roll: 101 });

// Aggregation Pipeline
db.students.aggregate([
  { $match: { sem: 7 } },
  { $group: { _id: "$sem", avgMarks: { $avg: "$marks" } } }
]);`,
        },
      },
      {
        id: '4.6',
        anchor: 'topic-4-6',
        shortLabel: '4.6 Indexing & Sharding',
        kicker: 'TOPIC 4.6 · SCALING & HA',
        title: 'Indexing, Replica Sets & Sharding in MongoDB',
        columns: 2,
        cards: [
          {
            title: 'Indexing & Replica Sets',
            tone: 'primary',
            bullets: [
              { lead: 'B-Tree Indexes', text: 'Single-field, compound, and multikey (array) indexes avoid full collection scans (COLLSCAN → IXSCAN).' },
              { lead: 'Replica Sets (High Availability)', text: 'One Primary accepts writes and replicates oplog asynchronously to Secondaries with automatic leader election.' },
            ],
          },
          {
            title: 'Horizontal Sharding',
            tone: 'secondary',
            bullets: [
              { lead: 'mongos Router & Config Servers', text: 'Route queries to the right shard using chunk range/hash metadata.' },
              { lead: 'Shard Key Selection', text: 'High-cardinality shard key (ranged or hashed) distributes writes evenly across shards.', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 4 Strategy',
      intro: 'For CAP Theorem, NoSQL types, or MongoDB questions in Unit 4:',
      steps: [
        { heading: 'State Motivation (ACID vs. BASE)', detail: 'Explain why horizontal scalability and flexible schemas drove NoSQL adoption.' },
        { heading: 'Draw CAP Triangle or MongoDB Hierarchy', detail: 'Sketch the C-A-P triangle highlighting CP vs. AP, or a sample BSON document.' },
        { heading: 'Give Real Database Examples', detail: 'Name Redis (KV), MongoDB (Document), Cassandra/HBase (Column), Neo4j (Graph).' },
        { heading: 'Add 3–4 MongoDB Commands', detail: 'Include insertOne, find, updateOne ($set), or an aggregate([$match, $group]) snippet.' },
      ],
    },
  },

  U5: {
    code: 'U5',
    shortTitle: 'Social Graph Mining',
    fullTitle: 'Unit 5: Mining Social Network Graphs',
    heroTitle: 'Unit 5: Social Network Graphs, PageRank & Recommender Systems',
    heroDesc:
      'Complete RGPV CS702(D) Unit 5 study guide covering graph representations, centrality metrics, Girvan-Newman community detection, PageRank link analysis, and collaborative/content-based recommender engines.',
    topics: [
      {
        id: '5.1',
        anchor: 'topic-5-1',
        shortLabel: '5.1 Graphs & Centrality',
        kicker: 'TOPIC 5.1 · SOCIAL GRAPH METRICS',
        title: 'Social Networks as Graphs & Centrality Metrics',
        intuition:
          'A social network is modeled as G = (V, E), where vertices V represent users/pages and edges E capture friendships (undirected) or follows/links (directed).',
        columns: 2,
        cards: [
          {
            title: 'Graph Types & Properties',
            tone: 'primary',
            bullets: [
              { lead: 'Undirected vs. Directed', text: 'Facebook/LinkedIn connections are symmetric; X/Twitter follows and web hyperlinks are directed.' },
              { lead: 'Triadic Closure & Homophily', text: 'Two friends of a common friend tend to connect; similar users cluster together.', fullOnly: true },
            ],
          },
          {
            title: 'Key Centrality Measures',
            tone: 'secondary',
            bullets: [
              { lead: 'Degree Centrality', text: 'Number of direct connections a node has (popularity).' },
              { lead: 'Betweenness Centrality', text: 'Fraction of shortest paths passing through a node (broker/gatekeeper influence).' },
              { lead: 'Closeness Centrality', text: 'Reciprocal of average shortest-path distance to all other nodes (fast spreader).', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '5.2',
        anchor: 'topic-5-2',
        shortLabel: '5.2 Community Detection',
        kicker: 'TOPIC 5.2 · GRAPH CLUSTERING',
        title: 'Community Detection & Girvan-Newman Clustering',
        intuition:
          'Communities are tightly knit subgraphs with many internal edges and few edges crossing between groups. Girvan-Newman finds them by repeatedly cutting the busiest bridge edges.',
        diagramId: 'bd-social',
        extraSection: {
          title: 'Girvan-Newman Algorithm Steps (Exam Favorite)',
          bullets: [
            { lead: 'Step 1 — Edge Betweenness', text: 'Compute shortest paths between all node pairs (via BFS) and count how many pass through each edge.' },
            { lead: 'Step 2 — Remove Highest Edge', text: 'Delete the edge(s) with maximum betweenness score.' },
            { lead: 'Step 3 — Recompute & Repeat', text: 'Recalculate betweenness on remaining edges until desired modularity Q or clusters emerge.' },
          ],
        },
      },
      {
        id: '5.3',
        anchor: 'topic-5-3',
        shortLabel: '5.3 PageRank & Links',
        kicker: 'TOPIC 5.3 · LINK ANALYSIS',
        title: 'PageRank & Link Analysis Foundations',
        columns: 2,
        cards: [
          {
            title: 'Random Surfer Model',
            tone: 'primary',
            bullets: [
              { lead: 'Core Idea', text: 'A page is important if important pages link to it; each outgoing link shares a node’s rank equally.' },
              { lead: 'Teleportation / Damping (β ≈ 0.85)', text: 'With probability β follow a random out-link; with (1 − β) jump to any random page.' },
            ],
          },
          {
            title: 'Dead Ends & Spider Traps',
            tone: 'secondary',
            bullets: [
              { lead: 'Dead Ends', text: 'Pages with zero outgoing links leak total PageRank toward zero.' },
              { lead: 'Spider Traps', text: 'Closed cycles with no exit absorb all rank unless teleportation (1 − β) rescues the surfer.' },
            ],
          },
        ],
        codeBlock: {
          title: 'PageRank Update Formula (Power Iteration)',
          code: `PR(u) = (1 - d) / N  +  d * SUM_{v in In(u)} [ PR(v) / OutDegree(v) ]
// Typical damping factor d = 0.85, N = total number of nodes`,
        },
      },
      {
        id: '5.4',
        anchor: 'topic-5-4',
        shortLabel: '5.4 Collaborative Filter',
        kicker: 'TOPIC 5.4 · RECOMMENDATIONS',
        title: 'Recommender Systems: Collaborative Filtering',
        intuition:
          'Recommender systems fill missing cells in a sparse User × Item Utility Matrix using either peer rating patterns (Collaborative) or item metadata (Content-Based).',
        diagramId: 'bd-recommender',
        columns: 2,
        cards: [
          {
            title: 'User-User vs. Item-Item CF',
            tone: 'primary',
            bullets: [
              { lead: 'User-User CF', text: 'Find k nearest users with similar rating vectors and average their ratings for unseen items.' },
              { lead: 'Item-Item CF', text: 'Find items similar to those the user already liked (more stable at Amazon/Netflix scale).' },
            ],
          },
          {
            title: 'Similarity & Challenges',
            tone: 'secondary',
            bullets: [
              { lead: 'Cosine & Pearson Correlation', text: 'Measure angle or mean-centered rating agreement between two vectors.' },
              { lead: 'Cold-Start & Sparsity', text: 'New users/items lack historical ratings; matrix factorization (SVD) and hybrids mitigate sparsity.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '5.5',
        anchor: 'topic-5-5',
        shortLabel: '5.5 Content & Hybrid',
        kicker: 'TOPIC 5.5 · HYBRID ENGINES',
        title: 'Content-Based Filtering & Hybrid Recommendation Engines',
        columns: 2,
        cards: [
          {
            title: 'Content-Based Pipeline',
            tone: 'primary',
            bullets: [
              { lead: 'Item Profiles (TF-IDF)', text: 'Extract genres, keywords, tags, or cast vectors from each item without needing other users.' },
              { lead: 'User Profile Matching', text: 'Rank unseen items by Cosine similarity to the user’s weighted liked-item vector.' },
            ],
          },
          {
            title: 'Hybrid Architectures',
            tone: 'secondary',
            bullets: [
              { lead: 'Weighted / Switching / Cascade', text: 'Combine collaborative predictions with content features so new items still receive recommendations.' },
              { lead: 'Real-World Applications', text: 'E-commerce product bundles, OTT movie carousels, LinkedIn friend/job suggestions.', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 5 Strategy',
      intro: 'Maximize marks on Social Graph Mining & Recommender questions:',
      steps: [
        { heading: 'Define Graph or Utility Matrix', detail: 'Start with G = (V, E) or the sparse User × Item ratings matrix.' },
        { heading: 'Draw Community Split or Recommender Diagram', detail: 'Sketch the 2-community bridge graph for Girvan-Newman or the 3-box Recommender comparison.' },
        { heading: 'Write the Core Equation', detail: 'Include PageRank with damping factor d = 0.85 or Cosine similarity formula.' },
        { heading: 'Discuss Limitations & Solutions', detail: 'Mention Dead Ends/Spider Traps for PageRank, and Cold-Start/Sparsity for Collaborative Filtering.' },
      ],
    },
  },
};
