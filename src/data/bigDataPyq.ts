import type { PyqBank } from './syllabusData';

export const BIG_DATA_PYQ: PyqBank = {
  subjectId: 'cs702d',
  title: 'CS702(D) Big Data — Complete PYQ Solutions',
  subtitle: 'All 43 RGPV previous-year questions & exam-ready solutions arranged across Units I–V + Extra Questions.',
  examTip: 'Write the definition first, then headings/steps and a small flow diagram where indicated.',
  categories: ['Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V', 'Extra'],
  items: [
    // ==================== UNIT I ====================
    {
      id: 'bd-u1-q1',
      category: 'Unit I',
      label: 'UNIT I · Q1',
      question: "What are the V's of Big Data? Explain with examples.",
      intro:
        'Big Data means datasets so large, fast, or varied that traditional database systems cannot efficiently store, process, and analyse them. The commonly used 5 V’s are:',
      points: [
        { lead: '1. Volume', text: 'Amount of data generated. Example: social-media platforms store billions of posts, photos, and videos.' },
        { lead: '2. Velocity', text: 'Speed at which data is generated and processed. Example: online payment systems analyse transactions in real time.' },
        { lead: '3. Variety', text: 'Different forms of data—structured (tables), semi-structured (JSON/XML), and unstructured (images, audio, video).' },
        { lead: '4. Veracity', text: 'Quality, accuracy, and reliability of data. Example: duplicate or incomplete customer records reduce trust.' },
        { lead: '5. Value', text: 'Useful insight obtained from data. Example: a retailer analyses purchase history to recommend products.' },
      ],
      conclusion: 'The 5 V’s describe the scale, speed, diversity, trustworthiness, and usefulness of Big Data.',
    },
    {
      id: 'bd-u1-q2',
      category: 'Unit I',
      label: 'UNIT I · Q2',
      question: 'Explain the required infrastructure for Big Data.',
      intro:
        'Big Data infrastructure is the combination of hardware, software, networks, and people required to collect, store, process, and analyse huge datasets.',
      points: [
        { lead: '1. Data sources & ingestion', text: 'Applications, sensors, websites, logs, and databases; tools such as Kafka or Flume collect incoming data.' },
        { lead: '2. Storage', text: 'Distributed storage such as HDFS, cloud object storage, and NoSQL databases stores large datasets across machines.' },
        { lead: '3. Processing', text: 'Hadoop MapReduce, Spark, and stream-processing systems process batch or real-time data.' },
        { lead: '4. Resource management', text: 'YARN or cluster managers allocate CPU, memory, and other resources.' },
        { lead: '5. Network & cluster hardware', text: 'Multiple commodity servers connected through high-speed networks provide scalability and fault tolerance.' },
        { lead: '6. Analytics & visualisation', text: 'SQL engines, machine-learning tools, dashboards, and reporting systems convert data into insights.' },
        { lead: '7. Security & governance', text: 'Authentication, authorisation, encryption, backup, metadata, and data-quality controls protect data.' },
      ],
      diagramHint: 'Sources → Ingestion → Distributed Storage → Processing → Analytics → Reports/Decisions',
    },
    {
      id: 'bd-u1-q3',
      category: 'Unit I',
      label: 'UNIT I · Q3',
      question: 'Describe any five characteristics of Big Data.',
      intro: 'Five major characteristics are the 5 V’s:',
      points: [
        { lead: 'Volume', text: 'Very large quantity of data, e.g. transaction records.' },
        { lead: 'Velocity', text: 'High speed of generation and processing, e.g. sensor streams.' },
        { lead: 'Variety', text: 'Structured, semi-structured, and unstructured formats.' },
        { lead: 'Veracity', text: 'Data reliability and quality.' },
        { lead: 'Value', text: 'Useful knowledge extracted for decision-making.' },
      ],
      conclusion: 'These characteristics make Big Data different from conventional data processing.',
    },
    {
      id: 'bd-u1-q4',
      category: 'Unit I',
      label: 'UNIT I · Q4',
      question: 'Explain technologies available for Big Data.',
      intro: 'Important Big Data technologies include:',
      points: [
        { lead: 'Hadoop', text: 'Open-source framework for distributed storage and parallel processing.' },
        { lead: 'HDFS', text: 'Distributed file system that stores files in blocks across cluster machines.' },
        { lead: 'MapReduce', text: 'Programming model that processes data through Map and Reduce stages.' },
        { lead: 'YARN', text: 'Manages cluster resources and schedules applications.' },
        { lead: 'Apache Spark', text: 'Fast distributed processing engine, including in-memory processing.' },
        { lead: 'Hive', text: 'Data warehouse system that provides SQL-like HiveQL for querying large datasets.' },
        { lead: 'Pig', text: 'High-level data-flow language for analysing large datasets.' },
        { lead: 'NoSQL databases', text: 'MongoDB, Cassandra, and HBase handle flexible or distributed data models.' },
        { lead: 'Kafka / Flume', text: 'Used for data ingestion and streaming pipelines.' },
      ],
      conclusion: 'These technologies collectively support collection, storage, processing, querying, and analysis.',
    },
    {
      id: 'bd-u1-q5',
      category: 'Unit I',
      label: 'UNIT I · Q5',
      question: 'Enlist and explain challenges with Big Data.',
      points: [
        { lead: '1. Storage', text: 'Managing continuously growing datasets requires scalable storage.' },
        { lead: '2. Processing speed', text: 'Large datasets need parallel and efficient computation.' },
        { lead: '3. Data integration', text: 'Combining data from different formats and sources is difficult.' },
        { lead: '4. Data quality', text: 'Missing, duplicated, inconsistent, or inaccurate data affects results.' },
        { lead: '5. Security and privacy', text: 'Sensitive information must be protected from unauthorised access.' },
        { lead: '6. Scalability', text: 'Infrastructure must expand as data and workloads grow.' },
        { lead: '7. Fault tolerance', text: 'System should continue working despite machine or disk failures.' },
        { lead: '8. Visualisation', text: 'Presenting complex results in an understandable form is challenging.' },
        { lead: '9. Skill shortage and cost', text: 'Skilled professionals and infrastructure can be expensive.' },
      ],
    },
    {
      id: 'bd-u1-q6',
      category: 'Unit I',
      label: 'UNIT I · Q6',
      question: 'Explain market and business drivers for Big Data analytics.',
      intro:
        'Market drivers: Growth of social media, mobile devices, IoT sensors, e-commerce, digital payments, and online services creates huge volumes of data. Cloud computing and cheaper storage make large-scale analysis practical. Customers also expect faster and more personalised services.',
      points: [
        { lead: '1. Better decisions', text: 'Evidence-based analysis across historical and live data.' },
        { lead: '2. Customer understanding', text: 'Studying preferences and behaviour.' },
        { lead: '3. Personalisation', text: 'Recommendation of relevant products and services.' },
        { lead: '4. Operational efficiency', text: 'Identifying delays and waste.' },
        { lead: '5. Fraud and risk detection', text: 'Through unusual-pattern analysis.' },
        { lead: '6. Predictive maintenance', text: 'By analysing machine/sensor data.' },
        { lead: '7. Competitive advantage', text: 'Through market trends and forecasting.' },
        { lead: '8. New products & revenue', text: 'New opportunities based on data insights.' },
      ],
      conclusion: 'Market digitisation generates data, while business goals create the need to analyse it.',
    },
    {
      id: 'bd-u1-q7',
      category: 'Unit I',
      label: 'UNIT I · Q7',
      question: 'List characteristics of Big Data and challenges in handling it.',
      points: [
        { lead: 'Characteristics (5 Vs)', text: 'Volume (size), Velocity (speed), Variety (formats), Veracity (quality), and Value (usefulness).' },
        { lead: 'Challenges', text: 'Distributed storage, fast processing, integrating heterogeneous sources, maintaining data quality, security and privacy, scalability, fault tolerance, governance, and presenting results.' },
        { lead: 'Example', text: 'A bank may receive millions of transactions per minute (velocity) and must detect fraud quickly while protecting customer information.' },
      ],
    },
    {
      id: 'bd-u1-q8',
      category: 'Unit I',
      label: 'UNIT I · Q8',
      question: 'Explain types of Big Data analytics and predictive analytics.',
      intro: 'Four common types of Big Data analytics are:',
      points: [
        { lead: '1. Descriptive analytics', text: 'Explains what happened using reports and summaries. Example: monthly sales report.' },
        { lead: '2. Diagnostic analytics', text: 'Explains why it happened by finding causes and relationships. Example: investigating why sales declined.' },
        { lead: '3. Predictive analytics', text: 'Uses historical data, statistics, and machine-learning models to estimate what may happen. Example: predicting customer demand or loan default risk.' },
        { lead: '4. Prescriptive analytics', text: 'Suggests what action should be taken, often using optimisation. Example: selecting the best delivery route.' },
      ],
      diagramHint: 'Predictive steps: Define problem → Collect historical data → Clean/prepare → Select features → Train ML model → Test accuracy → Deploy → Monitor & update',
      conclusion: 'Predictions are statistical estimates, not guarantees.',
    },
    {
      id: 'bd-u1-q9',
      category: 'Unit I',
      label: 'UNIT I · Q9',
      question: 'Discuss various technologies available for Big Data.',
      intro:
        'The Big Data technology stack includes distributed storage (HDFS and cloud object storage), distributed processing (MapReduce and Spark), resource management (YARN), data ingestion (Kafka and Flume), SQL/data warehousing (Hive), data-flow processing (Pig), NoSQL databases (HBase, Cassandra, MongoDB), and analytics/visualisation tools. Each tool addresses a different stage of the data lifecycle.',
    },
    {
      id: 'bd-u1-q10',
      category: 'Unit I',
      label: 'UNIT I · Q10',
      question: 'Why is Hadoop called a Big Data technology? Explain how it supports Big Data.',
      intro: 'Hadoop is called a Big Data technology because it stores and processes very large datasets across a cluster of computers.',
      points: [
        { lead: 'HDFS', text: 'Splits files into blocks and stores replicated blocks on multiple machines.' },
        { lead: 'MapReduce', text: 'Processes data in parallel using Map and Reduce tasks.' },
        { lead: 'YARN', text: 'Allocates resources and schedules jobs.' },
        { lead: 'Hadoop Common', text: 'Provides shared libraries and utilities.' },
        { lead: 'How it supports Big Data', text: 'Horizontal scalability by adding machines; fault tolerance through replication and task re-execution; parallel processing; cost-effective commodity hardware; and support for different data types.' },
      ],
      conclusion: 'Hadoop is suitable for large batch workloads, although other tools (like Spark/Flink) may be better for real-time tasks.',
    },

    // ==================== UNIT II ====================
    {
      id: 'bd-u2-q1',
      category: 'Unit II',
      label: 'UNIT II · Q1',
      question: 'List components of Hadoop and explain their use.',
      points: [
        { lead: '1. HDFS', text: 'Distributed storage of large files across cluster nodes.' },
        { lead: '2. MapReduce', text: 'Parallel computation using Map and Reduce functions.' },
        { lead: '3. YARN', text: 'Cluster resource management and job scheduling.' },
        { lead: '4. Hadoop Common', text: 'Common Java libraries, utilities, and APIs required by other modules.' },
      ],
      conclusion: 'Together, these components provide storage, processing, resource allocation, and shared services.',
    },
    {
      id: 'bd-u2-q2',
      category: 'Unit II',
      label: 'UNIT II · Q2',
      question: 'Explain MapReduce using an example.',
      intro: 'MapReduce is a programming model for processing large datasets in parallel across a cluster.',
      points: [
        { lead: 'Map phase', text: 'Reads input records and emits intermediate key-value pairs.' },
        { lead: 'Shuffle and Sort', text: 'Groups all values having the same key.' },
        { lead: 'Reduce phase', text: 'Processes each key and its list of values to produce final output.' },
        { lead: 'Word-count example ("cat dog cat")', text: 'Map emits (cat,1), (dog,1), (cat,1). Shuffle groups cat:[1,1], dog:[1]. Reduce adds values: (cat,2), (dog,1).' },
      ],
      diagramHint: 'Input → Map → Shuffle/Sort → Reduce → Output',
    },
    {
      id: 'bd-u2-q3',
      category: 'Unit II',
      label: 'UNIT II · Q3',
      question: 'Explain building blocks of Hadoop with neat sketch.',
      intro: 'The main building blocks are HDFS, YARN, MapReduce, and Hadoop Common.',
      points: [
        { lead: 'HDFS', text: 'NameNode manages file-system metadata and DataNodes store data blocks.' },
        { lead: 'YARN', text: 'Includes ResourceManager, NodeManagers, and an ApplicationMaster to manage resources and execution.' },
        { lead: 'MapReduce', text: 'Performs parallel computation through map and reduce tasks.' },
        { lead: 'Hadoop Common', text: 'Supplies shared libraries and utilities across all layers.' },
      ],
      diagramHint: 'Sketch layers top-to-bottom: User/App → MapReduce (Processing) → YARN (RM + NodeManagers) → HDFS (NameNode + DataNodes) supported by Hadoop Common.',
    },
    {
      id: 'bd-u2-q4',
      category: 'Unit II',
      label: 'UNIT II · Q4',
      question: 'Define HDFS. Discuss architecture and commands.',
      intro:
        'HDFS (Hadoop Distributed File System) is a distributed file system designed to store very large files across multiple machines with fault tolerance.',
      points: [
        { lead: 'Architecture', text: 'NameNode manages namespace, file-to-block mapping, and metadata. DataNodes store actual blocks and periodically send heartbeats and block reports. A file is divided into replicated blocks; the client asks NameNode for metadata, then reads/writes directly with DataNodes.' },
      ],
      code: `hdfs dfs -ls /                # list files
hdfs dfs -mkdir /data         # create directory
hdfs dfs -put local.txt /data # upload file
hdfs dfs -get /data/local.txt . # download file
hdfs dfs -cat /data/local.txt # display file
hdfs dfs -rm /data/local.txt  # remove file`,
    },
    {
      id: 'bd-u2-q5',
      category: 'Unit II',
      label: 'UNIT II · Q5',
      question: 'Discuss different types and formats of MapReduce with examples.',
      intro: 'MapReduce jobs commonly process data as key-value pairs across configurable stages and formats:',
      points: [
        { lead: 'Mapper & Reducer', text: 'Mapper converts input records into intermediate key-value pairs; Reducer combines values for each key.' },
        { lead: 'Combiner & Partitioner', text: 'Combiner performs local aggregation to reduce network transfer; Partitioner decides which reducer receives each key.' },
        { lead: 'InputFormat & RecordReader', text: 'InputFormat defines how input is split/read (e.g. TextInputFormat); RecordReader converts input splits into records.' },
        { lead: 'OutputFormat', text: 'Writes results (e.g. TextOutputFormat). Formats depend on data: text, key-value, sequence, or database formats.' },
        { lead: 'Example (Word Count)', text: 'Uses TextInputFormat, mapper emits (word,1), shuffle groups identical words, reducer sums counts, and TextOutputFormat writes output.' },
      ],
    },
    {
      id: 'bd-u2-q6',
      category: 'Unit II',
      label: 'UNIT II · Q6',
      question: 'Describe structure of HDFS in Hadoop ecosystem using diagram.',
      intro:
        'HDFS follows a master-worker architecture. The NameNode is the master and stores metadata such as directory structure, permissions, and block locations. DataNodes are workers that store actual file blocks. A client contacts the NameNode for block locations and transfers file data directly to DataNodes. Blocks are replicated to provide fault tolerance.',
      diagramHint: 'Draw one NameNode above three DataNodes, with arrows for metadata (Client ↔ NameNode) and direct/replicated block streams (Client ↔ DataNodes).',
    },
    {
      id: 'bd-u2-q7',
      category: 'Unit II',
      label: 'UNIT II · Q7',
      question: 'Explain Hadoop Distributed File System in detail.',
      points: [
        { lead: 'Design & Blocks', text: 'Designed for high-throughput access to large files on commodity clusters. Files are split into large blocks and distributed among DataNodes.' },
        { lead: 'Read Path', text: 'Client obtains block locations from the NameNode and reads from the nearest suitable DataNode.' },
        { lead: 'Write Path', text: 'NameNode selects a pipeline of DataNodes and the client sends blocks through that pipeline.' },
        { lead: 'Advantages & Limitations', text: 'Pros: scalability, fault tolerance, high throughput. Cons: inefficient for many tiny files and focused on batch access rather than low-latency random updates.' },
      ],
    },
    {
      id: 'bd-u2-q8',
      category: 'Unit II',
      label: 'UNIT II · Q8',
      question: 'Briefly discuss MapReduce and YARN.',
      points: [
        { lead: 'MapReduce', text: 'Hadoop’s parallel data-processing model: Map generates intermediate key-value pairs, Shuffle/Sort groups them, and Reduce aggregates them.' },
        { lead: 'YARN (Yet Another Resource Negotiator)', text: 'Manages cluster resources. Its ResourceManager allocates resources, NodeManagers manage resources on individual nodes, and an ApplicationMaster coordinates each application. Allows different engines to share one cluster.' },
      ],
    },
    {
      id: 'bd-u2-q9',
      category: 'Unit II',
      label: 'UNIT II · Q9',
      question: 'Explain HDFS in detail.',
      intro:
        'HDFS is a scalable, fault-tolerant distributed file system. Its master NameNode manages metadata and worker DataNodes store file blocks. Files are split into blocks and replicated. The client contacts the NameNode for metadata but transfers data directly with DataNodes. Heartbeats and block reports help the NameNode monitor workers. HDFS supports large sequential reads/writes and recovery through replication and re-replication, suited to high-throughput batch workloads.',
    },

    // ==================== UNIT III ====================
    {
      id: 'bd-u3-q1',
      category: 'Unit III',
      label: 'UNIT III · Q1',
      question: 'Explain procedure to write user-defined functions in Hive.',
      intro: 'A Hive UDF extends Hive with custom row-level logic. General procedure:',
      points: [
        { lead: '1. Create Java Class', text: 'Write a Java class extending UDF.' },
        { lead: '2. Implement evaluate()', text: 'Implement the evaluate() method with custom transformation logic.' },
        { lead: '3. Package JAR', text: 'Compile the class and package it into a JAR file.' },
        { lead: '4–6. Register & Execute', text: 'Add the JAR, create a temporary function, and invoke it in a SELECT query.' },
        { lead: '7. Cleanup', text: 'Drop the temporary function when no longer required.' },
      ],
      code: `ADD JAR path/to/file.jar;
CREATE TEMPORARY FUNCTION function_name AS 'package.ClassName';
SELECT function_name(column) FROM table;`,
    },
    {
      id: 'bd-u3-q2',
      category: 'Unit III',
      label: 'UNIT III · Q2',
      question: 'Write a word-count program in Pig.',
      code: `A = LOAD 'input.txt' USING TextLoader() AS (line:chararray);
B = FOREACH A GENERATE FLATTEN(TOKENIZE(line)) AS word;
C = GROUP B BY word;
D = FOREACH C GENERATE group AS word, COUNT(B) AS count;
STORE D INTO 'output';`,
      points: [
        { lead: 'LOAD', text: 'Reads lines from input.txt.' },
        { lead: 'TOKENIZE & FLATTEN', text: 'TOKENIZE splits each line into words; FLATTEN converts the bag of tokens into individual rows.' },
        { lead: 'GROUP & COUNT', text: 'GROUP collects identical words; COUNT counts occurrences per group; STORE saves word-frequency output.' },
      ],
    },
    {
      id: 'bd-u3-q3',
      category: 'Unit III',
      label: 'UNIT III · Q3',
      question: 'Explain working of Hive with steps and diagram.',
      intro: 'Hive is a data warehouse system built on Hadoop that enables SQL-like querying of large datasets.',
      points: [
        { lead: '1–2. Submit & Driver', text: 'User submits HiveQL through CLI, Beeline, or an application; Driver manages the query session.' },
        { lead: '3–4. Compiler & Metastore', text: 'Compiler parses syntax/semantics; Metastore provides table schema, columns, partitions, and storage locations.' },
        { lead: '5–6. Optimizer & Execution', text: 'Optimizer improves the execution plan; Execution engine runs tasks using MapReduce, Tez, or Spark.' },
        { lead: '7–8. Storage & Return', text: 'Data is read from or written to HDFS/object storage and results return to the user.' },
      ],
      diagramHint: 'User → Driver → Compiler/Optimizer ↔ Metastore → Execution Engine → Hadoop processing → HDFS → Results',
    },
    {
      id: 'bd-u3-q4',
      category: 'Unit III',
      label: 'UNIT III · Q4',
      question: 'What are different Hive data types? Explain briefly.',
      points: [
        { lead: 'Primitive types', text: 'TINYINT, SMALLINT, INT, BIGINT (integers); FLOAT, DOUBLE (decimal values); DECIMAL (precise decimal); BOOLEAN; STRING, VARCHAR, CHAR; BINARY; DATE and TIMESTAMP.' },
        { lead: 'Complex types', text: 'ARRAY (ordered collection of same-type elements), MAP (key-value pairs), STRUCT (named fields of possibly different types), and UNIONTYPE (value belonging to one of specified types).' },
      ],
      conclusion: 'These types allow Hive tables to represent both structured and semi-structured data.',
    },
    {
      id: 'bd-u3-q5',
      category: 'Unit III',
      label: 'UNIT III · Q5',
      question: 'What is Hive Metastore? Which classes are used to read/write HDFS files?',
      points: [
        { lead: 'Hive Metastore', text: 'Central repository of metadata about databases, tables, columns, partitions, data types, and HDFS/storage locations used by Hive to interpret stored files.' },
        { lead: 'InputFormat & OutputFormat', text: 'Define how data is read from and written to storage.' },
        { lead: 'SerDe (Serializer/Deserializer)', text: 'Converts between stored bytes/text and Hive row objects.' },
        { lead: 'RecordReader & RecordWriter', text: 'Handle record-level reading and writing depending on format (Text, ORC, or Parquet).' },
      ],
    },
    {
      id: 'bd-u3-q6',
      category: 'Unit III',
      label: 'UNIT III · Q6',
      question: 'Write Hive queries for Natural Join and Outer Join.',
      intro: 'Assume tables employee(emp_id, name, dept_id) and department(dept_id, dept_name).',
      code: `-- Natural Join (automatically joins matching column names: dept_id)
SELECT * FROM employee NATURAL JOIN department;

-- Left Outer Join (all employees; unmatched department columns are NULL)
SELECT e.emp_id, e.name, d.dept_name
FROM employee e
LEFT OUTER JOIN department d ON e.dept_id = d.dept_id;`,
      conclusion: 'RIGHT OUTER JOIN preserves all rows from the right table; FULL OUTER JOIN preserves unmatched rows from both tables.',
    },
    {
      id: 'bd-u3-q7',
      category: 'Unit III',
      label: 'UNIT III · Q7',
      question: 'List and explain relational operators in Pig.',
      points: [
        { lead: 'I/O Operators', text: 'LOAD reads data; STORE writes data; DUMP displays results.' },
        { lead: 'Filtering & Projection', text: 'FILTER selects rows meeting a condition; FOREACH…GENERATE transforms columns; DISTINCT removes duplicates; LIMIT restricts record count.' },
        { lead: 'Grouping & Combining', text: 'GROUP groups records by key; COGROUP groups multiple relations; JOIN combines relations by key; CROSS computes Cartesian product; UNION combines compatible relations.' },
        { lead: 'Sorting & Splitting', text: 'ORDER sorts records; SPLIT divides a relation into multiple relations.' },
      ],
    },
    {
      id: 'bd-u3-q8',
      category: 'Unit III',
      label: 'UNIT III · Q8',
      question: 'Discuss various data types in Pig.',
      points: [
        { lead: 'Numeric', text: 'int, long, float, double, biginteger, bigdecimal.' },
        { lead: 'Text / Boolean', text: 'chararray (string), boolean.' },
        { lead: 'Bytearray', text: 'Raw bytes or unspecified input type (default when type is unknown).' },
        { lead: 'Complex', text: 'tuple (ordered fields), bag (collection of tuples), and map (key-value pairs). Pig is schema-on-read, so types can be declared or inferred/cast.' },
      ],
    },

    // ==================== UNIT IV ====================
    {
      id: 'bd-u4-q1',
      category: 'Unit IV',
      label: 'UNIT IV · Q1',
      question: 'Write a short note on use of NoSQL database in industry.',
      intro:
        'NoSQL databases are non-relational databases designed for flexible schemas, horizontal scaling, and high-volume or distributed workloads. Industries use them for product catalogues, user profiles, content management, IoT data, real-time apps, gaming, recommendation systems, and event/log storage.',
      points: [
        { lead: 'Industry Examples', text: 'MongoDB for document-oriented apps, Cassandra for highly available distributed workloads, Redis for caching, and Neo4j for graph relationships.' },
      ],
    },
    {
      id: 'bd-u4-q2',
      category: 'Unit IV',
      label: 'UNIT IV · Q2',
      question: 'Discuss types of NoSQL databases with examples.',
      points: [
        { lead: '1. Key-value', text: 'Stores each value against a unique key; example Redis or DynamoDB. Useful for caching and sessions.' },
        { lead: '2. Document', text: 'Stores JSON-like documents; example MongoDB or CouchDB. Useful for content and product catalogues.' },
        { lead: '3. Column-family', text: 'Stores data in column families; example Cassandra or HBase. Useful for large distributed datasets.' },
        { lead: '4. Graph', text: 'Stores nodes and relationships; example Neo4j. Useful for social networks and fraud-link analysis.' },
      ],
    },
    {
      id: 'bd-u4-q3',
      category: 'Unit IV',
      label: 'UNIT IV · Q3',
      question: 'Discuss key characteristics and advantages of NoSQL database.',
      points: [
        { lead: 'Characteristics', text: 'Flexible or schema-less data model, horizontal scaling, distributed architecture, support for large volumes and varied data, high availability through replication, and access-pattern-driven data models.' },
        { lead: 'Advantages', text: 'Handles semi-structured/unstructured data, scales by adding servers, supports rapid development, provides high throughput, and suits globally distributed apps. Trade-offs: relaxed consistency or limited joins vs. RDBMS.' },
      ],
    },
    {
      id: 'bd-u4-q4',
      category: 'Unit IV',
      label: 'UNIT IV · Q4',
      question: 'Write a short note on NoSQL databases.',
      intro:
        'NoSQL means “Not Only SQL”. It refers to non-relational database systems that store data using key-value, document, column-family, or graph models where flexible schemas, distributed storage, and horizontal scaling are important. Examples include MongoDB, Redis, Cassandra, HBase, and Neo4j. Selection depends on consistency, relationships, transactions, and query needs.',
    },
    {
      id: 'bd-u4-q5',
      category: 'Unit IV',
      label: 'UNIT IV · Q5',
      question: 'Differentiate between NoSQL and relational database.',
      points: [
        { lead: 'Relational DBMS (e.g., MySQL, PostgreSQL)', text: 'Data stored in tables with rows and columns; predefined schema; SQL queries; relationships via keys and joins; strong ACID transaction support; traditionally vertical scaling.' },
        { lead: 'NoSQL (e.g., MongoDB, Cassandra, Redis)', text: 'Document, key-value, column, or graph models; flexible schema; varied query APIs; embedded or model-specific relationships; distributed horizontal scaling; tunable consistency/transactions.' },
      ],
    },
    {
      id: 'bd-u4-q6',
      category: 'Unit IV',
      label: 'UNIT IV · Q6',
      question: 'Describe applications of NoSQL databases in industry.',
      points: [
        { lead: 'Web & E-Commerce', text: 'Product catalogues, shopping carts, content management, and user profiles (Document stores).' },
        { lead: 'Real-Time Caching & Gaming', text: 'Session management, gaming leaderboards, and low-latency lookups (Key-value stores).' },
        { lead: 'IoT & Telemetry', text: 'Sensor/event storage and log monitoring across distributed nodes (Column-family stores).' },
        { lead: 'Fraud & Social Networks', text: 'Relationship analysis, feeds, and fraud-ring detection (Graph databases).' },
      ],
    },
    {
      id: 'bd-u4-q7',
      category: 'Unit IV',
      label: 'UNIT IV · Q7',
      question: 'What is NoSQL? Discuss characteristics and advantages.',
      points: [
        { lead: 'Definition & Characteristics', text: 'Family of non-relational databases featuring flexible data models, distributed storage, horizontal scaling, replication, and support for large/varied data.' },
        { lead: 'Advantages & Limitations', text: 'Advantages: scalability, availability, flexible schema evolution, workload-specific efficiency. Limitations: fewer standardised query languages, application-side modelling, and varying consistency guarantees.' },
      ],
    },
    {
      id: 'bd-u4-q8',
      category: 'Unit IV',
      label: 'UNIT IV · Q8',
      question: 'How is NoSQL useful for Big Data problems?',
      intro:
        'NoSQL helps Big Data by storing varied data formats, scaling horizontally across many servers, supporting distributed reads/writes, and providing high availability through replication—ideal for high-velocity web, mobile, and IoT workloads. Document stores handle flexible records, key-value stores give fast lookups, column-family stores scale large distributed datasets, and graph databases model relationships.',
    },
    {
      id: 'bd-u4-q9',
      category: 'Unit IV',
      label: 'UNIT IV · Q9',
      question: 'Explain process of sharding in MongoDB.',
      intro: 'Sharding is MongoDB’s method of distributing a large dataset across multiple machines. A sharded cluster contains:',
      points: [
        { lead: '1. Shards', text: 'Store portions of the data; each shard is commonly a replica set.' },
        { lead: '2. Config servers', text: 'Store cluster metadata and chunk distribution information.' },
        { lead: '3. mongos', text: 'Query router that directs client requests to the correct shard.' },
      ],
      diagramHint: 'Process: Choose shard key → Enable sharding → Divide data into chunks → Distribute across shards → Balancer maintains even distribution → mongos routes queries',
      conclusion: 'A good shard key distributes writes evenly and supports common queries; poor shard keys create hotspots.',
    },

    // ==================== UNIT V ====================
    {
      id: 'bd-u5-q1',
      category: 'Unit V',
      label: 'UNIT V · Q1',
      question: 'Explain social network as a graph, social network mining, and recommender system.',
      points: [
        { lead: 'Social network as a graph', text: 'Represented as G = (V, E), where vertices V represent users and edges E represent relationships (friendship, following, communication). Can be directed/undirected and weighted/unweighted.' },
        { lead: 'Social Network Mining', text: 'Applying data-mining and graph-analysis techniques to discover communities, influential users, patterns, and behaviour. Applications: marketing, trend analysis, fraud detection, community discovery.' },
        { lead: 'Recommender System', text: 'Software suggesting items a user may like (movies, music, products) using collaborative filtering, content-based filtering, and hybrid approaches.' },
      ],
    },
    {
      id: 'bd-u5-q2',
      category: 'Unit V',
      label: 'UNIT V · Q2',
      question: 'Explain applications of social network mining and recommender system.',
      points: [
        { lead: 'Social Network Mining Applications', text: 'Community detection, influencer identification, targeted marketing, trend & opinion analysis, spam/fraud detection, link prediction, and information-diffusion studies.' },
        { lead: 'Recommender System Applications', text: 'Predicts items of interest (products, movies, music, news, courses) via collaborative filtering, content-based filtering, or hybrids. Challenges: cold-start, sparsity, privacy, and bias.' },
      ],
    },
    {
      id: 'bd-u5-q3',
      category: 'Unit V',
      label: 'UNIT V · Q3',
      question: 'Which mining method is most frequently used for a social network graph? Explain.',
      intro:
        'Graph-based methods are central to social-network analysis; among common mining tasks, community detection / clustering is frequently used to identify groups of densely connected users.',
      points: [
        { lead: 'How it works', text: 'Groups nodes so intra-group connections are stronger or more numerous than inter-group connections using modularity-based algorithms (e.g., Girvan-Newman) or label propagation.' },
        { lead: 'Other common tasks', text: 'Link prediction, centrality analysis, and frequent-pattern mining are also widely used depending on the problem.' },
      ],
    },
    {
      id: 'bd-u5-q4',
      category: 'Unit V',
      label: 'UNIT V · Q4',
      question: 'What is clustering in Social Network Analysis?',
      intro:
        'Clustering is the process of grouping users/nodes that have strong connections or similar behaviour so clusters have many internal links and fewer external links.',
      diagramHint: 'Steps: Represent users & relationships as a graph → Choose similarity/community measure → Apply clustering algorithm → Interpret groups',
      conclusion: 'Applications include community discovery, targeted recommendations, and understanding information spread.',
    },

    // ==================== EXTRA QUESTIONS ====================
    {
      id: 'bd-extra-q1',
      category: 'Extra',
      label: 'EXTRA · Q1',
      question: 'Discuss Mapper, Reducer, and Combiner.',
      points: [
        { lead: 'Mapper', text: 'Processes input records and emits intermediate key-value pairs. Example: word count emits (word, 1).' },
        { lead: 'Reducer', text: 'Receives all values for a key and combines them to produce final output. Example: sums all counts for each word.' },
        { lead: 'Combiner', text: 'Optional local mini-reducer that aggregates mapper output before network transfer, reducing shuffle traffic. Must be associative/commutative and is not guaranteed to run.' },
      ],
    },
    {
      id: 'bd-extra-q2',
      category: 'Extra',
      label: 'EXTRA · Q2',
      question: 'How does Big Data processing differ from distributed processing?',
      intro:
        'Distributed processing is a general approach where a computation is divided among multiple connected computers. Big Data processing is a specialised use of distributed processing designed for extremely large, fast, and varied datasets, adding distributed storage, parallel computation, fault tolerance, and data-local execution. Thus, Big Data processing relies on distributed processing, whereas distributed processing can also serve small or non-Big-Data workloads.',
    },
    {
      id: 'bd-extra-q3',
      category: 'Extra',
      label: 'EXTRA · Q3',
      question: 'Write short notes: RDBMS vs Hadoop, Hadoop ecosystem, ETL, variations of NoSQL.',
      points: [
        { lead: 'RDBMS vs Hadoop', text: 'RDBMS stores structured tables and supports SQL/transactions; Hadoop stores files across clusters and processes large semi/unstructured datasets in parallel. They complement each other.' },
        { lead: 'Hadoop ecosystem', text: 'HDFS (storage), YARN (resource management), MapReduce (processing), Hive (SQL queries), Pig (data flows), HBase (NoSQL storage), and Sqoop/Flume/Kafka (ingestion).' },
        { lead: 'ETL', text: 'Extract data from sources, Transform it by cleaning/formatting/integrating, and Load it into a target data store or warehouse.' },
        { lead: 'Variations of NoSQL', text: 'Key-value, document, column-family, and graph databases.' },
      ],
    },
  ],
};
