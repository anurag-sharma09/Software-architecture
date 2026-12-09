import type { TopicDepthContent } from '../syllabusData';

export const BIG_DATA_DEPTH_U3_U5: Record<string, TopicDepthContent> = {
  '3.1': {
    topicId: '3.1',
    introduction: {
      definition:
        'Apache Hive is a petabyte-scale data warehouse infrastructure built on Hadoop that translates SQL-like HiveQL queries into MapReduce, Tez, or Spark execution jobs while managing table schemas in a central Metastore.',
      importance:
        'Allows SQL analysts and BI tools (Tableau, Power BI) to query HDFS/object-store files without writing low-level Java MapReduce code.',
      relevance:
        'Hive Metastore remains the industry-standard catalog across Spark SQL, Presto/Trino, and AWS Glue.',
    },
    detailedSections: [
      {
        heading: 'Hive Architecture & Storage Interfaces',
        paragraphs: [
          'Clients (Beeline CLI, JDBC/ODBC, Web UI) connect to HiveServer2. The Driver passes the HiveQL query to the Compiler, which queries the Metastore (storing database/table/partition schemas and HDFS paths in MySQL/PostgreSQL/Derby) to verify types and build an Abstract Syntax Tree (AST).',
          'The Optimizer refines the DAG (predicate pushdown, partition pruning) and hands it to the Execution Engine. At the HDFS storage layer, Hive relies on `InputFormat` / `OutputFormat`, `RecordReader` / `RecordWriter`, and `SerDe` (Serializer/Deserializer) to convert raw HDFS bytes (Text, ORC, Parquet) into structured row objects.',
        ],
      },
    ],
    workingMechanism: {
      title: '8-Step Hive Query Execution Lifecycle',
      steps: [
        { step: '1. Submit Query', detail: 'User executes HiveQL via CLI, Beeline, or JDBC/ODBC client.' },
        { step: '2. Driver Session', detail: 'Driver assigns a query handle and starts session lifecycle.' },
        { step: '3. Compiler Parse', detail: 'Parses SQL into an AST and checks syntax & column semantics.' },
        { step: '4. Metastore Lookup', detail: 'Retrieves table schema, data types, partitions, SerDe, and HDFS directory path.' },
        { step: '5. Optimizer Plan', detail: 'Generates optimized logical/physical DAG (MapReduce, Tez, or Spark).' },
        { step: '6. Execution Engine', detail: 'Submits DAG tasks to YARN ResourceManager.' },
        { step: '7. HDFS Read/Write', detail: 'Tasks read blocks via InputFormat + SerDe and process records.' },
        { step: '8. Return Results', detail: 'Fetches final output back to client.' },
      ],
    },
    examples: {
      beginner: 'Hive is like a translator letting an English-only SQL analyst inspect massive HDFS files as if they were clean Excel tables.',
      technical: 'Querying `SELECT dept, AVG(salary) FROM employees WHERE year=2025 GROUP BY dept` compiles into a Tez/MapReduce DAG skipping non-2025 HDFS directories.',
    },
    comparisonTable: {
      title: 'Hive Metastore Modes',
      headers: ['Mode', 'Backend DB', 'Concurrency & Use Case'],
      rows: [
        ['Embedded Metastore', 'Apache Derby (local)', 'Single CLI session only (development/testing)'],
        ['Local Metastore', 'MySQL / PostgreSQL', 'Multiple Hive JVMs connect directly to shared DB'],
        ['Remote Metastore', 'Separate Thrift Service + RDBMS', 'Production standard; isolates DB credentials from clients'],
      ],
    },
    applications: ['Enterprise batch BI reporting', 'Shared catalog for Spark SQL & Presto/Trino'],
    examPrep: {
      keyDefinitions: [
        'Hive Metastore: Central RDBMS repository storing Hive database, table, column, partition, and HDFS location metadata.',
        'SerDe: Serializer/Deserializer converting HDFS file bytes into Hive row objects and back.',
      ],
      pointsToRemember: ['Explicitly name InputFormat, OutputFormat, SerDe, RecordReader & RecordWriter (Unit III Q5).'],
      shortQuestions: [{ q: 'Why does Hive use an external RDBMS (MySQL) for Metastore instead of HDFS?', a: 'Metadata requires fast random low-latency reads/updates that HDFS write-once files cannot provide.' }],
      longQuestions: [
        {
          q: 'Explain working of Hive with steps and diagram, and explain Hive Metastore & file-handling classes.',
          pyqRef: 'Unit III Q3, Q5',
          outline: ['Define Apache Hive & HiveQL', 'Draw Client→Driver→Compiler/Optimizer↔Metastore→Execution→HDFS diagram', 'Walk through 8 execution steps', 'Explain Metastore modes & InputFormat/OutputFormat/SerDe'],
        },
      ],
      diagramToPractice: 'Hive Architecture (Clients → Driver/Compiler ↔ Metastore → Execution → HDFS)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.2', label: '3.2 HiveQL & Tables' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 Hive vs Pig vs MR' },
    ],
  },

  '3.2': {
    topicId: '3.2',
    introduction: {
      definition:
        'HiveQL supports SQL-like DDL/DML over primitive and complex data types, Managed vs. External tables, Partitioning, Bucketing, and Relational Joins (Inner, Natural, Left/Right/Full Outer).',
      importance:
        'Choosing External tables prevents accidental deletion of shared HDFS data, while Partitioning and Bucketing avoid scanning terabytes unnecessarily.',
      relevance:
        'Directly tested in RGPV Unit III exams (Hive data types Q4 & Join queries Q6).',
    },
    detailedSections: [
      {
        heading: 'Hive Primitive & Complex Data Types',
        paragraphs: [
          'Primitive Types include integers (`TINYINT`, `SMALLINT`, `INT`, `BIGINT`), decimals (`FLOAT`, `DOUBLE`, `DECIMAL`), `BOOLEAN`, strings (`STRING`, `VARCHAR`, `CHAR`), `BINARY`, and `DATE`/`TIMESTAMP`. Complex Types include `ARRAY<T>` (ordered list), `MAP<K,V>` (key-value pairs), `STRUCT<fields>` (named record), and `UNIONTYPE<...>`.',
        ],
      },
    ],
    codeExample: {
      title: 'HiveQL Natural Join & Left Outer Join Queries',
      code: `-- Tables: employee(emp_id, name, dept_id), department(dept_id, dept_name)
SELECT * FROM employee NATURAL JOIN department;

SELECT e.emp_id, e.name, d.dept_name
FROM employee e
LEFT OUTER JOIN department d ON e.dept_id = d.dept_id;`,
      lineByLine: [
        { line: 'NATURAL JOIN department', explanation: 'Automatically joins on identical column names (dept_id).' },
        { line: 'LEFT OUTER JOIN department d', explanation: 'Keeps every employee row; sets dept_name to NULL if no matching dept_id exists.' },
      ],
    },
    examples: {
      beginner: 'Partitioning is organizing exam papers into folders by semester (`sem=7/`); Bucketing hashes roll numbers into 10 sub-files inside each folder.',
      technical: 'An External table over `/raw/events/` lets Hive query data while Spark also reads it—running `DROP TABLE` removes only Metastore entries.',
    },
    comparisonTable: {
      title: 'Managed (Internal) vs. External Hive Tables',
      headers: ['Feature', 'Managed Table', 'External Table'],
      rows: [
        ['Data Ownership', 'Hive manages metadata + HDFS files', 'Hive manages metadata only (`EXTERNAL`)'],
        ['On DROP TABLE', 'Deletes BOTH metadata and HDFS data', 'Deletes metadata ONLY; HDFS data stays safe'],
        ['Best Used When', 'Hive exclusively owns temporary/staging tables', 'Data is shared across Spark, Pig & Hive'],
      ],
    },
    applications: ['Partitioned time-series analytics warehouses', 'Multi-engine shared lakehouse tables'],
    examPrep: {
      keyDefinitions: ['Partitioning: Dividing a Hive table directory into subdirectories by column value to speed up filtered queries.'],
      pointsToRemember: ['Know all 4 complex Hive types: ARRAY, MAP, STRUCT, UNIONTYPE.', 'Write both Natural Join & Left Outer Join queries cleanly.'],
      shortQuestions: [{ q: 'Difference between Partitioning and Bucketing?', a: 'Partitioning creates subdirectories per distinct value (low cardinality); Bucketing hashes rows into a fixed number of files (high cardinality).' }],
      longQuestions: [
        {
          q: 'Explain Hive data types, Managed vs External tables, and write Natural & Outer Join queries.',
          pyqRef: 'Unit III Q4, Q6',
          outline: ['List Primitive & 4 Complex data types', 'Compare Managed vs External tables', 'Explain Partitioning & Bucketing', 'Write employee/department Join SQL queries'],
        },
      ],
      diagramToPractice: 'Partitioned Directory Tree (table/year=2025/bucket_0000)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 Hive & Metastore' },
      { unitCode: 'U3', topicId: '3.3', label: '3.3 Hive UDFs' },
    ],
  },

  '3.3': {
    topicId: '3.3',
    introduction: {
      definition:
        'A Hive User-Defined Function (UDF) lets developers extend HiveQL with custom Java logic when built-in SQL functions cannot express domain-specific row, aggregate, or table transformations.',
      importance:
        'Bridges declarative SQL simplicity with arbitrary programmatic transformations such as custom PII masking, JSON parsing, or RGPV SGPA calculations.',
      relevance:
        'Directly asked in RGPV Unit III Q1 ("Explain procedure to write user-defined functions in Hive").',
    },
    detailedSections: [
      {
        heading: 'Three Categories of Hive User-Defined Functions',
        paragraphs: [
          'Hive classifies extensible functions by row cardinality between input and output: standard UDF (1 row in → 1 value out), UDAF (many rows in → 1 aggregate value out), and UDTF (1 row in → multiple rows/columns out).',
          'For modern Hive versions with complex data types (`ARRAY`, `MAP`, `STRUCT`), developers extend `GenericUDF` which uses ObjectInspectors to avoid serialization overhead and validate argument types at compile time.',
        ],
        bullets: [
          { lead: 'UDF (Scalar)', text: 'Transforms one input row into one output value (e.g., string normalization, masking).' },
          { lead: 'UDAF (Aggregate)', text: 'Maintains partial aggregation buffers across Mappers and Reducers (e.g., custom weighted average).' },
          { lead: 'UDTF (Tabular)', text: 'Expands a single input row into zero or more output rows (e.g., `explode()`).' },
        ],
      },
    ],
    workingMechanism: {
      title: '7-Step Procedure to Build & Run a Hive UDF',
      steps: [
        { step: '1. Extend UDF Class', detail: 'Create a Java class extending `org.apache.hadoop.hive.ql.exec.UDF`.' },
        { step: '2. Implement evaluate()', detail: 'Write overloaded `evaluate(...)` method taking Text/IntWritable and returning transformed result.' },
        { step: '3. Compile & Package JAR', detail: 'Compile Java class with Hadoop/Hive dependencies and package into `myudf.jar`.' },
        { step: '4. Add JAR to Hive', detail: 'Execute `ADD JAR /path/to/myudf.jar;` in Hive/Beeline session.' },
        { step: '5. Register Function', detail: "Run `CREATE TEMPORARY FUNCTION my_fn AS 'com.rgpv.MyUdf';`." },
        { step: '6. Invoke in HiveQL', detail: 'Call `SELECT my_fn(col_name) FROM my_table;`.' },
        { step: '7. Drop When Done', detail: 'Run `DROP TEMPORARY FUNCTION my_fn;` when no longer needed.' },
      ],
    },
    codeExample: {
      title: 'Custom Java Hive UDF + Registration Commands',
      code: `public class ToUpperGrade extends org.apache.hadoop.hive.ql.exec.UDF {
  public String evaluate(String input) {
    return input == null ? null : input.trim().toUpperCase();
  }
}
-- In Hive CLI:
ADD JAR /home/user/grade-udf.jar;
CREATE TEMPORARY FUNCTION upper_grade AS 'com.rgpv.ToUpperGrade';
SELECT roll_no, upper_grade(grade) FROM results;`,
      lineByLine: [
        { line: 'extends UDF', explanation: 'Marks class as a row-level 1-to-1 Hive User-Defined Function.' },
        { line: 'evaluate(String input)', explanation: 'Hive discovers and invokes evaluate() automatically per row.' },
        { line: 'ADD JAR ...', explanation: 'Distributes JAR across YARN/MapReduce worker tasks.' },
        { line: 'CREATE TEMPORARY FUNCTION', explanation: 'Binds SQL alias upper_grade to the Java class.' },
      ],
    },
    examples: {
      beginner: 'Like adding your own custom `=CALCGPA()` formula inside Excel when built-in `SUM` and `AVG` aren’t enough.',
      technical: 'A UDTF `explode(tags_array)` converts 1 blog-post row containing 5 tags into 5 separate rows for tag-frequency counting.',
    },
    comparisonTable: {
      title: 'UDF vs. UDAF vs. UDTF',
      headers: ['Type', 'Input → Output Cardinality', 'Example'],
      rows: [
        ['UDF', '1 Row → 1 Scalar Value', 'UPPER(), custom PII hash'],
        ['UDAF', 'N Rows → 1 Aggregate Value', 'SUM(), AVG(), custom median'],
        ['UDTF', '1 Row → N Rows (Table)', 'EXPLODE(array), JSON_TUPLE'],
      ],
    },
    applications: ['Domain-specific PII anonymization', 'Custom geospatial & NLP tokenization inside HiveQL'],
    examPrep: {
      keyDefinitions: ['Hive UDF: Custom Java extension implementing evaluate() to process row-level transformations inside HiveQL.'],
      pointsToRemember: ['Write all 7 steps + `ADD JAR` + `CREATE TEMPORARY FUNCTION` exact SQL syntax!'],
      shortQuestions: [{ q: 'Which method must every simple Hive UDF implement?', a: 'The `evaluate()` method.' }],
      longQuestions: [
        {
          q: 'Explain the complete procedure to write and execute user-defined functions in Hive.',
          pyqRef: 'Unit III Q1',
          outline: ['Define UDF, UDAF & UDTF comparison', 'List all 7 implementation & registration steps', 'Include Java evaluate() + ADD JAR HiveQL snippet'],
        },
      ],
      diagramToPractice: 'Java Class → JAR → ADD JAR → CREATE FUNCTION → HiveQL SELECT',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 Hive & Metastore' },
      { unitCode: 'U3', topicId: '3.2', label: '3.2 HiveQL & Tables' },
    ],
  },

  '3.4': {
    topicId: '3.4',
    introduction: {
      definition:
        'Apache Pig is a high-level procedural dataflow platform built on Hadoop whose scripting language, Pig Latin, compiles multi-step ETL transformations into MapReduce/Tez jobs using a flexible nested data model (Atom, Tuple, Bag, Map).',
      importance:
        'Excels at processing semi-structured, schema-optional, and nested logs with 10× fewer lines of code than raw Java MapReduce.',
      relevance:
        'Frequently tested in RGPV Unit III for Pig data types (Q8) and Pig Latin WordCount programs (Q2).',
    },
    detailedSections: [
      {
        heading: 'Pig Primitive & Complex Data Model',
        paragraphs: [
          'Pig supports scalar types—Numeric (`int`, `long`, `float`, `double`, `biginteger`, `bigdecimal`), Text/Boolean (`chararray`, `boolean`), and `bytearray` (raw unknown bytes)—plus four nested structures: Atom (any scalar), Tuple `(a, b, c)` (ordered fields), Bag `{(1,a), (2,b)}` (unordered collection of tuples allowing duplicates), and Map `[key#value]` (chararray keys mapped to values).',
        ],
      },
    ],
    codeExample: {
      title: 'Pig Latin Word-Count Program (Line-by-Line)',
      code: `A = LOAD 'input.txt' USING TextLoader() AS (line:chararray);
B = FOREACH A GENERATE FLATTEN(TOKENIZE(line)) AS word;
C = GROUP B BY word;
D = FOREACH C GENERATE group AS word, COUNT(B) AS count;
STORE D INTO 'output';`,
      lineByLine: [
        { line: 'A = LOAD ...', explanation: 'Reads text lines into relation A with schema (line:chararray).' },
        { line: 'FLATTEN(TOKENIZE(line))', explanation: 'TOKENIZE splits line into a bag of words; FLATTEN unnests each word into its own tuple row.' },
        { line: 'C = GROUP B BY word', explanation: 'Groups identical words into bags: (word, {(word),(word)...}).' },
        { line: 'COUNT(B)', explanation: 'Counts tuples in each word bag and outputs (word, count).' },
        { line: 'STORE D INTO ...', explanation: 'Triggers lazy execution of MapReduce jobs and saves output to HDFS.' },
      ],
    },
    examples: {
      beginner: 'Atom = `"CS702"`; Tuple = `(101, "Anurag", 90)`; Bag = `{(101,"Anurag"), (102,"Riya")}`; Map = `["sem"#7, "branch"#"CSE"]`.',
      technical: 'Clickstream ETL scripts load raw server logs without pre-registering Hive schemas, tokenize URLs, filter bots, and dump aggregated Parquet files.',
    },
    applications: ['Yahoo/enterprise unstructured log ETL', 'Rapid prototyping of multi-stage MapReduce pipelines'],
    examPrep: {
      keyDefinitions: ['Bag in Pig: Unordered, potentially duplicate collection of Tuples enclosed in `{ }`.'],
      pointsToRemember: ['Memorize the 5-line Pig WordCount program (`LOAD`, `FLATTEN(TOKENIZE)`, `GROUP`, `COUNT`, `STORE`).'],
      shortQuestions: [{ q: 'What is `bytearray` in Pig?', a: 'Default raw binary data type assigned when a field’s type is unspecified in Schema-on-Read.' }],
      longQuestions: [
        {
          q: 'Discuss various data types in Pig and write a Word-Count program in Pig Latin.',
          pyqRef: 'Unit III Q2, Q8',
          outline: ['Explain Numeric, Text, Bytearray & Complex (Atom/Tuple/Bag/Map) types', 'Draw nested data model diagram', 'Write 5-line Pig WordCount script & explain each operator'],
        },
      ],
      diagramToPractice: 'Pig Nested Data Model (Atom → Tuple → Bag → Map)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.5', label: '3.5 Pig Modes & Ops' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 Hive vs Pig vs MR' },
    ],
  },

  '3.5': {
    topicId: '3.5',
    introduction: {
      definition:
        'Apache Pig executes scripts in either Local Mode (single JVM on local disk) or MapReduce/Tez Mode (distributed Hadoop cluster), powered by rich relational operators (`LOAD`, `FILTER`, `FOREACH`, `GROUP`, `COGROUP`, `JOIN`, `STORE`).',
      importance:
        'Developers debug scripts instantaneously in Local mode on sample files, then run identical scripts unchanged across petabyte HDFS clusters.',
      relevance:
        'Tested in RGPV Unit III Q7 ("List and explain relational operators in Pig").',
    },
    detailedSections: [
      {
        heading: 'Execution Modes & Lazy Evaluation',
        paragraphs: [
          'Local Mode (`pig -x local`) reads local files inside a single JVM—ideal for unit testing. MapReduce Mode (`pig -x mapreduce`, default) compiles Pig Latin into MapReduce DAGs over HDFS/YARN. Pig can run interactively via Grunt shell, batch via `pig script.pig`, or embedded in Java.',
          'Pig uses Lazy Evaluation: relational assignments build an execution plan in memory and trigger actual cluster jobs only when `DUMP` or `STORE` is reached.',
        ],
      },
    ],
    examples: {
      beginner: '`FILTER` keeps matching rows (like SQL `WHERE`); `FOREACH...GENERATE` transforms columns (like SQL `SELECT`); `GROUP` groups 1 relation while `COGROUP` groups 2+ relations by key.',
      technical: 'Running `SPLIT logs INTO errors IF code >= 500, ok IF code < 500;` routes clean vs failing HTTP logs in a single pass.',
    },
    comparisonTable: {
      title: 'Pig Execution Modes & Key Operators',
      headers: ['Operator / Mode', 'Category', 'Behavior'],
      rows: [
        ['Local (`-x local`)', 'Execution Mode', 'Single JVM, local FS, fast debugging'],
        ['MapReduce (`-x mapreduce`)', 'Execution Mode', 'Distributed YARN + HDFS cluster'],
        ['LOAD / STORE / DUMP', 'I/O', 'Read input, write HDFS output, or print to screen'],
        ['FILTER / FOREACH / DISTINCT', 'Row/Column Ops', 'Filter tuples, project/transform fields, deduplicate'],
        ['GROUP / COGROUP / JOIN / SPLIT', 'Relational Ops', 'Group 1 relation, co-group multiple, join keys, split streams'],
      ],
    },
    applications: ['Multi-branch log splitting & cleansing', 'Preparing ML training datasets from raw HDFS logs'],
    examPrep: {
      keyDefinitions: ['Lazy Evaluation in Pig: Deferring MapReduce job execution until an output trigger (`STORE` or `DUMP`) is encountered.'],
      pointsToRemember: ['List at least 10 Pig relational operators cleanly (`LOAD`, `STORE`, `DUMP`, `FILTER`, `FOREACH`, `GROUP`, `COGROUP`, `JOIN`, `ORDER`, `DISTINCT`, `UNION`, `SPLIT`, `LIMIT`).'],
      shortQuestions: [{ q: 'Difference between `GROUP` and `COGROUP`?', a: '`GROUP` collects tuples from a single relation by key; `COGROUP` groups tuples from two or more relations by common key.' }],
      longQuestions: [
        {
          q: 'List and explain relational operators and execution modes in Apache Pig.',
          pyqRef: 'Unit III Q7',
          outline: ['Explain Local vs MapReduce modes & Grunt shell', 'Explain Lazy Evaluation', 'List & define 12 relational operators with syntax'],
        },
      ],
      diagramToPractice: 'Pig Script → Logical Plan → Optimizer → MapReduce DAG',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Pig Latin Model' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 Hive vs Pig vs MR' },
    ],
  },

  '3.6': {
    topicId: '3.6',
    introduction: {
      definition:
        'Comparing Apache Hive, Apache Pig, and raw Java MapReduce clarifies when teams choose declarative SQL warehousing, procedural ETL dataflows, or low-level custom parallel programming.',
      importance:
        'Architects choose the right abstraction level to maximize team productivity without sacrificing performance.',
      relevance:
        'Core conceptual synthesis topic closing Unit 3.',
    },
    detailedSections: [
      {
        heading: 'Choosing the Right Processing Engine',
        paragraphs: [
          'Hive provides declarative SQL (`HiveQL`) backed by a Metastore—best for BI analysts querying structured/partitioned data warehouses. Pig provides procedural dataflow scripting (`Pig Latin`) that handles nested, schema-optional data effortlessly—best for ETL engineers.',
          'Raw MapReduce in Java gives maximum fine-grained control over custom Partitioners, RecordReaders, and binary optimizations at the cost of verbose boilerplate.',
        ],
      },
    ],
    examples: {
      beginner: 'Hive = ordering food by menu name (declarative); Pig = giving step-by-step recipe instructions (procedural); MapReduce = building the kitchen appliances yourself.',
      technical: 'A 150-line Java MapReduce join collapses to 6 lines of Pig Latin or 3 lines of HiveQL.',
    },
    comparisonTable: {
      title: 'Apache Hive vs. Apache Pig vs. Java MapReduce',
      headers: ['Dimension', 'Apache Hive', 'Apache Pig', 'Java MapReduce'],
      rows: [
        ['Language Type', 'Declarative (HiveQL)', 'Procedural Dataflow (Pig Latin)', 'Imperative Java code'],
        ['Target Users', 'Data Analysts & BI tools', 'ETL & Data Engineers', 'Systems Programmers'],
        ['Schema Requirement', 'Requires Metastore schema', 'Optional (Schema-on-Read)', 'No built-in schema'],
        ['Nested Data', 'Supported (ARRAY/MAP/STRUCT)', 'First-class (Tuple/Bag/Map)', 'Manual serialization'],
        ['Code Conciseness', 'Very concise (SQL)', 'Concise (~10× less than Java)', 'Verbose (~100+ lines)'],
      ],
    },
    applications: ['BI dashboards (Hive)', 'Raw log ETL pipelines (Pig)', 'Custom binary graph algorithms (MapReduce)'],
    examPrep: {
      keyDefinitions: ['Declarative vs Procedural: Hive specifies WHAT result is wanted; Pig specifies HOW data flows step-by-step.'],
      pointsToRemember: ['Both Hive and Pig compile down to MapReduce/Tez/Spark DAGs under the hood!'],
      shortQuestions: [{ q: 'When is Pig preferred over Hive?', a: 'When processing unstructured/nested semi-structured logs without pre-registering Metastore schemas.' }],
      longQuestions: [
        {
          q: 'Compare Apache Hive, Apache Pig, and MapReduce with suitable use cases.',
          outline: ['Define all 3 tools', 'Present 5-row comparison table', 'Provide ETL vs BI vs Custom processing examples'],
        },
      ],
      diagramToPractice: 'HiveQL / Pig Latin → Compiler → YARN/MapReduce Execution',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 Hive & Metastore' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Pig Latin Model' },
    ],
  },

  '4.1': {
    topicId: '4.1',
    introduction: {
      definition:
        'NoSQL ("Not Only SQL") encompasses non-relational databases designed for horizontal scaling across commodity nodes, flexible schema evolution, and high-throughput distributed reads/writes under BASE semantics.',
      importance:
        'Traditional relational ACID locking and rigid foreign-key joins hit scalability bottlenecks on globally distributed web, IoT, and social-feed workloads.',
      relevance:
        'Tested heavily in RGPV Unit IV (Q1, Q3, Q4, Q5, Q7, Q8).',
    },
    detailedSections: [
      {
        heading: 'ACID (RDBMS) vs. BASE (NoSQL)',
        paragraphs: [
          'Relational systems prioritize ACID (Atomicity, Consistency, Isolation, Durability) with strict schemas and vertical scaling. Distributed NoSQL systems frequently adopt BASE: Basically Available (cluster always answers reads/writes), Soft-state (state may temporarily diverge during async replication), and Eventual Consistency (all replicas converge once writes propagate).',
        ],
      },
    ],
    examples: {
      beginner: 'An ATM withdrawal needs ACID (balance must never go wrong); a YouTube video like counter uses BASE (seeing 10,412 vs 10,415 likes for 2 seconds is totally fine).',
      technical: 'E-commerce shopping carts and user-profile catalogs use MongoDB/DynamoDB to add new product attributes (like shoe size or battery mAh) without running locking `ALTER TABLE` migrations.',
    },
    comparisonTable: {
      title: 'Relational DBMS (SQL) vs. NoSQL Databases',
      headers: ['Dimension', 'Relational DBMS', 'NoSQL Databases'],
      rows: [
        ['Data Model', 'Normalized tables (rows & columns)', 'Key-Value, Document, Column-Family, Graph'],
        ['Schema', 'Fixed predefined schema', 'Dynamic / schema-less flexibility'],
        ['Scaling', 'Primarily Vertical (Scale-Up)', 'Horizontal Sharding (Scale-Out)'],
        ['Transactions', 'Strong multi-table ACID', 'BASE / Eventual (tunable ACID per doc/partition)'],
        ['Examples', 'MySQL, PostgreSQL, Oracle', 'MongoDB, Redis, Cassandra, Neo4j'],
      ],
    },
    applications: ['E-commerce catalogs & carts', 'Real-time gaming leaderboards & IoT telemetry', 'Social feeds & fraud graphs'],
    examPrep: {
      keyDefinitions: ['BASE: Basically Available, Soft-state, Eventual Consistency—availability-focused distributed consistency model.'],
      pointsToRemember: ['Clarify "Not Only SQL"—NoSQL complements RDBMS rather than replacing it everywhere.'],
      shortQuestions: [{ q: 'List 4 limitations of NoSQL compared to RDBMS.', a: 'No universal SQL standard, weaker multi-record joins, application-side modeling, and varying eventual consistency trade-offs.' }],
      longQuestions: [
        {
          q: 'What is NoSQL? Explain its characteristics, advantages, and differentiate it from RDBMS.',
          pyqRef: 'Unit IV Q1, Q3, Q4, Q5, Q7, Q8',
          outline: ['Define NoSQL & BASE', 'List 5 key characteristics & advantages', 'Present RDBMS vs NoSQL table', 'Cite 4 real industry applications'],
        },
      ],
      diagramToPractice: 'ACID (Strict Central Lock) vs. BASE (Distributed Replicated Convergence)',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.2', label: '4.2 CAP Theorem' },
      { unitCode: 'U4', topicId: '4.3', label: '4.3 4 NoSQL Models' },
    ],
  },

  '4.2': {
    topicId: '4.2',
    introduction: {
      definition:
        "Brewer's CAP Theorem states that in any distributed data store, it is impossible to simultaneously guarantee all three properties: Consistency (C — every read sees the most recent write), Availability (A — every non-failing node returns a non-error response), and Partition Tolerance (P — cluster continues operating despite dropped network messages between nodes).",
      importance:
        'Since real networks always suffer occasional link drops (P is mandatory), architects must choose whether their distributed database behaves as CP or AP during a network partition.',
      relevance:
        'Governs every distributed database selection (MongoDB/HBase vs. Cassandra/DynamoDB).',
    },
    detailedSections: [
      {
        heading: 'CP vs. AP During a Network Split',
        paragraphs: [
          'Suppose Node 1 and Node 2 hold replicas of account balance X, and the network cable between them disconnects (Partition P occurs). If a client writes to Node 1, Node 2 cannot receive the update.',
          'A CP system (HBase, MongoDB default majority write/read, ZooKeeper) rejects writes/reads on the disconnected minority partition to prevent stale data (sacrificing Availability for Consistency). An AP system (Cassandra, CouchDB, DynamoDB) accepts reads/writes on both sides and reconciles conflicts afterward (sacrificing strict Consistency for Availability).',
        ],
      },
    ],
    examples: {
      beginner: 'Two bank branches lose phone connection: CP closes withdrawals until the line returns (never double-spends); AP lets both branches accept deposits and reconciles ledgers at night.',
      technical: 'Cassandra lets developers tune CAP per query using quorum formulas: `R + W > N` achieves strong consistency across N replicas.',
    },
    comparisonTable: {
      title: 'CAP Classifications & Database Examples',
      headers: ['Choice', 'Guarantees', 'Sacrifices During Partition', 'Real Examples'],
      rows: [
        ['CA', 'Consistency + Availability', 'Cannot tolerate network partition', 'Single-node MySQL / PostgreSQL'],
        ['CP', 'Consistency + Partition Tolerance', 'Minority partition rejects requests', 'MongoDB, HBase, ZooKeeper, Redis Cluster'],
        ['AP', 'Availability + Partition Tolerance', 'May serve stale reads temporarily', 'Apache Cassandra, CouchDB, DynamoDB'],
      ],
    },
    applications: ['Banking & inventory locks (CP)', 'Social-media feeds, DNS & shopping carts (AP)'],
    examPrep: {
      keyDefinitions: ['CAP Theorem: Distributed system theorem proving only two of Consistency, Availability, and Partition Tolerance hold simultaneously during network splits.'],
      pointsToRemember: ['Draw the C–A–P triangle with CA, CP, and AP labeled on the three edges!'],
      shortQuestions: [{ q: 'Why are distributed systems forced to choose between CP and AP?', a: 'Network partitions (P) are unavoidable in real distributed hardware, leaving a choice between C or A during splits.' }],
      longQuestions: [
        {
          q: 'State and explain Brewer’s CAP Theorem with CP vs AP examples.',
          outline: ['Define C, A, and P formally', 'Draw CAP Triangle diagram', 'Trace a 2-node network partition scenario', 'Compare CA, CP & AP systems in table'],
        },
      ],
      diagramToPractice: 'C–A–P Triangle with CA / CP / AP Edge Labels',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 NoSQL & BASE' },
      { unitCode: 'U4', topicId: '4.3', label: '4.3 4 NoSQL Models' },
    ],
  },

  '4.3': {
    topicId: '4.3',
    introduction: {
      definition:
        'NoSQL databases fall into four architectural data models: Key-Value stores, Document stores, Column-Family (Wide-Column) stores, and Graph databases.',
      importance:
        'Matching data shape and query patterns to the right NoSQL model avoids awkward workarounds and delivers 10–100× performance gains.',
      relevance:
        'Tested directly in RGPV Unit IV Q2 and Extra Q3.',
    },
    detailedSections: [
      {
        heading: 'How the Four Models Store & Query Data',
        paragraphs: [
          'Key-Value stores (Redis, Amazon DynamoDB) act like giant distributed hash tables mapping opaque keys to values—O(1) speed for caching and sessions. Document stores (MongoDB, CouchDB) store nested JSON/BSON documents indexed by arbitrary internal fields.',
          'Column-Family stores (Apache Cassandra, HBase) store sparse, wide rows grouped into column families optimized for massive write throughput and time-series scans. Graph databases (Neo4j) store vertices and typed edges natively (index-free adjacency) for instant multi-hop traversals.',
        ],
      },
    ],
    examples: {
      beginner: 'Key-Value = coat-check ticket; Document = complete student profile folder; Column-Family = sparse spreadsheet; Graph = mind-map of connections.',
      technical: 'Finding "friends of friends who bought shoes" takes 5 self-JOINs in SQL (seconds) vs. 1 ms native edge traversal in Neo4j.',
    },
    comparisonTable: {
      title: 'Four NoSQL Database Models Compared',
      headers: ['Model', 'Data Structure', 'Ideal Workload', 'Top Examples'],
      rows: [
        ['Key-Value', 'Key → Opaque Value blob', 'Caching, sessions, rate limiters', 'Redis, DynamoDB, Riak'],
        ['Document', 'JSON / BSON nested objects', 'Catalogs, CMS, user profiles', 'MongoDB, CouchDB'],
        ['Column-Family', 'RowKey → Column Families', 'IoT time-series, write-heavy logs', 'Cassandra, HBase'],
        ['Graph', 'Nodes + Directed Edges + Props', 'Social graphs, fraud rings, routes', 'Neo4j, Amazon Neptune'],
      ],
    },
    applications: ['Redis session caching', 'MongoDB product catalogs', 'Cassandra IoT telemetry', 'Neo4j fraud detection'],
    examPrep: {
      keyDefinitions: ['Index-Free Adjacency: Graph DB property where each node physically points to its neighbors for O(1) hop traversal.'],
      pointsToRemember: ['Name all 4 models + 2 real databases + 1 concrete use case for each.'],
      shortQuestions: [{ q: 'Which NoSQL model best suits social-network shortest-path queries?', a: 'Graph database (e.g., Neo4j), because edge traversals avoid expensive relational JOINs.' }],
      longQuestions: [
        {
          q: 'Discuss the four types of NoSQL databases with examples and industry applications.',
          pyqRef: 'Unit IV Q2, Q6',
          outline: ['Define NoSQL taxonomy', 'Explain Key-Value, Document, Column-Family & Graph models', 'Include 4-row comparison table', 'Cite industry applications for each'],
        },
      ],
      diagramToPractice: '4-Model NoSQL Classification Matrix',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.4', label: '4.4 MongoDB & BSON' },
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Graphs & Centrality' },
    ],
  },

  '4.4': {
    topicId: '4.4',
    introduction: {
      definition:
        'MongoDB is a leading distributed Document database storing records as BSON (Binary JSON) documents inside schema-flexible Collections, organized under Databases.',
      importance:
        'Maps naturally to application objects (JavaScript/Python/Java) while supporting rich secondary indexes, nested arrays, and horizontal scaling.',
      relevance:
        'Core component of MEAN/MERN full-stack web and Big Data ingestion architectures.',
    },
    detailedSections: [
      {
        heading: 'BSON Format & Embedding vs. Referencing',
        paragraphs: [
          'BSON extends JSON with fast binary length prefixes and richer types (`ObjectId`, `Date`, `Int64`, `Decimal128`, `BinData`). Every document automatically receives a unique 12-byte `_id` primary key (4B timestamp + 5B random + 3B counter).',
          'In MongoDB schema design, one-to-few relationships (e.g., 3 shipping addresses on a user) are Embedded inside the parent document for single-read speed, while unbounded one-to-many logs/comments are Referenced via `_id` to avoid hitting the 16 MB BSON document limit.',
        ],
      },
    ],
    examples: {
      beginner: 'Instead of splitting one student across `Students`, `Phones`, and `Addresses` SQL tables, MongoDB keeps the whole student profile in one BSON document.',
      technical: 'An e-commerce product stores variable specs `{ cpu: "M3", ram: "16GB" }` alongside `{ fabric: "Cotton", size: "L" }` in the same `products` collection.',
    },
    comparisonTable: {
      title: 'SQL vs. MongoDB Terminology & Design',
      headers: ['SQL Concept', 'MongoDB Equivalent', 'Notes'],
      rows: [
        ['Database', 'Database', 'Logical namespace of collections'],
        ['Table', 'Collection', 'Schema-flexible container of documents'],
        ['Row', 'BSON Document', 'Max 16 MB; auto-indexed `_id` primary key'],
        ['JOIN', 'Embedded Sub-doc / `$lookup`', 'Embed 1-to-few; reference unbounded 1-to-many'],
      ],
    },
    applications: ['E-commerce dynamic product catalogs', 'Content Management Systems & mobile user backends'],
    examPrep: {
      keyDefinitions: ['BSON: Binary-encoded serialization of JSON-like documents adding native Date, ObjectId, and numeric types.'],
      pointsToRemember: ['State the 16 MB max BSON document limit and the 12-byte ObjectId structure.'],
      shortQuestions: [{ q: 'When should you Reference instead of Embed in MongoDB?', a: 'When child sub-documents grow unboundedly (1-to-millions) or are queried independently.' }],
      longQuestions: [
        {
          q: 'Explain MongoDB architecture, BSON document model, and schema design principles.',
          outline: ['Map SQL → MongoDB terminology', 'Draw sample BSON document diagram', 'Explain ObjectId & 16 MB limit', 'Contrast Embedding vs Referencing'],
        },
      ],
      diagramToPractice: 'Database → Collection → BSON Document Hierarchy Diagram',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.5', label: '4.5 MongoDB CRUD' },
      { unitCode: 'U4', topicId: '4.6', label: '4.6 Indexing & Sharding' },
    ],
  },

  '4.5': {
    topicId: '4.5',
    introduction: {
      definition:
        'MongoDB exposes expressive JavaScript/JSON CRUD operations (`insertOne`, `find`, `updateOne`, `deleteOne`) and a multi-stage Aggregation Pipeline (`$match`, `$group`, `$sort`, `$project`, `$lookup`) for server-side analytics.',
      importance:
        'Allows filtering, atomic field updates, and analytical grouping directly inside the database cluster without pulling raw documents into application memory.',
      relevance:
        'Essential practical skill for MERN/MEAN projects and MongoDB exam questions.',
    },
    detailedSections: [
      {
        heading: 'CRUD Semantics & Multi-Stage Aggregation Pipeline',
        paragraphs: [
          'Single-document writes (`insertOne`, `updateOne`, `deleteOne`) in MongoDB are always atomic at the document level under WiredTiger storage engine concurrency control, using `$set`, `$inc`, `$push`, and `$unset` update operators.',
          'The Aggregation Framework models analytics as a UNIX-like data pipeline: documents pass sequentially through stages (`$match` → `$project` → `$unwind` → `$group` → `$sort`), enabling index utilization early in the pipeline.',
        ],
        bullets: [
          { lead: 'Query Projection', text: 'Passing `{ field: 1, _id: 0 }` reduces wire payload size and enables covered index queries.' },
          { lead: 'Pipeline Optimization', text: 'Placing `$match` and `$sort` before `$group` reduces the working set size in RAM.' },
          { lead: '$lookup Stage', text: 'Performs left outer joins across collections when normalized references are unavoidable.' },
        ],
      },
    ],
    codeExample: {
      title: 'MongoDB CRUD & Aggregation Pipeline (Line-by-Line)',
      code: `db.students.insertOne({ roll: 101, name: "Anurag", sem: 7, marks: 89 });
db.students.find({ sem: 7, marks: { $gte: 75 } }, { name: 1, marks: 1, _id: 0 });
db.students.updateOne({ roll: 101 }, { $set: { marks: 92 } });
db.students.aggregate([
  { $match: { sem: 7 } },
  { $group: { _id: "$sem", avgMarks: { $avg: "$marks" }, count: { $sum: 1 } } },
  { $sort: { avgMarks: -1 } }
]);`,
      lineByLine: [
        { line: 'insertOne({...})', explanation: 'Inserts a single BSON document and auto-generates `_id`.' },
        { line: 'find(filter, projection)', explanation: 'Filters `sem == 7` and `marks >= 75`, returning only `name` and `marks`.' },
        { line: 'updateOne(..., { $set: ... })', explanation: 'Atomically updates only `marks` without overwriting other fields.' },
        { line: '$match → $group → $sort', explanation: 'Aggregation stages filter first (using index), compute avg/count per semester, and sort descending.' },
      ],
      sampleIO: `Output of aggregate: [ { _id: 7, avgMarks: 84.5, count: 42 } ]`,
    },
    examples: {
      beginner: '`$match` acts like SQL `WHERE`, `$group` acts like SQL `GROUP BY`, and `$project` acts like SQL `SELECT` column picking.',
      technical: 'Placing `$match` as Stage 1 in `aggregate()` allows MongoDB to use B-Tree indexes before scanning documents into memory.',
    },
    applications: ['Live analytics dashboards via Aggregation Pipeline', 'Atomic inventory counters (`$inc`) in checkout flows'],
    examPrep: {
      keyDefinitions: ['Aggregation Pipeline: Multi-stage framework transforming collections sequentially through `$match`, `$group`, `$project`, and `$sort`.'],
      pointsToRemember: ['Always put `$match` before `$group` to leverage indexes and cut pipeline memory!'],
      shortQuestions: [{ q: 'Why use `$set` inside `updateOne`?', a: 'Without `$set`, MongoDB replaces the entire document instead of modifying only the target field.' }],
      longQuestions: [
        {
          q: 'Explain MongoDB CRUD operations and the Aggregation Pipeline with examples.',
          outline: ['Explain Create/Read/Update/Delete methods', 'Write clean insertOne, find, updateOne, deleteOne syntax', 'Explain Aggregation Pipeline stages ($match, $group, $sort)', 'Include worked query example'],
        },
      ],
      diagramToPractice: 'Collection → [$match] → [$group] → [$sort] → Aggregated Result',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.4', label: '4.4 MongoDB & BSON' },
      { unitCode: 'U4', topicId: '4.6', label: '4.6 Indexing & Sharding' },
    ],
  },

  '4.6': {
    topicId: '4.6',
    introduction: {
      definition:
        'MongoDB achieves fast queries using B-Tree Indexes, High Availability via Replica Sets (Primary + Secondaries with automatic failover), and horizontal Scale-Out via Sharding (Shards + Config Servers + `mongos` router).',
      importance:
        'Directly tested in RGPV Unit IV Q9 ("Explain process of sharding in MongoDB").',
      relevance:
        'Enables MongoDB to scale beyond single-machine RAM/disk limits to multi-terabyte production workloads.',
    },
    workingMechanism: {
      title: 'MongoDB Sharding Architecture & Setup Process',
      steps: [
        { step: '1. Sharded Cluster Roles', detail: 'Shards (each a Replica Set holding subset of chunks), Config Servers (store chunk metadata), and `mongos` (stateless query router).' },
        { step: '2. Choose Shard Key', detail: 'Pick a high-cardinality, evenly distributed field (e.g., hashed `userId` or compound `{region, id}`).' },
        { step: '3. Enable Sharding', detail: 'Run `sh.enableSharding("db")` and `sh.shardCollection("db.col", { key: "hashed" })`.' },
        { step: '4. Chunk Split & Balance', detail: 'MongoDB splits data into 64/128 MB chunks and the Balancer migrates chunks evenly across Shards; `mongos` routes queries to targeted shards.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Replica Sets & Shard Key Pitfalls',
        paragraphs: [
          'A Replica Set maintains one Primary (receives writes, logs to `oplog`) and multiple Secondaries (replicate `oplog` asynchronously). If Primary fails, remaining members hold a Raft-like election within seconds.',
          'Choosing a monotonically increasing shard key (like timestamp) sends 100% of new writes to the last shard—creating a severe write hotspot; hashed shard keys spread writes uniformly.',
        ],
      },
    ],
    examples: {
      beginner: 'An encyclopedia split across 4 volumes (A–F, G–L, M–R, S–Z) with an index guide at the front (`mongos` + Config Servers) lets readers open only the needed volume.',
      technical: 'Sharding a 10 TB `orders` collection by `{ customer_id: "hashed" }` across 5 shards keeps targeted lookups fast on a single shard.',
    },
    applications: ['Multi-terabyte SaaS & IoT deployments', 'Zero-downtime rolling upgrades via Replica Sets'],
    examPrep: {
      keyDefinitions: [
        'Sharding: Horizontal partitioning of data chunks across multiple MongoDB servers/replica sets.',
        'mongos: Query router directing client requests to the appropriate shard(s) using Config Server metadata.',
      ],
      pointsToRemember: ['Name all 3 sharding components: Shards, Config Servers, and `mongos`.'],
      shortQuestions: [{ q: 'What causes a write hotspot in sharding?', a: 'Using a monotonically increasing shard key (like timestamp or auto-increment ID) without hashing.' }],
      longQuestions: [
        {
          q: 'Explain the architecture and process of sharding in MongoDB.',
          pyqRef: 'Unit IV Q9',
          outline: ['Define Sharding & Replica Sets', 'Draw Client → mongos ↔ Config Servers → Shard 1/2/3 diagram', 'Explain 6-step sharding process', 'Discuss good vs poor shard keys'],
        },
      ],
      diagramToPractice: 'Client → mongos Router ↔ Config Servers → Shard 1 / Shard 2 / Shard 3',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.4', label: '4.4 MongoDB & BSON' },
      { unitCode: 'U1', topicId: '1.5', label: '1.5 Scale-Out Clusters' },
    ],
  },

  '5.1': {
    topicId: '5.1',
    introduction: {
      definition:
        'A social network is mathematically modeled as a graph G = (V, E), where vertices V represent entities/users and edges E represent relationships (friendships, follows, interactions), analyzed using Degree, Betweenness, and Closeness centrality metrics.',
      importance:
        'Graph modeling enables mathematical discovery of influencers, gatekeepers, information spread, and fraud rings.',
      relevance:
        'Powers LinkedIn connection suggestions, Instagram/X influencer ranking, and epidemiological contact tracing.',
    },
    detailedSections: [
      {
        heading: 'Centrality Metrics & Structural Properties',
        paragraphs: [
          'Degree Centrality counts immediate neighbors (local popularity). Betweenness Centrality measures how many shortest paths between other pairs pass through node v—identifying vital bridges/brokers. Closeness Centrality is the inverse of average shortest-path distance from node v to all other nodes—identifying who spreads messages fastest.',
        ],
      },
    ],
    formula: {
      title: 'Social Graph Centrality Definitions',
      expression: `Degree Centrality:      C_D(v) = deg(v) / (N - 1)
Closeness Centrality:   C_C(v) = (N - 1) / SUM_{u != v} d(u, v)
Betweenness Centrality: C_B(v) = SUM_{s != v != t} [ σ_st(v) / σ_st ]`,
      variables: [
        { symbol: 'N', meaning: 'Total number of vertices |V| in the graph.' },
        { symbol: 'd(u, v)', meaning: 'Shortest-path hop distance between u and v.' },
        { symbol: 'σ_st', meaning: 'Total shortest paths from s to t; σ_st(v) = paths passing through v.' },
      ],
    },
    examples: {
      beginner: 'In college, the student who knows the most people has highest Degree; the student connecting CSE and Mechanical clubs has highest Betweenness.',
      technical: 'Fraud analytics flags bank accounts with unusually high Betweenness linking disparate stolen-card clusters.',
    },
    applications: ['Influencer & key-opinion-leader discovery', 'Financial fraud & money-laundering network detection'],
    examPrep: {
      keyDefinitions: ['Social Network Graph: G = (V, E) modeling actors as vertices and social ties as directed or undirected edges.'],
      pointsToRemember: ['Define G=(V,E), Directed vs Undirected, and all 3 Centrality metrics cleanly.'],
      shortQuestions: [{ q: 'Give an example of Directed vs Undirected social networks.', a: 'Facebook friendships are undirected (symmetric); X/Twitter follows are directed (asymmetric).' }],
      longQuestions: [
        {
          q: 'Explain social network as a graph, social network mining, and its applications.',
          pyqRef: 'Unit V Q1, Q2',
          outline: ['Define G=(V,E) & edge types', 'Explain Degree, Betweenness & Closeness Centrality', 'Explain mining tasks & applications (marketing, fraud, link prediction)'],
        },
      ],
      diagramToPractice: 'Labeled Graph Showing High-Degree Hub vs. High-Betweenness Bridge Node',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Community Detection' },
      { unitCode: 'U5', topicId: '5.3', label: '5.3 PageRank & Links' },
    ],
  },

  '5.2': {
    topicId: '5.2',
    introduction: {
      definition:
        'Community Detection (Graph Clustering) partitions a social graph into densely connected subgroups with sparse inter-group links; the Girvan-Newman algorithm discovers communities divisively by iteratively removing edges with highest Edge Betweenness.',
      importance:
        'Community detection is the most frequently applied mining task in social-network analysis for customer segmentation and targeted recommendations.',
      relevance:
        'Tested directly in RGPV Unit V Q3 and Q4.',
    },
    workingMechanism: {
      title: 'Girvan-Newman Algorithm (Step-by-Step)',
      steps: [
        { step: '1. Compute Edge Betweenness', detail: 'For every edge e, count the number of shortest paths between all vertex pairs passing through e (using BFS from each node).' },
        { step: '2. Remove Bridge Edge', detail: 'Delete the edge(s) with the highest betweenness score (inter-community bridges).' },
        { step: '3. Recompute Dynamically', detail: 'Recalculate betweenness for all remaining edges (crucial because paths shift after removal!).' },
        { step: '4. Stop at Peak Modularity Q', detail: 'Repeat until no edges remain, picking the dendrogram cut maximizing Modularity Q.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Modularity & Alternative Fast Algorithms',
        paragraphs: [
          'Modularity Q measures how much denser intra-community edges are compared to a random graph of the same degree sequence. Because exact Girvan-Newman takes O(m²n) time on dense graphs, massive billion-edge graphs also use Louvain Modularity Optimization or Label Propagation.',
        ],
      },
    ],
    examples: {
      beginner: 'If two circles of friends only talk through one shared classmate, removing that single bridge immediately separates the two circles cleanly.',
      technical: 'LinkedIn clusters alumni and domain engineers into communities to power "People You May Know" and targeted job feeds.',
    },
    applications: ['Customer & interest-group segmentation', 'Epidemic/misinformation containment across bridge links'],
    examPrep: {
      keyDefinitions: ['Edge Betweenness: Number of all-pairs shortest paths traversing a given edge in a graph.'],
      pointsToRemember: ['Emphasize Step 3: you MUST recompute betweenness after each edge removal in Girvan-Newman.'],
      shortQuestions: [{ q: 'What is clustering in Social Network Analysis?', a: 'Grouping tightly connected nodes so intra-cluster edge density is high and inter-cluster edges are sparse.' }],
      longQuestions: [
        {
          q: 'Which mining method is most frequently used for social network graphs? Explain clustering & Girvan-Newman.',
          pyqRef: 'Unit V Q3, Q4',
          outline: ['Identify Community Detection / Clustering', 'Draw 2-community bridge graph', 'Explain 4-step Girvan-Newman algorithm + Modularity', 'List applications'],
        },
      ],
      diagramToPractice: '2 Dense Communities Joined by High-Betweenness Bridge Edge',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Graphs & Centrality' },
      { unitCode: 'U5', topicId: '5.3', label: '5.3 PageRank & Links' },
    ],
  },

  '5.3': {
    topicId: '5.3',
    introduction: {
      definition:
        'PageRank (Larry Page & Sergey Brin) is a link-analysis algorithm that measures node importance in a directed graph by modeling a Random Surfer who follows outgoing links with damping probability d and teleports randomly with probability (1 − d).',
      importance:
        'Revolutionized web search and underpins influence ranking, citation impact scoring, and trust propagation on social graphs.',
      relevance:
        'Classic Big Data graph algorithm runnable via iterative MapReduce or Spark GraphX.',
    },
    formula: {
      title: 'PageRank Power Iteration Formula (with Teleportation)',
      expression: `PR(u) = (1 - d) / N  +  d * SUM_{v in In(u)} [ PR(v) / OutDegree(v) ]`,
      variables: [
        { symbol: 'PR(u)', meaning: 'Importance score of node u (initialized to 1/N across all nodes).' },
        { symbol: 'd', meaning: 'Damping factor (typically 0.85): probability surfer follows an out-link.' },
        { symbol: 'N', meaning: 'Total number of pages/nodes in the graph.' },
        { symbol: 'In(u)', meaning: 'Set of pages v linking into u; each shares rank equally over OutDegree(v).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Solving Dead Ends & Spider Traps',
        paragraphs: [
          'Without teleportation `(1 − d)/N`, two graph anomalies break PageRank: Dead Ends (nodes with 0 outgoing links leak total rank to 0) and Spider Traps (closed subgraphs with no outbound links absorb 100% of rank). Adding random teleportation guarantees an irreducible, aperiodic Markov chain that converges reliably.',
        ],
      },
    ],
    examples: {
      beginner: 'Getting a recommendation letter from a Nobel laureate counts far more than getting 10 letters from unknown blogs—unless that laureate endorses 10,000 people.',
      technical: 'With 4 pages initialized to PR = 0.25 and d = 0.85, running 10 MapReduce/Spark power iterations converges all scores to within 10⁻⁶.',
    },
    applications: ['Search engine web ranking', 'Academic citation influence & Twitter/X "Who to Follow"'],
    examPrep: {
      keyDefinitions: ['Spider Trap: A set of nodes with no outgoing links outside the set, absorbing surfer probability unless teleportation is applied.'],
      pointsToRemember: ['Always write the full formula with `(1 - d)/N` and explain `d = 0.85`.'],
      shortQuestions: [{ q: 'Why does PageRank use damping factor d = 0.85?', a: 'It models a 15% probability of teleporting to a random page, preventing Dead Ends and Spider Traps.' }],
      longQuestions: [
        {
          q: 'Explain PageRank algorithm, Random Surfer model, Dead Ends, and Spider Traps.',
          outline: ['Define Random Surfer intuition', 'Write PageRank iterative formula & define every variable', 'Explain Dead Ends vs Spider Traps & teleportation fix', 'Explain MapReduce implementation briefly'],
        },
      ],
      diagramToPractice: 'Directed 3-Node Link Graph Showing In-Links & Teleportation',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Graphs & Centrality' },
      { unitCode: 'U5', topicId: '5.4', label: '5.4 Collaborative Filter' },
    ],
  },

  '5.4': {
    topicId: '5.4',
    introduction: {
      definition:
        'Collaborative Filtering (CF) predicts a user’s interest in unseen items by analyzing patterns in a sparse User × Item Utility Matrix—either via User-User similarity or Item-Item similarity.',
      importance:
        'Requires zero domain metadata about products/movies; learns purely from historical ratings, clicks, or purchases.',
      relevance:
        'Core recommendation engine paradigm in RGPV Unit V Q1 & Q2.',
    },
    formula: {
      title: 'Cosine Similarity & Weighted Rating Prediction',
      expression: `CosineSim(A, B) = (A · B) / (||A|| * ||B||)
Pred(u, i) = mean(r_u) + SUM_{v in N(u)} [ sim(u,v) * (r_{v,i} - mean(r_v)) ] / SUM |sim(u,v)|`,
      variables: [
        { symbol: 'A, B', meaning: 'Rating vectors of two users (or two items).' },
        { symbol: 'r_{v,i}', meaning: 'Observed rating given by neighbor v to item i.' },
      ],
    },
    detailedSections: [
      {
        heading: 'User-User vs. Item-Item CF & Limitations',
        paragraphs: [
          'User-User CF finds k users whose rating tastes mirror Alice and recommends items they rated highly. Item-Item CF (pioneered by Amazon) finds items similar to ones Alice already bought—much faster and more stable because item relationships change slower than millions of users.',
          'Major CF limitations are Cold-Start (new users or brand-new items have 0 ratings), Data Sparsity (>99% of User×Item matrix cells are empty), and Popularity Bias.',
        ],
      },
    ],
    examples: {
      beginner: '"Students who studied Big Data Notes also opened Cryptography Solved PYQs" is Item-Item Collaborative Filtering.',
      technical: 'Suppose User A rated [5, 3, 0] and User B rated [4, 3, 5]; high Cosine similarity predicts User A will rate Item 3 ~4.5/5.',
    },
    comparisonTable: {
      title: 'User-User CF vs. Item-Item CF',
      headers: ['Dimension', 'User-User CF', 'Item-Item CF'],
      rows: [
        ['Similarity Computed Between', 'Rows (Users)', 'Columns (Items)'],
        ['Scalability', 'Costly with 100M+ shifting users', 'Precomputable & stable (Amazon scale)'],
        ['Diversity', 'Can surface surprising cross-genre picks', 'High relevance & explainability ("Because you watched X")'],
      ],
    },
    applications: ['Amazon "Customers who bought this also bought"', 'Spotify Discover Weekly & Netflix rows'],
    examPrep: {
      keyDefinitions: ['Cold-Start Problem: Inability of pure Collaborative Filtering to recommend for brand-new users or items lacking historical ratings.'],
      pointsToRemember: ['Mention Utility Matrix, Cosine/Pearson similarity, User-User vs Item-Item, and Cold-Start/Sparsity.'],
      shortQuestions: [{ q: 'Why does Amazon prefer Item-Item CF over User-User CF?', a: 'Item catalogs are smaller and item-similarity matrices stay more stable over time than user preferences.' }],
      longQuestions: [
        {
          q: 'Explain Recommender Systems and Collaborative Filtering with advantages and challenges.',
          pyqRef: 'Unit V Q1, Q2',
          outline: ['Define Utility Matrix', 'Contrast User-User vs Item-Item CF', 'Write Cosine similarity formula', 'Discuss Cold-Start, Sparsity & Matrix Factorization'],
        },
      ],
      diagramToPractice: 'User × Item Utility Matrix → Similarity → Top-N Recommendations',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Content & Hybrid' },
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Community Detection' },
    ],
  },

  '5.5': {
    topicId: '5.5',
    introduction: {
      definition:
        'Content-Based Filtering builds explicit feature profiles (TF-IDF keywords, genres, cast, tags) for items and matches them against a user’s learned taste vector; Hybrid Recommender Engines combine Collaborative + Content-Based models to defeat Cold-Start and Overspecialization.',
      importance:
        'Solves the new-item Cold-Start problem immediately as soon as metadata is uploaded, while Hybrid blending achieves production-grade accuracy.',
      relevance:
        'Used across Netflix, YouTube, Coursera, and news aggregators.',
    },
    detailedSections: [
      {
        heading: 'TF-IDF Item Profiles & Hybrid Architectures',
        paragraphs: [
          'Content-Based filtering turns item text/tags into TF-IDF weighted vectors (highlighting rare distinguishing keywords over common words) and averages vectors of items a user liked into a User Profile. Cosine similarity ranks candidate items without needing ratings from other users.',
          'Its weakness is Overspecialization ("filter bubble")—it keeps recommending near-identical items. Hybrid systems blend predictions (Weighted sum, Switching when ratings are sparse, or Feature Augmentation) to achieve both discovery and personalization.',
        ],
      },
    ],
    examples: {
      beginner: 'If you watch two space documentaries, Content-Based recommends more space docs (via "space/NASA" tags), even if nobody else watched them yet.',
      technical: 'Netflix uses a Hybrid model: Content tags handle brand-new releases (day-1 cold start) while Matrix Factorization / CF personalizes based on millions of watch histories.',
    },
    comparisonTable: {
      title: 'Collaborative vs. Content-Based vs. Hybrid',
      headers: ['Method', 'Data Required', 'Strength', 'Key Limitation'],
      rows: [
        ['Collaborative', 'User ratings / clicks only', 'Serendipitous cross-genre discovery', 'Cold-Start & Matrix Sparsity'],
        ['Content-Based', 'Item metadata + 1 user’s history', 'Works immediately on brand-new items', 'Filter bubble / Overspecialization'],
        ['Hybrid', 'Ratings + Metadata combined', 'Highest accuracy & solves Cold-Start', 'Higher engineering complexity'],
      ],
    },
    applications: ['Netflix & Prime Video home-row ranking', 'Job portals (matching resume skills to JD keywords)'],
    examPrep: {
      keyDefinitions: ['TF-IDF: Term Frequency–Inverse Document Frequency weighting how distinctive a keyword/tag is to an item.'],
      pointsToRemember: ['Always contrast Cold-Start (CF flaw) vs Overspecialization (Content-Based flaw) and show how Hybrid solves both.'],
      shortQuestions: [{ q: 'How does Content-Based filtering solve New-Item Cold-Start?', a: 'It matches item metadata tags immediately without waiting for historical user ratings.' }],
      longQuestions: [
        {
          q: 'Compare Collaborative, Content-Based, and Hybrid Recommender Systems with applications.',
          pyqRef: 'Unit V Q1, Q2',
          outline: ['Define Content-Based TF-IDF profiles', 'Explain Hybrid blending strategies', 'Include 3-way comparison table', 'Cite Netflix/Amazon examples & challenges'],
        },
      ],
      diagramToPractice: 'Collaborative + Content-Based → Hybrid Blender → Ranked Feed',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.4', label: '5.4 Collaborative Filter' },
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Graphs & Centrality' },
    ],
  },
};
