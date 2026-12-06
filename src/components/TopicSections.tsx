import { useState } from 'react';
import type { ReadingMode } from '../data/syllabusData';
import {
  AbcFlowchartDiagram,
  ComponentConnectorDiagram,
  EvolutionTimelineDiagram,
  Iso9126Diagram,
  SpiralModelDiagram,
} from './TopicDiagrams';

interface TopicHeaderProps {
  topicId: string;
  kicker: string;
  title: string;
  isRevised: boolean;
  onToggleRevise: (topicId: string) => void;
}

function TopicHeader({ topicId, kicker, title, isRevised, onToggleRevise }: TopicHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-secondary">{kicker}</span>
        <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
          {title}
        </h2>
      </div>
      <button
        type="button"
        onClick={() => onToggleRevise(topicId)}
        aria-pressed={isRevised}
        className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded border font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
          isRevised
            ? 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant hover:border-light-primary'
            : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          {isRevised ? 'check_circle' : 'radio_button_unchecked'}
        </span>
        <span>{isRevised ? 'Revised' : 'Mark Revised'}</span>
      </button>
    </div>
  );
}

function IntuitionCallout({ text }: { text: string }) {
  return (
    <div className="bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
      <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5" aria-hidden="true">
        lightbulb
      </span>
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-lg">How to understand it</span>
        <p className="text-body-md text-pretty">{text}</p>
      </div>
    </div>
  );
}

interface TopicSectionsProps {
  readingMode: ReadingMode;
  revisedTopics: Set<string>;
  onToggleRevise: (topicId: string) => void;
}

