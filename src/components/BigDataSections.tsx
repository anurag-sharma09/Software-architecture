import type { ReadingMode } from '../data/syllabusData';
import {
  BigDataEcosystemDiagram,
  BigDataFiveVsDiagram,
  ClusterScaleDiagram,
  RdbmsVsBigDataDiagram,
} from './BigDataDiagrams';
import {
  ExamBlueprintAccordion,
  IntuitionCallout,
  TopicHeader,
} from './StudyPrimitives';
import { TopicDepthSlot } from './TopicDepthSlot';

interface BigDataSectionsProps {
  readingMode: ReadingMode;
  revisedTopics: Set<string>;
  onToggleRevise: (topicId: string) => void;
}

export function BigDataSections({
  readingMode,
  revisedTopics,
  onToggleRevise,
}: BigDataSectionsProps) {
  const isFull = readingMode === 'full';

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl flex flex-col gap-section">
      {/* Hero Intro */}
      <section className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Unit 1: Introduction to Big Data &amp; Ecosystem Foundations
        </h1>
        <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Exam-oriented notes for RGPV CS702(D) Big Data. Covers data classification, the 5 Vs, Traditional RDBMS vs. Big Data, lifecycle challenges, distributed scale-out clusters, and business drivers.
        </p>
      </section>

      {/* ==================== TOPIC 1.1 ==================== */}
      <section
        id="topic-1-1"
        data-topic-section="1.1"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.1"
          kicker="TOPIC 1.1 · SYLLABUS LINE 1"
          title="Introduction, Evolution & Types of Big Data"
          isRevised={revisedTopics.has('1.1')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="Big Data refers to datasets whose size, speed, and format diversity exceed the capture, storage, and processing capacity of traditional single-node relational databases." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              1. Structured Data
            </h3>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>Format:</strong> Fixed rows &amp; columns with a strict predefined schema.
              </li>
              <li>
                <strong>Examples:</strong> RDBMS tables (Oracle/MySQL), ATM transactions, ERP records (~15–20% of enterprise data).
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              2. Semi-Structured Data
            </h3>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>Format:</strong> Self-describing tags/markers instead of rigid relational tables.
              </li>
              <li>
                <strong>Examples:</strong> JSON payloads, XML documents, server log files, NoSQL records.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              3. Unstructured Data
            </h3>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>Format:</strong> No predefined data model; accounts for ~80% of modern data growth.
              </li>
              <li>
                <strong>Examples:</strong> CCTV video streams, MRI scans, social media posts, audio, PDFs.
              </li>
            </ul>
          </article>
        </div>

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Evolution &amp; Major Data Generators
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>1970s–1990s (RDBMS &amp; Data Warehouses):</strong> Batch reporting on gigabytes of structured corporate records.
              </li>
              <li>
                <strong>2000s (Web 2.0 &amp; Google/Hadoop Era):</strong> Clickstreams, search indexing, Google GFS/MapReduce papers inspiring Apache Hadoop.
              </li>
              <li>
                <strong>2010s–Present (IoT, Mobile &amp; AI):</strong> Real-time telemetry, edge sensors, social graphs, and streaming lakehouses (Spark/Kafka).
              </li>
            </ul>
          </div>
        )}
        <TopicDepthSlot subjectId="cs702d" topicId="1.1" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.2 ==================== */}
      <section
        id="topic-1-2"
        data-topic-section="1.2"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.2"
          kicker="TOPIC 1.2 · SYLLABUS LINE 2"
          title="Characteristics of Big Data (The 5 Vs)"
          isRevised={revisedTopics.has('1.2')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="In RGPV exams, Big Data is defined by the 3 core Vs (Doug Laney: Volume, Velocity, Variety) extended with Veracity and Value into the 5 Vs." />

        <BigDataFiveVsDiagram />

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Quick Exam Comparison of the 5 Vs
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Volume:</strong> Sheer magnitude (TB → PB → ZB). Example: YouTube uploads &amp; airline jet-engine telemetry.
              </li>
              <li>
                <strong>Velocity:</strong> Rate of generation and required response time (streaming vs batch). Example: Credit-card fraud detection.
              </li>
              <li>
                <strong>Variety:</strong> Heterogeneous schemas and media types (SQL + JSON + images + audio).
              </li>
              <li>
                <strong>Veracity:</strong> Data accuracy, provenance, bias, and noise handling before model training.
              </li>
              <li>
                <strong>Value:</strong> Measurable business or scientific outcome extracted from raw datasets.
              </li>
            </ul>
          </div>
        )}
        <TopicDepthSlot subjectId="cs702d" topicId="1.2" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.3 ==================== */}
      <section
        id="topic-1-3"
        data-topic-section="1.3"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.3"
          kicker="TOPIC 1.3 · SYLLABUS LINE 3"
          title="Traditional RDBMS Data vs. Big Data Architecture"
          isRevised={revisedTopics.has('1.3')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Traditional RDBMS Systems
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Data Type &amp; Scale:</strong> Primarily structured data (GBs to low TBs).
              </li>
              <li>
                <strong>Schema Strategy:</strong> <em>Schema-on-Write</em> (strictly validated before insert via ETL).
              </li>
              <li>
                <strong>Architecture:</strong> Centralized server with vertical scaling and strict ACID transactions.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Big Data Systems
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Data Type &amp; Scale:</strong> Structured, semi-structured &amp; unstructured (PBs to ZBs).
              </li>
              <li>
                <strong>Schema Strategy:</strong> <em>Schema-on-Read</em> (store raw first, structure during analysis/ELT).
              </li>
              <li>
                <strong>Architecture:</strong> Distributed commodity clusters with horizontal scale-out and BASE/eventual consistency.
              </li>
            </ul>
          </article>
        </div>

        <RdbmsVsBigDataDiagram />
        <TopicDepthSlot subjectId="cs702d" topicId="1.3" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.4 ==================== */}
      <section
        id="topic-1-4"
        data-topic-section="1.4"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.4"
          kicker="TOPIC 1.4 · SYLLABUS LINE 4"
          title="Challenges in Handling Big Data"
          isRevised={revisedTopics.has('1.4')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Technical &amp; Storage Challenges
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Capture &amp; Transfer:</strong> Moving terabytes across networks hits bandwidth bottlenecks (solved by bringing compute to data).
              </li>
              <li>
                <strong>Storage &amp; Fault Tolerance:</strong> Disk failures are frequent across 1,000+ nodes, requiring automatic replication.
              </li>
              {isFull && (
                <li>
                  <strong>Curation &amp; Integration:</strong> Merging messy, multi-format records with inconsistent timestamps and schemas.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Operational, Privacy &amp; Skill Challenges
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Real-Time Search &amp; Visualization:</strong> Rendering actionable charts over billions of records without UI lag.
              </li>
              <li>
                <strong>Security &amp; Privacy:</strong> Protecting PII, healthcare records (HIPAA), and compliance across distributed clusters.
              </li>
              {isFull && (
                <li>
                  <strong>Talent &amp; Cost Governance:</strong> Shortage of distributed-systems engineers and cloud compute cost spikes.
                </li>
              )}
            </ul>
          </article>
        </div>
        <TopicDepthSlot subjectId="cs702d" topicId="1.4" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.5 ==================== */}
      <section
        id="topic-1-5"
        data-topic-section="1.5"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.5"
          kicker="TOPIC 1.5 · SYLLABUS LINE 4"
          title="Big Data Infrastructure: Scale-Up vs. Scale-Out Clusters"
          isRevised={revisedTopics.has('1.5')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="Instead of buying one supercomputer (Scale-Up), Big Data connects dozens or thousands of ordinary servers (Scale-Out) where each node stores a slice of data and processes it locally." />

        <ClusterScaleDiagram />

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Core Infrastructure Design Principles
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Data Locality:</strong> Moving processing code (kilobytes) to the node holding the data block (gigabytes) avoids network saturation.
              </li>
              <li>
                <strong>Shared-Nothing Architecture:</strong> Each cluster node has independent CPU, RAM, and local disk, eliminating shared-storage contention.
              </li>
              <li>
                <strong>Replication &amp; Heartbeats:</strong> Master nodes monitor worker heartbeats and re-replicate blocks automatically if a node fails.
              </li>
            </ul>
          </div>
        )}
        <TopicDepthSlot subjectId="cs702d" topicId="1.5" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.6 ==================== */}
      <section
        id="topic-1-6"
        data-topic-section="1.6"
        className="scroll-mt-24 flex flex-col gap-gutter-lg"
      >
        <TopicHeader
          topicId="1.6"
          kicker="TOPIC 1.6 · SYLLABUS LINE 4"
          title="Big Data Technologies & Market/Business Drivers"
          isRevised={revisedTopics.has('1.6')}
          onToggleRevise={onToggleRevise}
        />

        <BigDataEcosystemDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Market &amp; Business Drivers
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Customer 360° &amp; Personalization:</strong> Netflix/Amazon recommendations increase retention and conversion.
              </li>
              <li>
                <strong>Operational Efficiency:</strong> Predictive maintenance on industrial IoT sensors prevents costly downtime.
              </li>
              {isFull && (
                <li>
                  <strong>Risk &amp; Fraud Detection:</strong> Real-time anomaly scoring across banking and telecom networks.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Key Technology Categories
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Batch &amp; In-Memory Compute:</strong> Apache Hadoop (HDFS + MapReduce) and Apache Spark.
              </li>
              <li>
                <strong>Query &amp; NoSQL Stores:</strong> Apache Hive, Pig, MongoDB, Cassandra, HBase.
              </li>
              {isFull && (
                <li>
                  <strong>Streaming Pipelines:</strong> Apache Kafka, Flink, and Spark Streaming for low-latency events.
                </li>
              )}
            </ul>
          </article>
        </div>

        <TopicDepthSlot subjectId="cs702d" topicId="1.6" readingMode={readingMode} />

        <ExamBlueprintAccordion
          title="7-Mark RGPV Exam Answer Blueprint: CS702(D) Unit 1 Strategy"
          intro="Structure any 7-mark Big Data Unit 1 answer using these 4 high-scoring steps:"
          steps={[
            {
              heading: 'Clear Definition + Context (2–3 lines)',
              detail: 'Define Big Data via volume/velocity/variety exceeding traditional RDBMS limits.',
            },
            {
              heading: 'Draw the 5 Vs or Pipeline Diagram',
              detail: 'Always sketch the 5 Vs hub or the Scale-Up vs Scale-Out cluster comparison box.',
            },
            {
              heading: 'Structured Comparison Table / Bullets',
              detail: 'Use crisp points (Structured vs Unstructured, Schema-on-Write vs Schema-on-Read).',
            },
            {
              heading: 'Industry Example',
              detail: 'Close with a concrete case like Netflix recommendations, UPI fraud scoring, or IoT telemetry.',
            },
          ]}
        />
      </section>
    </div>
  );
}
