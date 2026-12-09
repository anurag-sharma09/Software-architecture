import type { UnitContent } from './syllabusData';

export const CS701_UNITS: Record<'U2' | 'U3' | 'U4' | 'U5', UnitContent> = {
  U2: {
    code: 'U2',
    shortTitle: 'Models & Styles',
    fullTitle: 'Unit 2: Models & Architectural Styles',
    heroTitle: 'Unit 2: Architectural Styles, Microservices, Reactive & REST',
    heroDesc:
      'Exam-focused RGPV CS701 Unit 2 guide covering Dataflow & Pipes-and-Filters, Call-and-Return/Layered systems, Event-Driven architectures, Microservices, Reactive systems, REST constraints, Repository/Blackboard, and Heterogeneous styles.',
    topics: [
      {
        id: '2.1',
        anchor: 'topic-2-1',
        shortLabel: '2.1 Dataflow & Pipes',
        kicker: 'TOPIC 2.1 · DATAFLOW SYSTEMS',
        title: 'Dataflow Systems & Pipes-and-Filters',
        intuition:
          'In Pipes-and-Filters, independent processing steps (Filters) read streams from input ports, transform data incrementally, and write to output streams connected by Pipes—like Unix shell pipelines.',
        columns: 2,
        cards: [
          {
            title: 'Components, Connectors & Invariants',
            tone: 'primary',
            bullets: [
              { lead: 'Filters (Components)', text: 'Stateless stream transformers that do not know who feeds them or reads from them.' },
              { lead: 'Pipes (Connectors)', text: 'Unidirectional FIFO data conduits buffering streams between filters (e.g., cat file | grep err | sort).' },
            ],
          },
          {
            title: 'Strengths & Weaknesses',
            tone: 'secondary',
            bullets: [
              { lead: 'Pros', text: 'High filter reusability, easy parallel/concurrent execution, and simple composition.' },
              { lead: 'Cons', text: 'Poor for interactive UIs; lowest-common-denominator data parsing overhead between filters.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.2',
        anchor: 'topic-2-2',
        shortLabel: '2.2 Call-Return & Layered',
        kicker: 'TOPIC 2.2 · HIERARCHICAL STYLES',
        title: 'Call-and-Return & Layered Architectural Styles',
        columns: 2,
        cards: [
          {
            title: 'Call-and-Return Family',
            tone: 'primary',
            bullets: [
              { lead: 'Main Program & Subroutines', text: 'Classic top-down functional decomposition with single thread of control.' },
              { lead: 'Object-Oriented & Client-Server', text: 'Encapsulates state inside objects/services communicating via method calls or RPC.' },
            ],
          },
          {
            title: 'Layered Architecture (N-Tier)',
            tone: 'secondary',
            bullets: [
              { lead: 'Strict Layering', text: 'Presentation → Business Logic → Persistence → Database; each layer only calls the layer directly below it.' },
              { lead: 'Trade-offs', text: 'Great separation of concerns & portability (OSI 7-layer), but extra hops can add latency.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.3',
        anchor: 'topic-2-3',
        shortLabel: '2.3 Event-Driven Systems',
        kicker: 'TOPIC 2.3 · IMPLICIT INVOCATION',
        title: 'Event-Driven & Implicit Invocation Architecture',
        columns: 2,
        cards: [
          {
            title: 'Publish-Subscribe Mechanism',
            tone: 'primary',
            bullets: [
              { lead: 'Decoupled Producers & Consumers', text: 'Components announce events to an Event Bus/Broker without knowing which subscribers react.' },
              { lead: 'Examples', text: 'GUI button listeners, Apache Kafka event streams, IDE debugger breakpoints.' },
            ],
          },
          {
            title: 'Pros & Cons',
            tone: 'secondary',
            bullets: [
              { lead: 'Pros', text: 'Plug-and-play extensibility—add new listeners without touching publisher code.' },
              { lead: 'Cons', text: 'Harder to reason about execution order and end-to-end transaction rollback.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.4',
        anchor: 'topic-2-4',
        shortLabel: '2.4 Microservices & Reactive',
        kicker: 'TOPIC 2.4 · DISTRIBUTED SYSTEMS',
        title: 'Microservices & Reactive Systems',
        columns: 2,
        cards: [
          {
            title: 'Microservices Architecture',
            tone: 'primary',
            bullets: [
              { lead: 'Bounded Contexts', text: 'Independently deployable small services owning their own database (Database-per-Service).' },
              { lead: 'Monolith vs. Microservices', text: 'Trades in-process simplicity for independent scaling, fault isolation, and polyglot teams.', fullOnly: true },
            ],
          },
          {
            title: 'Reactive Manifesto (4 Traits)',
            tone: 'secondary',
            bullets: [
              { lead: 'Responsive & Resilient', text: 'Stays responsive under failures via replication, isolation, and circuit breakers.' },
              { lead: 'Elastic & Message-Driven', text: 'Scales up/down under load using asynchronous non-blocking message passing.' },
            ],
          },
        ],
      },
      {
        id: '2.5',
        anchor: 'topic-2-5',
        shortLabel: '2.5 RESTful Architecture',
        kicker: 'TOPIC 2.5 · WEB ARCHITECTURE',
        title: 'RESTful Architectural Style & Constraints',
        columns: 2,
        cards: [
          {
            title: 'Roy Fielding’s 6 REST Constraints',
            tone: 'primary',
            bullets: [
              { lead: '1. Client-Server & 2. Stateless', text: 'Every HTTP request carries full auth/context; server stores no client session state.' },
              { lead: '3. Cacheable & 4. Layered System', text: 'Responses declare cacheability; proxies/CDNs sit transparently between client and origin.' },
              { lead: '5. Uniform Interface & 6. Code-on-Demand', text: 'Resources identified by URIs manipulated via standard GET/POST/PUT/DELETE + HATEOAS.', fullOnly: true },
            ],
          },
          {
            title: 'HTTP Methods & Idempotency',
            tone: 'secondary',
            bullets: [
              { lead: 'Safe & Idempotent', text: 'GET is safe & idempotent; PUT and DELETE are idempotent; POST is non-idempotent.' },
              { lead: 'Status Codes', text: '200 OK, 201 Created, 400 Bad Request, 401/403 Auth, 404 Not Found, 500 Server Error.' },
            ],
          },
        ],
      },
      {
        id: '2.6',
        anchor: 'topic-2-6',
        shortLabel: '2.6 Repository & Blackboard',
        kicker: 'TOPIC 2.6 · DATA-CENTERED & HYBRID',
        title: 'Repository, Blackboard & Heterogeneous Styles',
        columns: 2,
        cards: [
          {
            title: 'Repository vs. Blackboard',
            tone: 'primary',
            bullets: [
              { lead: 'Repository Style', text: 'Central passive data store accessed by independent client tools (e.g., Compilers, Git, Banking DB).' },
              { lead: 'Blackboard Style', text: 'Shared workspace where specialist knowledge sources react opportunistically when data matches (e.g., speech/AI diagnosis).' },
            ],
          },
          {
            title: 'Heterogeneous Architectures',
            tone: 'secondary',
            bullets: [
              { lead: 'Real Systems Mix Styles', text: 'An e-commerce platform uses REST at the edge, Microservices internally, Kafka Event-Driven buses, and Layered SQL persistence.' },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS701 Unit 2 Strategy',
      intro: 'Score cleanly on Architectural Styles questions in Unit 2:',
      steps: [
        { heading: 'Identify Components & Connectors', detail: 'Every style is defined by its components (e.g., Filters, Layers, Brokers) and connectors (Pipes, RPC, Events).' },
        { heading: 'Draw a Clean Box-and-Arrow Diagram', detail: 'Sketch the pipeline, layered stack, or pub-sub event bus.' },
        { heading: 'List Advantages & Limitations', detail: 'Include 2–3 pros and 2 cons (e.g., latency, debugging difficulty).' },
        { heading: 'End with a Practical System', detail: 'Cite Unix pipes, OSI model, Kafka microservices, or HTTP REST APIs.' },
      ],
    },
  },

  U3: {
    code: 'U3',
    shortTitle: 'Tech & Middleware',
    fullTitle: 'Unit 3: Implementation Technologies & Middleware',
    heroTitle: 'Unit 3: ADLs, Web Frameworks & Enterprise Middleware',
    heroDesc:
      'RGPV CS701 Unit 3 guide covering Architecture Description Languages (ADLs) & UML, Struts & Hibernate, Node.js & Angular, J2EE/Jakarta EE, JDBC/JNDI/JMS, and RMI/CORBA distributed objects.',
    topics: [
      {
        id: '3.1',
        anchor: 'topic-3-1',
        shortLabel: '3.1 ADLs & UML Modeling',
        kicker: 'TOPIC 3.1 · FORMAL MODELING',
        title: 'Architecture Description Languages (ADLs) & UML',
        columns: 2,
        cards: [
          {
            title: 'Architecture Description Languages',
            tone: 'primary',
            bullets: [
              { lead: 'Purpose', text: 'Formal notations (Acme, Wright, Darwin, Rapide, C2) for specifying components, ports, connectors, roles, and configurations.' },
              { lead: 'Benefit', text: 'Enables early static verification of deadlocks, protocol mismatches, and throughput before coding.' },
            ],
          },
          {
            title: 'UML Architectural Diagrams',
            tone: 'secondary',
            bullets: [
              { lead: 'Structural', text: 'Component Diagram (provided/required lollipop-socket interfaces), Deployment Diagram (nodes & artifacts), Package Diagram.' },
              { lead: 'Behavioral', text: 'Sequence, Activity, and Statechart diagrams capturing runtime connector protocols.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '3.2',
        anchor: 'topic-3-2',
        shortLabel: '3.2 Struts & Hibernate',
        kicker: 'TOPIC 3.2 · JAVA FRAMEWORKS',
        title: 'Struts MVC & Hibernate ORM Frameworks',
        columns: 2,
        cards: [
          {
            title: 'Apache Struts (MVC2 Pattern)',
            tone: 'primary',
            bullets: [
              { lead: 'Front Controller', text: 'ActionServlet / FilterDispatcher routes HTTP requests via struts-config.xml to Action classes and JSP Views.' },
            ],
          },
          {
            title: 'Hibernate (ORM Layer)',
            tone: 'secondary',
            bullets: [
              { lead: 'Object-Relational Mapping', text: 'Maps Java POJOs to RDBMS tables using SessionFactory, HQL, lazy loading, and first/second-level caching.' },
            ],
          },
        ],
      },
      {
        id: '3.3',
        anchor: 'topic-3-3',
        shortLabel: '3.3 Node.js & Angular',
        kicker: 'TOPIC 3.3 · MODERN WEB STACKS',
        title: 'Modern Web Stacks: Node.js & Angular',
        columns: 2,
        cards: [
          {
            title: 'Node.js (Event-Driven Backend)',
            tone: 'primary',
            bullets: [
              { lead: 'V8 + libuv Event Loop', text: 'Single-threaded non-blocking I/O handles thousands of concurrent API connections efficiently.' },
              { lead: 'Ideal Use', text: 'REST/GraphQL microservices, real-time WebSockets, BFF gateways.' },
            ],
          },
          {
            title: 'Angular (Component SPA Frontend)',
            tone: 'secondary',
            bullets: [
              { lead: 'TypeScript + DI + RxJS', text: 'Structured SPA architecture with NgModules/Standalone Components, Services, Dependency Injection, and Reactive forms.' },
            ],
          },
        ],
      },
      {
        id: '3.4',
        anchor: 'topic-3-4',
        shortLabel: '3.4 J2EE / Jakarta EE',
        kicker: 'TOPIC 3.4 · ENTERPRISE JAVA',
        title: 'J2EE / Jakarta EE Multi-Tier Architecture',
        columns: 2,
        cards: [
          {
            title: '4 Logical Tiers',
            tone: 'primary',
            bullets: [
              { lead: 'Client & Web Tier', text: 'Browser/mobile clients talking to Servlets and JSP/JSF inside the Web Container.' },
              { lead: 'Business & EIS Tier', text: 'Enterprise JavaBeans (Stateless/Stateful Session Beans) in the EJB Container backed by RDBMS/ERP.' },
            ],
          },
          {
            title: 'Container Services',
            tone: 'secondary',
            bullets: [
              { lead: 'Cross-Cutting Concerns', text: 'Application server automates transaction management (JTA), security, pooling, and lifecycle.' },
            ],
          },
        ],
      },
      {
        id: '3.5',
        anchor: 'topic-3-5',
        shortLabel: '3.5 JDBC, JNDI & JMS',
        kicker: 'TOPIC 3.5 · ENTERPRISE APIS',
        title: 'Enterprise Middleware: JDBC, JNDI & JMS',
        columns: 3,
        cards: [
          {
            title: 'JDBC (Database Access)',
            tone: 'primary',
            summary: 'Vendor-neutral Java API for SQL connections, PreparedStatements, ResultSets, and connection pooling (Drivers Type 1–4).',
          },
          {
            title: 'JNDI (Naming & Directory)',
            tone: 'primary',
            summary: 'Unified lookup directory letting components locate DataSources, EJBs, and JMS queues by logical name instead of hardcoded IPs.',
          },
          {
            title: 'JMS (Async Messaging)',
            tone: 'secondary',
            summary: 'Enterprise messaging API supporting Point-to-Point (Queues) and Publish-Subscribe (Topics) for decoupled reliability.',
          },
        ],
      },
      {
        id: '3.6',
        anchor: 'topic-3-6',
        shortLabel: '3.6 RMI & CORBA',
        kicker: 'TOPIC 3.6 · DISTRIBUTED OBJECTS',
        title: 'Distributed Objects: Java RMI & CORBA',
        columns: 2,
        cards: [
          {
            title: 'Java RMI (Remote Method Invocation)',
            tone: 'primary',
            bullets: [
              { lead: 'Java-to-Java RPC', text: 'Client invokes methods on a Stub (proxy), which marshals arguments over JRMP to the server Skeleton/Remote Object.' },
              { lead: 'RMI Registry', text: 'Lookup service binding remote object names to stubs.' },
            ],
          },
          {
            title: 'CORBA (OMG Standard)',
            tone: 'secondary',
            bullets: [
              { lead: 'Language-Neutral IDL', text: 'Uses Interface Definition Language (IDL) + ORB (Object Request Broker) over IIOP so C++, Java, and Python objects interoperate.' },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS701 Unit 3 Strategy',
      intro: 'Structure middleware and framework questions in Unit 3 cleanly:',
      steps: [
        { heading: 'Classify the Technology Role', detail: 'State whether it is an ADL, Web/ORM framework, or Distributed Middleware.' },
        { heading: 'Draw Container / Stub-Skeleton Diagram', detail: 'Sketch J2EE tiers, RMI Stub→ORB/JRMP→Skeleton, or Struts MVC request flow.' },
        { heading: 'Highlight Key Interfaces', detail: 'Mention DriverManager/Connection (JDBC), InitialContext (JNDI), Queue/Topic (JMS), or IDL (CORBA).' },
        { heading: 'Compare Alternatives', detail: 'Contrast RMI (Java-only) vs. CORBA (multi-language IDL), or Blocking I/O vs. Node.js Event Loop.' },
      ],
    },
  },

  U4: {
    code: 'U4',
    shortTitle: 'Analysis & ATAM',
    fullTitle: 'Unit 4: Architecture Analysis & Design',
    heroTitle: 'Unit 4: ATAM, CBAM, ARID, ADD & Architecture Reuse',
    heroDesc:
      'Complete RGPV CS701 Unit 4 guide covering ATAM tradeoff evaluation, CBAM economic ROI analysis, ARID intermediate design reviews, Attribute-Driven Design (ADD), and DSSA/Reuse strategies.',
    topics: [
      {
        id: '4.1',
        anchor: 'topic-4-1',
        shortLabel: '4.1 ATAM Evaluation',
        kicker: 'TOPIC 4.1 · EVALUATION METHOD',
        title: 'Architecture Tradeoff Analysis Method (ATAM)',
        intuition:
          'ATAM evaluates an architecture BEFORE expensive coding finishes by testing quality-attribute scenarios (Utility Tree) to expose Risk, Sensitivity, and Tradeoff points.',
        columns: 2,
        cards: [
          {
            title: 'Key ATAM Outputs (Exam Must-Write)',
            tone: 'primary',
            bullets: [
              { lead: 'Sensitivity Point', text: 'An architectural parameter critical to achieving one quality attribute (e.g., encryption level affects security).' },
              { lead: 'Tradeoff Point', text: 'A decision affecting multiple quality attributes in opposite directions (e.g., replication boosts availability but hurts write latency/cost).' },
              { lead: 'Risks & Non-Risks', text: 'Potentially problematic vs. sound architectural choices.', fullOnly: true },
            ],
          },
          {
            title: '9 ATAM Steps (4 Phases)',
            tone: 'secondary',
            bullets: [
              { lead: 'Presentation & Investigation', text: 'Present ATAM, Business Drivers, and Architecture; identify architectural approaches; generate Quality Attribute Utility Tree.' },
              { lead: 'Analysis & Reporting', text: 'Analyze approaches, brainstorm/prioritize stakeholder scenarios, and present Risks/Sensitivity/Tradeoff findings.' },
            ],
          },
        ],
      },
      {
        id: '4.2',
        anchor: 'topic-4-2',
        shortLabel: '4.2 CBAM Economics',
        kicker: 'TOPIC 4.2 · COST-BENEFIT ANALYSIS',
        title: 'Cost Benefit Analysis Method (CBAM)',
        columns: 2,
        cards: [
          {
            title: 'Bridging Technical & Business Decisions',
            tone: 'primary',
            bullets: [
              { lead: 'Why CBAM Exists', text: 'ATAM uncovers technical tradeoffs, while CBAM adds economic modeling (Benefit, Cost, ROI = Benefit / Cost) to pick the best architectural strategy within budget.' },
            ],
          },
          {
            title: 'CBAM Workflow',
            tone: 'secondary',
            bullets: [
              { lead: 'Utility-Response Curves', text: 'Stakeholders assign utility scores (0–100) to best/current/worst responses, rank strategies by Total Benefit / Cost ratio.' },
            ],
          },
        ],
      },
      {
        id: '4.3',
        anchor: 'topic-4-3',
        shortLabel: '4.3 ARID Design Reviews',
        kicker: 'TOPIC 4.3 · ACTIVE DESIGN REVIEW',
        title: 'Active Reviews for Intermediate Designs (ARID)',
        columns: 2,
        cards: [
          {
            title: 'Hybrid of ADR + ATAM',
            tone: 'primary',
            bullets: [
              { lead: 'Focus', text: 'Checks whether a partial/intermediate design is usable and clear for developers who will implement against it.' },
            ],
          },
          {
            title: '2-Phase Execution',
            tone: 'secondary',
            bullets: [
              { lead: 'Phase 1 (Rehearsal) & Phase 2 (Review)', text: 'Reviewers prepare seed scenarios and actually write pseudo-code/diagrams using the proposed APIs to spot missing interfaces.' },
            ],
          },
        ],
      },
      {
        id: '4.4',
        anchor: 'topic-4-4',
        shortLabel: '4.4 Attribute-Driven (ADD)',
        kicker: 'TOPIC 4.4 · ARCHITECTURE DESIGN',
        title: 'Attribute-Driven Design (ADD) Method',
        columns: 2,
        cards: [
          {
            title: 'Recursive Quality-First Decomposition',
            tone: 'primary',
            bullets: [
              { lead: 'Inputs', text: 'Functional requirements, constraints, and prioritized Quality Attribute Scenarios.' },
              { lead: 'Tactics & Patterns', text: 'Choose architectural patterns/tactics (e.g., Heartbeat for availability, Caching for performance) to satisfy drivers.' },
            ],
          },
          {
            title: 'ADD Step Cycle',
            tone: 'secondary',
            bullets: [
              { lead: 'Iterate per Module', text: 'Select element to decompose → identify architectural drivers → select design concepts → instantiate & allocate responsibilities → define interfaces → repeat.' },
            ],
          },
        ],
      },
      {
        id: '4.5',
        anchor: 'topic-4-5',
        shortLabel: '4.5 Reuse & DSSA',
        kicker: 'TOPIC 4.5 · REUSE STRATEGIES',
        title: 'Architecture Reuse & Domain-Specific Architecture (DSSA)',
        columns: 2,
        cards: [
          {
            title: 'Software Product Lines (SPL)',
            tone: 'primary',
            bullets: [
              { lead: 'Core Assets + Variation Points', text: 'Build a shared platform architecture once and derive product variants economically.' },
            ],
          },
          {
            title: 'Domain-Specific Software Architecture (DSSA)',
            tone: 'secondary',
            bullets: [
              { lead: 'Domain Model + Reference Arch', text: 'Captures standard domain vocabulary, components, and requirements for a vertical domain (e.g., avionics, e-commerce, medical imaging).' },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS701 Unit 4 Strategy',
      intro: 'ATAM, CBAM, and ADD are top-priority questions in CS701 Unit 4:',
      steps: [
        { heading: 'State Method Goal in 2 Lines', detail: 'ATAM = risk & tradeoff discovery; CBAM = ROI/cost-benefit prioritization; ADD = recursive quality-driven design.' },
        { heading: 'Draw Utility Tree or Step Flow', detail: 'Sketch Root → Quality Attributes → Scenarios (Utility Tree) or the 4 ATAM phases.' },
        { heading: 'Define Sensitivity vs. Tradeoff Points', detail: 'Give a crisp concrete example (e.g., encryption vs. latency).' },
        { heading: 'Compare Methods Briefly', detail: 'Note how CBAM extends ATAM economically and ARID targets intermediate developer usability.' },
      ],
    },
  },

  U5: {
    code: 'U5',
    shortTitle: 'Documentation',
    fullTitle: 'Unit 5: Architecture Documentation',
    heroTitle: 'Unit 5: Views, Refinement, Context Diagrams & 7-Part Template',
    heroDesc:
      'RGPV CS701 Unit 5 study guide covering Principles of Sound Documentation, Architectural Views & Refinement, Context Diagrams, Documenting Variability, and the 7-Part Interface/View Packet Template.',
    topics: [
      {
        id: '5.1',
        anchor: 'topic-5-1',
        shortLabel: '5.1 Sound Documentation',
        kicker: 'TOPIC 5.1 · DOCUMENTATION RULES',
        title: 'Principles of Sound Architecture Documentation',
        columns: 2,
        cards: [
          {
            title: 'Rules 1–4 (Clements et al.)',
            tone: 'primary',
            bullets: [
              { lead: '1. Write from Reader’s Point of View', text: 'Structure docs for maintainers, testers, and managers—not just the author.' },
              { lead: '2. Avoid Unnecessary Repetition', text: 'Keep a single source of truth; cross-reference instead of copy-pasting.' },
              { lead: '3. Avoid Ambiguity & 4. Use Standard Org', text: 'Always include a legend/key for boxes and arrows; follow a consistent view template.', fullOnly: true },
            ],
          },
          {
            title: 'Rules 5–7',
            tone: 'secondary',
            bullets: [
              { lead: '5. Record Rationale', text: 'Document WHY an option was chosen and what alternatives were rejected.' },
              { lead: '6. Keep Current & 7. Review for Fitness', text: 'Treat architecture docs as living artifacts and verify them with actual stakeholders.' },
            ],
          },
        ],
      },
      {
        id: '5.2',
        anchor: 'topic-5-2',
        shortLabel: '5.2 Views & Refinement',
        kicker: 'TOPIC 5.2 · VIEWS & BEYOND',
        title: 'Architectural Views, Viewtypes & Refinement',
        columns: 3,
        cards: [
          {
            title: 'Module Viewtype',
            tone: 'primary',
            summary: 'Static code structure: Decomposition, Uses, Generalization, and Layered views used by developers.',
          },
          {
            title: 'Component & Connector (C&C)',
            tone: 'primary',
            summary: 'Runtime execution structure: Pipes-and-Filters, Client-Server, Shared-Data, and Pub-Sub interactions.',
          },
          {
            title: 'Allocation Viewtype',
            tone: 'secondary',
            summary: 'Maps software onto external environments: Deployment (hardware nodes), Implementation (files/repos), and Work Assignment (teams).',
          },
        ],
        extraSection: {
          title: 'Refinement Principle',
          bullets: [
            { lead: 'Top-Down Zooming', text: 'Start with a high-level overview (1-page context + coarse blocks), then refine complex elements into child view packets with clear parent-child traceability.' },
          ],
        },
      },
      {
        id: '5.3',
        anchor: 'topic-5-3',
        shortLabel: '5.3 Context Diagrams',
        kicker: 'TOPIC 5.3 · SYSTEM BOUNDARIES',
        title: 'System Context Diagrams & Scope Boundaries',
        columns: 2,
        cards: [
          {
            title: 'What Context Diagrams Show',
            tone: 'primary',
            bullets: [
              { lead: 'System as a Black Box', text: 'Draws the system in the center surrounded by external actors, sensors, third-party APIs, and legacy databases.' },
            ],
          },
          {
            title: 'Why They Matter',
            tone: 'secondary',
            bullets: [
              { lead: 'Scope Contract', text: 'Clarifies what is INSIDE the team’s responsibility vs. OUTSIDE external dependencies and data flows.' },
            ],
          },
        ],
      },
      {
        id: '5.4',
        anchor: 'topic-5-4',
        shortLabel: '5.4 Documenting Variability',
        kicker: 'TOPIC 5.4 · VARIATION POINTS',
        title: 'Documenting Variability & Software Product Lines',
        columns: 2,
        cards: [
          {
            title: 'Variation Points & Binding Time',
            tone: 'primary',
            bullets: [
              { lead: 'Variation Point', text: 'Explicitly marks optional or alternative components (e.g., PaymentGateway = Razorpay | Stripe).' },
              { lead: 'Binding Time', text: 'Specifies when choice is locked: compile-time, build-time, startup config, or runtime feature flag.' },
            ],
          },
          {
            title: 'Documenting Options',
            tone: 'secondary',
            bullets: [
              { lead: 'Mechanisms', text: 'Feature models, parameterized templates, inheritance/plugins, or runtime configuration tables.' },
            ],
          },
        ],
      },
      {
        id: '5.5',
        anchor: 'topic-5-5',
        shortLabel: '5.5 Interfaces & 7-Part',
        kicker: 'TOPIC 5.5 · STANDARD TEMPLATES',
        title: 'Documenting Interfaces & View Packet 7-Part Template',
        columns: 2,
        cards: [
          {
            title: 'Interface Documentation Elements',
            tone: 'primary',
            bullets: [
              { lead: 'Identity, Resources & Syntax', text: 'Signatures, data types, and exceptions.' },
              { lead: 'Semantics, Variability & Quality', text: 'Pre/post-conditions, error handling, latency/throughput guarantees, and usage examples.' },
            ],
          },
          {
            title: '7-Part View Packet Template (Clements)',
            tone: 'secondary',
            bullets: [
              { lead: 'Parts 1–4', text: '1. Primary Presentation (diagram + key), 2. Element Catalog, 3. Context Diagram, 4. Variability Guide.' },
              { lead: 'Parts 5–7', text: '5. Architecture Background (rationale), 6. Glossary of Terms, 7. Other Information (change history/owners).' },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS701 Unit 5 Strategy',
      intro: 'For Documentation Principles, Views, or the 7-Part Template:',
      steps: [
        { heading: 'State Core Purpose', detail: 'Documentation communicates architecture to stakeholders and records design rationale.' },
        { heading: 'List the 3 Viewtypes or 7 Template Parts', detail: 'Module / C&C / Allocation, or Primary Presentation → Element Catalog → Context → Variability → Background → Glossary → Info.' },
        { heading: 'Draw a Simple Context + Legend Diagram', detail: 'Always remind the examiner that every diagram requires a Key/Legend (Rule 3).' },
        { heading: 'Give Concrete Examples', detail: 'Mention Deployment view, REST OpenAPI interface spec, or feature flags for variability.' },
      ],
    },
  },
};