export function TopicSections({ readingMode, revisedTopics, onToggleRevise }: TopicSectionsProps) {
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const isFull = readingMode === 'full';

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl flex flex-col gap-section">
      {/* Hero Intro */}
      <section className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Unit 1: Software Architecture Foundations &amp; Quality
        </h1>
        <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Point-by-point theoretical notes tailored for RGPV CS701 pen-and-paper exams. Each topic pairs plain intuition with exam-ready bullet points, redrawable flowcharts, and real-world examples.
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
          title="Software Development Methodology & Models (with Issues)"
          isRevised={revisedTopics.has('1.1')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="A development methodology is the roadmap a team follows from idea to working software. Choosing the wrong model (like Waterfall for a fast-changing startup app) causes rework, missed deadlines, and architectural rot." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              1. Waterfall Model (Linear Sequential)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Flow:</strong> Requirements → Design → Implementation → Testing → Maintenance.
              </li>
              <li>
                <strong>Best when:</strong> Requirements are 100% fixed and well-understood (e.g., payroll or embedded firmware).
              </li>
              {isFull && (
                <li>
                  <strong>Key Issues:</strong> Cannot accommodate changing requirements; working software is seen very late; high risk of architectural flaws discovered during testing.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              2. Prototyping Model
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Flow:</strong> Quick mock-up built → User evaluates → Refine requirements → Build final system.
              </li>
              <li>
                <strong>Best when:</strong> UI/UX or user requirements are unclear initially.
              </li>
              {isFull && (
                <li>
                  <strong>Key Issues:</strong> Users may mistake the throwaway prototype for the final product; poor internal architecture if quick hacks are kept in production.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              3. Spiral Model (Boehm, 1986)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Flow:</strong> 4 Quadrants repeated in loops: Determine Objectives → Risk Analysis → Develop &amp; Test → Plan Next Iteration.
              </li>
              <li>
                <strong>Best when:</strong> Large, mission-critical, high-risk enterprise systems.
              </li>
              {isFull && (
                <li>
                  <strong>Key Issues:</strong> Expensive and complex; project success depends heavily on expert risk-assessment skills.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              4. Iterative &amp; Agile Models
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Flow:</strong> Deliver working increments in short sprints (2–4 weeks) with continuous stakeholder feedback.
              </li>
              <li>
                <strong>Best when:</strong> Evolving web/mobile products (e.g., e-commerce, food delivery).
              </li>
              {isFull && (
                <li>
                  <strong>Key Issues:</strong> Architecture can become fragmented (&ldquo;big ball of mud&rdquo;) if upfront architectural runway and refactoring are neglected.
                </li>
              )}
            </ul>
          </article>
        </div>

        {isFull && <SpiralModelDiagram />}
      </section>

      {/* ==================== TOPIC 1.2 ==================== */}
      <section
        id="topic-1-2"
        data-topic-section="1.2"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.2"
          kicker="TOPIC 1.2 · SYLLABUS LINE 1"
          title="Software Quality Model (ISO 9126 & McCall's)"
          isRevised={revisedTopics.has('1.2')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text='A Software Quality Model breaks down vague "good software" into measurable attributes. In software architecture, quality attributes (like availability, modifiability, and performance) drive every structural choice.' />

        <Iso9126Diagram />

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              McCall&apos;s Quality Model (3 Perspectives)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Product Operation:</strong> Correctness, Reliability, Efficiency, Integrity, Usability (how well it runs daily).
              </li>
              <li>
                <strong>Product Revision:</strong> Maintainability, Flexibility, Testability (how easily developers can fix or extend it).
              </li>
              <li>
                <strong>Product Transition:</strong> Portability, Reusability, Interoperability (how easily it moves to new hardware/platforms).
              </li>
            </ul>
          </div>
        )}
      </section>

      {/* ==================== TOPIC 1.3 ==================== */}
      <section
        id="topic-1-3"
        data-topic-section="1.3"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.3"
          kicker="TOPIC 1.3 · SYLLABUS LINE 2"
          title="Introduction & Evolution of Software Architecture"
          isRevised={revisedTopics.has('1.3')}
          onToggleRevise={onToggleRevise}
        />

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-light-primary">
            Formal Definition (Bass, Clements &amp; Kazman)
          </h3>
          <p className="text-body-md text-light-on-surface text-pretty">
            The <strong>software architecture</strong> of a computing system is the structure or structures of the system, which comprise <strong>software elements</strong>, the <strong>externally visible properties</strong> of those elements, and the <strong>relationships</strong> among them.
          </p>
          <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface mt-gutter-xs">
            <li>
              <strong>Why it matters:</strong> Enables stakeholder communication, captures earliest design decisions (hardest to change), and creates a transferable abstraction of a system.
            </li>
            {isFull && (
              <li>
                <strong>Example:</strong> Choosing a 3-Tier architecture for an online exam portal separates browser UI, grading logic, and SQL storage so each can scale independently.
              </li>
            )}
          </ul>
        </div>

        <EvolutionTimelineDiagram />
      </section>

      {/* ==================== TOPIC 1.4 ==================== */}
      <section
        id="topic-1-4"
        data-topic-section="1.4"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.4"
          kicker="TOPIC 1.4 · SYLLABUS LINE 2"
          title="Software Components & Connectors"
          isRevised={revisedTopics.has('1.4')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Components (Computational Units)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Definition:</strong> Locus of computation and state (e.g., clients, servers, databases, filters, layers).
              </li>
              <li>
                <strong>Interfaces (Ports):</strong> Points of interaction where a component provides or requires services.
              </li>
              {isFull && (
                <li>
                  <strong>Example:</strong> An <em>OrderService</em> microservice or a <em>PostgreSQL</em> database.
                </li>
              )}
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Connectors (Interaction Pathways)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Definition:</strong> Architectural building blocks that mediate communication, coordination, or cooperation among components.
              </li>
              <li>
                <strong>Interfaces (Roles):</strong> Define what each participating component must do (e.g., caller vs callee).
              </li>
              {isFull && (
                <li>
                  <strong>Examples:</strong> Procedure calls (RPC), Unix pipes, event buses (Kafka), HTTP/REST, JDBC connections.
                </li>
              )}
            </ul>
          </article>
        </div>

        <ComponentConnectorDiagram />
      </section>

      {/* ==================== TOPIC 1.5 ==================== */}
      <section
        id="topic-1-5"
        data-topic-section="1.5"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.5"
          kicker="TOPIC 1.5 · SYLLABUS LINE 2"
          title="Common Software Architecture Frameworks"
          isRevised={revisedTopics.has('1.5')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">4+1 View Model</h3>
            <p className="text-body-sm text-light-on-surface-variant">Kruchten · Most asked in RGPV</p>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>Logical View:</strong> End-user functionality (Class diagrams).
              </li>
              <li>
                <strong>Process View:</strong> Concurrency &amp; threads (Sequence/Activity).
              </li>
              <li>
                <strong>Development View:</strong> Module &amp; package organization.
              </li>
              <li>
                <strong>Physical View:</strong> Deployment onto hardware nodes.
              </li>
              <li>
                <strong>+1 Scenarios:</strong> Use cases tying all 4 views together.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">Zachman Framework</h3>
            <p className="text-body-sm text-light-on-surface-variant">6×6 Enterprise Ontology</p>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>Rows (Perspectives):</strong> Planner, Owner, Designer, Builder, Subcontractor, Functioning Enterprise.
              </li>
              <li>
                <strong>Columns (Questions):</strong> What (Data), How (Function), Where (Network), Who (People), When (Time), Why (Motivation).
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">TOGAF (ADM)</h3>
            <p className="text-body-sm text-light-on-surface-variant">Open Group Standard</p>
            <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs text-body-sm text-light-on-surface">
              <li>
                <strong>4 Domains:</strong> Business, Data, Application, Technology Architecture.
              </li>
              <li>
                <strong>ADM Cycle:</strong> Step-by-step iterative process for developing enterprise architectures.
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* ==================== TOPIC 1.6 ==================== */}
      <section
        id="topic-1-6"
        data-topic-section="1.6"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.6"
          kicker="TOPIC 1.6 · SYLLABUS LINE 3"
          title="Architecture Business Cycle (ABC)"
          isRevised={revisedTopics.has('1.6')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="Software architecture is a two-way street: business goals, stakeholders, and tech trends shape the architecture — and once the system ships, it changes the company's capabilities, market position, and future architectures." />

        <AbcFlowchartDiagram />
      </section>

      {/* ==================== TOPIC 1.7 ==================== */}
      <section
        id="topic-1-7"
        data-topic-section="1.7"
        className="scroll-mt-24 flex flex-col gap-gutter-lg"
      >
        <TopicHeader
          topicId="1.7"
          kicker="TOPIC 1.7 · SYLLABUS LINE 3"
          title="Architectural Patterns, Reference Models & Reference Architectures"
          isRevised={revisedTopics.has('1.7')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">Reference Model</h3>
            <p className="text-body-md text-light-on-surface">
              A division of functionality together with data flow between the pieces. It is a standard decomposition of a known problem into parts (e.g., <strong>OSI 7-Layer Model</strong>).
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">Architectural Pattern</h3>
            <p className="text-body-md text-light-on-surface">
              A package of design decisions found repeatedly in practice that solves a recurring structural problem (e.g., <strong>MVC, Layered, Pipes &amp; Filters</strong>).
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">Reference Architecture</h3>
            <p className="text-body-md text-light-on-surface">
              A Reference Model mapped onto software elements and data flows (Reference Model + Architectural Pattern = Reference Architecture, e.g., <strong>JEE / Compiler</strong>).
            </p>
          </article>
        </div>

        {/* Pen-Paper Exam Blueprint Accordion */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <button
            type="button"
            onClick={() => setBlueprintOpen((prev) => !prev)}
            aria-expanded={blueprintOpen}
            className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-left hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-headline text-headline-sm text-light-primary">
              7-Mark RGPV Exam Answer Blueprint: Unit 1 Strategy
            </span>
            <span
              className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-state-change ${
                blueprintOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>
          {blueprintOpen && (
            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <p className="text-body-md text-light-on-surface">
                For any 7-mark theoretical question in CS701 Unit 1, follow this exact 4-step structure on paper:
              </p>
              <ol className="list-decimal pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
                <li>
                  <strong>Standard Definition (2–3 lines):</strong> Quote Bass/Clements or ISO 9126 cleanly.
                </li>
                <li>
                  <strong>Neat Block Diagram / Flowchart:</strong> Examiners award 2–3 marks directly for the ABC loop, Spiral 4-quadrant, or ISO 9126 tree.
                </li>
                <li>
                  <strong>Point-by-Point Explanation:</strong> Use numbered headings with bold keywords rather than long paragraphs.
                </li>
                <li>
                  <strong>Concrete Real-World Example:</strong> End with a 2-line example (e.g., E-commerce OrderService, Banking System, or OSI Model).
                </li>
              </ol>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
