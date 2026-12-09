import type { TopicDepthContent } from '../syllabusData';

export const CS701_DEPTH_U1_U2: Record<string, TopicDepthContent> = {
  '1.1': {
    topicId: '1.1',
    introduction: {
      definition:
        'A software development methodology (SDLC model) is a structured framework that defines the phases, deliverables, reviews, and risk-control checkpoints used to conceive, design, build, test, and evolve software.',
      importance:
        'Process model choices directly constrain software architecture: rigid linear models freeze requirements early, whereas iterative and spiral models allow continuous architectural validation and risk prototyping.',
      relevance:
        'Modern engineering teams combine Agile sprint delivery with upfront architectural runways (DevOps/CI-CD) for cloud services, banking platforms, and embedded systems.',
    },
    detailedSections: [
      {
        heading: 'How SDLC Models Shape Architectural Decisions',
        paragraphs: [
          'Every SDLC process defines when major structural decisions are committed and how costly it is to revise them. In Waterfall, architecture is designed once after requirements sign-off, assuming zero ambiguity. If a non-functional requirement such as 10,000 concurrent users surfaces during testing, the system often requires an expensive rewrite.',
          'In Boehm’s Spiral Model, each cycle explicitly evaluates technical risks by building throwaway architectural prototypes before committing engineering budget. Agile/Iterative models deliver working slices every 2–4 weeks, requiring modular architectures (such as Layered or Microservices) so teams can evolve features safely without breaking existing modules.',
        ],
        bullets: [
          { lead: 'Waterfall Issue', text: 'Late integration and late customer visibility hide architectural bottlenecks until system testing.' },
          { lead: 'Prototyping Issue', text: 'Scope creep and "quick-and-dirty" UI prototypes shipped directly to production cause severe technical debt.' },
          { lead: 'RAD Issue', text: 'Rapid Application Development (time-boxed 60–90 days) fails on large distributed systems lacking modular boundaries.' },
          { lead: 'Agile Issue', text: 'Without dedicated refactoring and architectural runway, emergent design degrades into a tangled monolith.' },
        ],
      },
    ],
    workingMechanism: {
      title: 'Risk-Driven Spiral Cycle Execution',
      steps: [
        { step: 'Objective & Alternative Identification', detail: 'Capture functional goals, quality constraints (latency, cost), and candidate architectures.' },
        { step: 'Risk Analysis & Prototyping', detail: 'Spot high-risk unknowns (scalability, third-party APIs) and validate with a focused proof-of-concept.' },
        { step: 'Development & Verification', detail: 'Build and test the verified increment using appropriate engineering practices.' },
        { step: 'Stakeholder Review & Next-Cycle Planning', detail: 'Audit deliverables, refine architecture baseline, and commit to the next spiral loop.' },
      ],
    },
    examples: {
      beginner: 'Building a college attendance portal with Waterfall works when rules are fixed; building a new food-delivery app needs Agile iterations because user needs change weekly.',
      technical: 'Before building a national UPI switch, architects run a Spiral risk prototype to benchmark Kafka throughput and database failover latency before coding UI screens.',
    },
    comparisonTable: {
      title: 'Comparison of Software Development Models',
      headers: ['Model', 'Requirements Stability', 'Risk Handling', 'Architectural Impact', 'Primary Issue'],
      rows: [
        ['Waterfall', 'Fixed upfront', 'Low (late testing)', 'Big Design Up Front', 'Expensive requirement changes'],
        ['Prototyping', 'Unclear / evolving', 'Moderate (UI clarity)', 'Weak if throwaway kept', 'Prototype mistaken for product'],
        ['Spiral (Boehm)', 'Complex / high-risk', 'Explicit quadrant', 'Prototyped early', 'High cost & risk-expert dependency'],
        ['Agile / Iterative', 'Continuously evolving', 'Short feedback loops', 'Incremental / modular', 'Architectural erosion if unmanaged'],
      ],
    },
    applications: [
      'Waterfall / V-Model for safety-critical avionics and medical firmware',
      'Boehm Spiral for defense, banking core modernization, and large ERP rollouts',
      'Agile + CI/CD for SaaS web platforms, fintech apps, and mobile products',
    ],
    examPrep: {
      keyDefinitions: [
        'SDLC: Structured sequence of phases governing software creation, verification, and maintenance.',
        'Spiral Model: Risk-driven iterative process proposed by Barry Boehm combining prototyping with controlled progression.',
      ],
      pointsToRemember: [
        'Always pair each model with its specific architectural limitation (rework, prototype debt, complexity, fragmentation).',
        'Draw the 4 quadrants of the Spiral Model cleanly in 7-mark answers.',
      ],
      shortQuestions: [
        { q: 'Why does Waterfall fail on ambiguous projects?', a: 'It assumes 100% frozen requirements upfront; working software appears only at the end, making late architectural flaws prohibitively costly.' },
        { q: 'What is RAD methodology?', a: 'Rapid Application Development uses component reuse and parallel teams to deliver systems in 60–90 days, unsuitable when high scalability or custom architecture is needed.' },
      ],
      longQuestions: [
        {
          q: 'Describe various models of software development with their issues.',
          pyqRef: 'Dec 2024 1(a) · Jun 2025 1(b)',
          outline: ['Define SDLC & link to architecture', 'Explain Waterfall, Prototyping, Spiral, RAD & Agile', 'Draw 4-quadrant Spiral diagram', 'Summarize comparison table & issues'],
        },
      ],
      diagramToPractice: "Boehm's 4-Quadrant Spiral Model Flowchart",
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.2', label: '1.2 Software Quality Model' },
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Architecture Business Cycle' },
    ],
  },

  '1.2': {
    topicId: '1.2',
    introduction: {
      definition:
        "A Software Quality Model decomposes overall software quality into measurable characteristics and sub-characteristics—most notably McCall's Quality Model (1977) and ISO/IEC 9126 (later evolved into ISO 25010).",
      importance:
        'Architects make structural decisions specifically to satisfy quality attributes (run-time qualities like performance/availability and design-time qualities like maintainability/portability).',
      relevance:
        'Used in enterprise SLA contracts, government software tenders, and architecture evaluation methods like ATAM.',
    },
    detailedSections: [
      {
        heading: 'ISO/IEC 9126 — 6 Core Characteristics',
        paragraphs: [
          'ISO 9126 standardizes external/internal quality into six top-level characteristics: Functionality (suitability, accuracy, interoperability, security), Reliability (maturity, fault tolerance, recoverability), Usability (understandability, learnability, operability), Efficiency (time and resource behavior), Maintainability (analyzability, changeability, stability, testability), and Portability (adaptability, installability, conformance, replaceability).',
        ],
      },
      {
        heading: "McCall's Quality Model — 3 Perspectives & 11 Factors",
        paragraphs: [
          "Jim McCall organized 11 quality factors around three lifecycle perspectives: Product Operation (Correctness, Reliability, Efficiency, Integrity, Usability), Product Revision (Maintainability, Flexibility, Testability), and Product Transition (Portability, Reusability, Interoperability).",
        ],
      },
    ],
    examples: {
      beginner: 'A fast banking app (Efficiency) that crashes weekly lacks Reliability; an accurate app with confusing buttons lacks Usability.',
      technical: 'Splitting an e-commerce monolith into clean service APIs boosts Maintainability (changeability) and Portability while requiring careful tuning for Efficiency (network latency).',
    },
    comparisonTable: {
      title: "McCall's Model vs. ISO/IEC 9126",
      headers: ['Dimension', "McCall's Quality Model (1977)", 'ISO/IEC 9126 Standard'],
      rows: [
        ['Structure', '3 Perspectives → 11 Quality Factors → Criteria', '6 Characteristics → 27 Sub-characteristics'],
        ['Security Focus', 'Grouped under Integrity (Operation)', 'Sub-characteristic under Functionality'],
        ['Quality in Use', 'Implicit in Product Operation', 'Explicitly separated (Effectiveness, Productivity, Safety, Satisfaction)'],
        ['Primary Audience', 'Developers & project managers', 'International standard for vendors & buyers'],
      ],
    },
    applications: [
      'Defining non-functional acceptance criteria in banking and healthcare RFPs',
      'Driving architectural tactics in Attribute-Driven Design (ADD)',
    ],
    examPrep: {
      keyDefinitions: [
        'ISO 9126: International standard defining software quality via 6 characteristics and 27 sub-characteristics.',
        "McCall's Model: Quality framework grouping 11 factors into Operation, Revision, and Transition.",
      ],
      pointsToRemember: [
        'Memorize ISO 9126 mnemonic: F-R-U-E-M-P (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability).',
        'Remember McCall’s 3 perspectives: Operation (5 factors), Revision (3 factors), Transition (3 factors).',
      ],
      shortQuestions: [
        { q: 'List the 3 factors under Product Transition in McCall’s model.', a: 'Portability, Reusability, and Interoperability.' },
        { q: 'Name the 6 characteristics of ISO 9126.', a: 'Functionality, Reliability, Usability, Efficiency, Maintainability, and Portability.' },
      ],
      longQuestions: [
        {
          q: "What is Software Quality Model? Explain McCall's and ISO 9126 models.",
          pyqRef: 'Nov 2023 1(b) · Dec 2025 1(b)',
          outline: ['Define quality model & architectural link', 'Draw ISO 9126 tree diagram', 'Explain McCall 3 perspectives (11 factors)', 'Include comparison table'],
        },
      ],
      diagramToPractice: 'ISO 9126 6-Characteristic Tree Diagram',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 ATAM Evaluation' },
      { unitCode: 'U4', topicId: '4.4', label: '4.4 Attribute-Driven Design' },
    ],
  },

  '1.3': {
    topicId: '1.3',
    introduction: {
      definition:
        'Per Bass, Clements & Kazman, software architecture is the structure or structures of a system, comprising software elements, the externally visible properties of those elements, and the relationships among them.',
      importance:
        'Architecture captures the earliest, hardest-to-change design decisions, enables stakeholder communication, and determines system-wide qualities.',
      relevance:
        'Modern cloud-native engineering relies on clear architectural boundaries to scale teams independently without breaking production.',
    },
    detailedSections: [
      {
        heading: 'Why Architecture Evolved as a Discipline',
        paragraphs: [
          'In the 1960s–1970s, systems were small enough that control-flow and data structures sufficed. As systems crossed millions of lines of code in the 1980s–1990s (Mary Shaw & David Garlan, Perry & Wolf), module-level design could no longer solve system-wide bottlenecks, reuse, and distributed integration.',
          'From 2000 onward, enterprise frameworks (J2EE/.NET), Service-Oriented Architecture (SOA), cloud-native Microservices, and Serverless/Event-driven systems turned software architecture into a first-class engineering discipline.',
        ],
      },
    ],
    examples: {
      beginner: 'Like a building blueprint, architecture decides load-bearing walls, plumbing, and exits before painting rooms.',
      technical: 'Separating a university exam portal into Browser SPA, Stateless API Cluster, and Replicated PostgreSQL lets 50,000 students submit papers concurrently without crashing the database.',
    },
    prosCons: {
      advantages: ['Shared mental model across stakeholders', 'Early verification of quality attributes', 'Supports reusable product-line platforms'],
      disadvantages: ['Upfront architectural design adds planning overhead', 'Poorly chosen early boundaries cause costly refactoring later'],
    },
    applications: ['System modernization from monoliths to microservices', 'Enterprise cloud migration planning'],
    examPrep: {
      keyDefinitions: [
        'Software Architecture: Elements + externally visible properties + relationships (Bass, Clements & Kazman).',
      ],
      pointsToRemember: [
        'Architecture is NOT just one diagram—a system has multiple structures (module, runtime C&C, allocation).',
        'Architecture represents earliest design decisions and serves as a transferable abstraction.',
      ],
      shortQuestions: [
        { q: 'Why does architecture represent earliest design decisions?', a: 'It constrains all downstream coding/testing, is hardest to change later, and governs system-wide qualities like scalability and security.' },
      ],
      longQuestions: [
        {
          q: 'Define Software Architecture and trace its evolution.',
          pyqRef: 'Nov 2023 1(a)',
          outline: ['Quote Bass, Clements & Kazman verbatim', 'Explain 3 reasons architecture matters', 'Draw 1960s→2020s evolution timeline', 'Provide 3-tier system example'],
        },
      ],
      diagramToPractice: 'Software Architecture Evolution Timeline (1960s–Present)',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Components & Connectors' },
      { unitCode: 'U1', topicId: '1.5', label: '1.5 Architecture Frameworks' },
    ],
  },

  '1.4': {
    topicId: '1.4',
    introduction: {
      definition:
        'In the Component-and-Connector (C&C) view, Components are runtime units of computation and data storage, while Connectors are first-class interaction mechanisms mediating communication and coordination among components.',
      importance:
        'Treating connectors as explicit architectural elements (not invisible lines) exposes bottlenecks, failure modes, coupling, and protocol mismatches early.',
      relevance:
        'Every distributed application relies on explicit components (API services, DBs, caches) connected via well-defined connectors (REST/HTTP, gRPC, Kafka, JDBC).',
    },
    detailedSections: [
      {
        heading: 'Ports vs. Roles (Formal Interface Model)',
        paragraphs: [
          'A Component exposes Ports—interaction points defining services it provides or requires (e.g., an HTTP `/orders` port or a SQL client port). A Connector defines Roles—the obligations of each participant (e.g., Caller vs. Callee in RPC, Producer vs. Consumer in Kafka, Reader vs. Writer in a Unix Pipe).',
          'Attachments bind component Ports to connector Roles to form a complete runtime configuration.',
        ],
      },
    ],
    examples: {
      beginner: 'Appliances (toaster, fridge) are Components; wall sockets (Ports) plug into power cords/extension strips (Connectors) with Plug/Outlet Roles.',
      technical: 'An OrderService microservice (Component) emits an OrderPlaced event via its Producer Port into an Apache Kafka Topic (Connector) consumed by InventoryService.',
    },
    comparisonTable: {
      title: 'Components vs. Connectors',
      headers: ['Aspect', 'Component', 'Connector'],
      rows: [
        ['Primary Role', 'Computation & state storage', 'Communication, coordination & conversion'],
        ['Interface Name', 'Ports (Provided / Required)', 'Roles (e.g., Caller / Callee, Pipe In / Out)'],
        ['Examples', 'Client, Server, Filter, Database, Layer', 'RPC, HTTP/REST, Pipe, Event Bus, JDBC'],
      ],
    },
    applications: ['Microservice service-mesh design', 'ADL modeling in Wright/Acme'],
    examPrep: {
      keyDefinitions: [
        'Component: Principal computational element and data store in a runtime system.',
        'Connector: Architectural element mediating interactions among components.',
      ],
      pointsToRemember: ['Ports belong to Components; Roles belong to Connectors; Attachments link them.'],
      shortQuestions: [
        { q: 'Distinguish Ports and Roles.', a: 'Ports are interaction interfaces on Components; Roles are participant slots defined by Connectors.' },
      ],
      longQuestions: [
        {
          q: 'What are software components and connectors? Explain with examples.',
          pyqRef: 'Dec 2025 1(a)',
          outline: ['Define Component & Port', 'Define Connector & Role', 'Draw Component-Port-Connector-Role diagram', 'List 5 real connector types'],
        },
      ],
      diagramToPractice: 'Component–Port–Connector–Role Attachment Diagram',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Pipes & Filters' },
      { unitCode: 'U3', topicId: '3.1', label: '3.1 ADLs & UML' },
    ],
  },

  '1.5': {
    topicId: '1.5',
    introduction: {
      definition:
        'An Architecture Framework provides standardized viewpoints, templates, and vocabularies so different stakeholders (developers, operators, business owners) can inspect the system from their specific concerns.',
      importance:
        'No single diagram satisfies everyone; frameworks prevent missed requirements by organizing Logical, Process, Development, Physical, and Business perspectives.',
      relevance:
        'Kruchten’s 4+1 View Model is foundational in UML/software engineering, while Zachman and TOGAF govern large enterprise IT landscapes.',
    },
    detailedSections: [
      {
        heading: "Kruchten's 4+1 View Model",
        paragraphs: [
          'Defines four orthogonal views tied together by "+1" Scenarios (use cases): Logical View (domain objects & class diagrams for end-users), Process View (threads, synchronization & performance for integrators), Development View (modules, packages & build layout for programmers), and Physical View (hardware nodes & deployment topology for DevOps/admins).',
        ],
      },
      {
        heading: 'Zachman Framework & TOGAF ADM',
        paragraphs: [
          'Zachman is a 6×6 enterprise ontology crossing 6 stakeholder Perspectives (Planner, Owner, Designer, Builder, Subcontractor, Enterprise) with 6 interrogatives (What, How, Where, Who, When, Why). TOGAF (The Open Group Architecture Framework) centers on the Architecture Development Method (ADM) cycle spanning Business, Data, Application, and Technology domains.',
        ],
      },
    ],
    diagram: {
      title: "Diagram: Kruchten's 4+1 Architectural View Model",
      nodes: [
        { title: 'Logical View', subtitle: 'Classes & Domain', note: 'Functional requirements for end-users (UML Class/Object diagrams).', tone: 'primary' },
        { title: 'Process View', subtitle: 'Threads & Sync', note: 'Concurrency, throughput, and deadlocks (Sequence/Activity diagrams).', tone: 'secondary' },
        { title: 'Development & Physical', subtitle: 'Modules + Nodes', note: 'Code packages for programmers + Server topology for deployment.', tone: 'primary' },
        { title: '+1 Scenarios', subtitle: 'Use Cases Glue', note: 'End-to-end scenarios validating that all 4 views align.', tone: 'success' },
      ],
      explanation: 'All four views (Logical, Process, Development, Physical) are validated against concrete +1 Use-Case Scenarios.',
    },
    examples: {
      beginner: 'A hospital blueprint has separate electrical, plumbing, structural, and floor-plan sheets—all showing the same hospital for different specialists.',
      technical: 'For a banking API, Logical shows Account/Ledger classes, Process shows async payment threads, Development shows Git/Maven modules, and Physical shows Kubernetes pods across availability zones.',
    },
    comparisonTable: {
      title: '4+1 View Model vs. Zachman vs. TOGAF',
      headers: ['Framework', 'Scope', 'Core Structure', 'Best Used For'],
      rows: [
        ['Kruchten 4+1', 'Software System', '4 Views + Scenarios', 'UML-based software architecture specs'],
        ['Zachman', 'Enterprise Ontology', '6 Rows × 6 Columns matrix', 'Complete enterprise artifact classification'],
        ['TOGAF (ADM)', 'Enterprise IT Process', 'Iterative ADM Wheel (4 domains)', 'Step-by-step enterprise governance'],
      ],
    },
    applications: ['Enterprise IT governance (TOGAF)', 'Large system architecture blueprints (4+1)'],
    examPrep: {
      keyDefinitions: [
        '4+1 View Model: Kruchten’s five-view framework (Logical, Process, Development, Physical + Scenarios).',
        'Zachman Framework: 6×6 classification matrix mapping stakeholder roles to 6 fundamental questions.',
      ],
      pointsToRemember: ['Mention UML diagram mapping for each 4+1 view (Class, Sequence, Component, Deployment, Use Case).'],
      shortQuestions: [
        { q: 'What is the "+1" in Kruchten’s 4+1 model?', a: 'Use-case scenarios that unify and validate the Logical, Process, Development, and Physical views.' },
      ],
      longQuestions: [
        {
          q: 'Explain common software architecture frameworks (4+1, Zachman, TOGAF).',
          outline: ['Define Architecture Framework', 'Detail Kruchten 4+1 with UML mappings', 'Describe Zachman 6×6 and TOGAF ADM', 'Include comparison table'],
        },
      ],
      diagramToPractice: "Kruchten's 4+1 View Model Box Diagram",
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Views & Refinement' },
      { unitCode: 'U3', topicId: '3.1', label: '3.1 ADLs & UML' },
    ],
  },

  '1.6': {
    topicId: '1.6',
    introduction: {
      definition:
        'The Architecture Business Cycle (ABC), formulated by Bass, Clements & Kazman, models the bidirectional feedback loop between business/technical environments, the architect, the architecture, the built system, and future organizations.',
      importance:
        'Architecture is never created in a vacuum—stakeholders, business goals, and technical experience shape the architecture, and the shipped system reshapes the organization itself.',
      relevance:
        'Explains how Amazon’s service-oriented mandate created AWS and how Netflix’s streaming architecture transformed media delivery.',
    },
    detailedSections: [
      {
        heading: 'Influences Shaping the Architecture (Upstream)',
        paragraphs: [
          'Four major forces determine architectural choices: (1) Stakeholders (end-users, customers, managers, maintainers), (2) Developing Organization (team structure, existing investments, strategic goals — Conway’s Law), (3) Architect’s Background & Experience (familiar styles and patterns), and (4) Technical Environment (current cloud, DB, and framework standards).',
        ],
      },
      {
        heading: 'Feedback Loop After Deployment (Downstream)',
        paragraphs: [
          'Once the architecture yields a running system, that system changes the developing organization’s technical skills, market reputation, and competitive assets—which then feed directly into the next generation of architectures.',
        ],
      },
    ],
    examples: {
      beginner: 'A startup builds a food-delivery app; after scaling it, the company gains expertise in live GPS routing and later sells logistics APIs to other firms.',
      technical: 'Amazon built internal scalable storage/compute architectures for retail peaks; those capabilities fed back into the organization to launch AWS.',
    },
    applications: ['Product-line strategy planning', 'Aligning engineering architecture with business ROI'],
    examPrep: {
      keyDefinitions: [
        'ABC: Closed-loop cycle explaining how organizational, stakeholder, and technical factors influence architecture and vice versa.',
      ],
      pointsToRemember: ['Conway’s Law: System structure tends to mirror the communication structure of the organization building it.'],
      shortQuestions: [
        { q: 'List the 4 upstream influences in ABC.', a: 'Stakeholders, Developing Organization, Architect’s Background, and Technical Environment.' },
      ],
      longQuestions: [
        {
          q: 'Explain the Architecture Business Cycle (ABC) in detail with a neat diagram.',
          pyqRef: 'Dec 2024 1(b) · Jun 2025 1(a)',
          outline: ['Define ABC', 'Draw closed-loop ABC flowchart', 'Explain 4 upstream influences', 'Explain downstream organizational feedback'],
        },
      ],
      diagramToPractice: 'Architecture Business Cycle Closed-Loop Flowchart',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.3', label: '1.3 Intro & Evolution' },
      { unitCode: 'U4', topicId: '4.2', label: '4.2 CBAM Economics' },
    ],
  },

  '1.7': {
    topicId: '1.7',
    introduction: {
      definition:
        'A Reference Model decomposes a known domain into functional parts and data flows; an Architectural Pattern packages recurring structural design decisions; a Reference Architecture maps a Reference Model onto software elements using patterns.',
      importance:
        'Clarifies the exact abstraction hierarchy used when discussing standards (OSI, Compilers, JEE) vs. reusable structural templates (MVC, Layered, Microservices).',
      relevance:
        'Enterprise architects start from domain Reference Architectures (e.g., AWS Well-Architected Serverless, AUTOSAR automotive) and customize them with patterns.',
    },
    detailedSections: [
      {
        heading: 'The Equation: Reference Model + Architectural Pattern = Reference Architecture',
        paragraphs: [
          'A Reference Model answers "What functions exist and how does data flow?" without prescribing software technology (e.g., OSI 7-Layer Model or Standard Compiler phases: Lexer → Parser → Optimizer → CodeGen).',
          'An Architectural Pattern answers "How should elements interact to achieve quality goals?" without domain semantics (e.g., MVC, Pipes-and-Filters, Broker). Combining them yields a concrete Reference Architecture for a domain.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Reference Model + Pattern → Reference Architecture',
      nodes: [
        { title: 'Reference Model', subtitle: 'Domain + Data Flow', note: 'Functional decomposition of a problem domain (e.g., OSI 7-Layer Model).', tone: 'primary' },
        { title: 'Architectural Pattern', subtitle: 'Reusable Structure', note: 'Recurring solution packaging quality trade-offs (e.g., Layered, MVC, Pipes).', tone: 'secondary' },
        { title: 'Reference Architecture', subtitle: 'Mapped SW Elements', note: 'Reference Model mapped onto concrete software components using patterns.', tone: 'success' },
      ],
      explanation: 'Mapping a domain Reference Model through Architectural Patterns produces a concrete Reference Architecture.',
    },
    examples: {
      beginner: 'Reference Model = general recipe steps; Pattern = baking technique; Reference Architecture = complete blueprint for an industrial bakery.',
      technical: 'Compiler Reference Model (Lexing → Parsing → IR → CodeGen) + Pipes-and-Filters pattern = LLVM/GCC compiler Reference Architecture.',
    },
    comparisonTable: {
      title: 'Reference Model vs. Architectural Pattern vs. Reference Architecture',
      headers: ['Concept', 'Focus', 'Domain Specific?', 'Concrete Example'],
      rows: [
        ['Reference Model', 'Functional decomposition & data flow', 'Yes (abstract)', 'OSI 7-Layer Model, Compiler Pipeline'],
        ['Architectural Pattern', 'Reusable structural & quality solution', 'No (generic)', 'MVC, Layered, Pipes & Filters, Broker'],
        ['Reference Architecture', 'Software elements fulfilling the model', 'Yes (concrete)', 'Jakarta EE Web Profile, AUTOSAR, LLVM'],
      ],
    },
    applications: ['Standardizing automotive (AUTOSAR), banking, and cloud enterprise platforms'],
    examPrep: {
      keyDefinitions: [
        'Reference Architecture: A reference model mapped onto software elements and the data flows between them.',
      ],
      pointsToRemember: ['Write the formula: Reference Architecture = Reference Model + Architectural Pattern(s).'],
      shortQuestions: [
        { q: 'Distinguish Reference Model and Reference Architecture.', a: 'A Reference Model divides functionality conceptually, while a Reference Architecture maps those functions onto concrete software elements.' },
      ],
      longQuestions: [
        {
          q: 'Differentiate Architectural Patterns, Reference Models, and Reference Architectures.',
          pyqRef: 'Nov 2023 8(b) · Jun 2025 2(a)',
          outline: ['Define all 3 terms', 'Show Reference Model + Pattern = Reference Architecture equation', 'Include 3-column comparison table', 'Give OSI/MVC/Compiler examples'],
        },
      ],
      diagramToPractice: 'Reference Model + Pattern → Reference Architecture Block Diagram',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Pipes & Filters' },
      { unitCode: 'U4', topicId: '4.5', label: '4.5 Reuse & DSSA' },
    ],
  },

  '2.1': {
    topicId: '2.1',
    introduction: {
      definition:
        'A Dataflow architecture models computation as a stream of data moving through independent processing stages; Pipes-and-Filters is its classic style where Filters transform streams and Pipes transport FIFO buffers.',
      importance:
        'Eliminates shared mutable state, making parallelization, filter composition, and pipeline reuse effortless.',
      relevance:
        'Powers Unix shells, compiler front-ends, image/audio processing graphs (FFmpeg), and Big Data ETL streaming.',
    },
    detailedSections: [
      {
        heading: 'Filter Independence & Pipe Semantics',
        paragraphs: [
          'Each Filter has input and output ports and executes incrementally as bytes arrive—without knowing the identity of upstream or downstream filters. Pipes act as bounded FIFO queues providing buffering and backpressure between filters running at different speeds.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Pipes-and-Filters Dataflow Architecture',
      nodes: [
        { title: 'Data Source', subtitle: 'Raw Input Stream', note: 'File, sensor stream, or stdin feeding the first pipe.', tone: 'primary' },
        { title: 'Filter 1 (Parse)', subtitle: 'Clean & Tokenize', note: 'Incremental stateless transformation; independent of other filters.', tone: 'secondary' },
        { title: 'Filter 2 (Transform)', subtitle: 'Aggregate / Sort', note: 'Connected via unidirectional FIFO Pipe buffer.', tone: 'primary' },
        { title: 'Data Sink', subtitle: 'Final Output', note: 'Writes processed output stream to file, console, or DB.', tone: 'success' },
      ],
      explanation: 'Filters communicate exclusively through unidirectional FIFO Pipes without sharing global memory.',
    },
    examples: {
      beginner: 'A car wash conveyor belt where each station (soap → brush → rinse → dry) acts as a Filter and the belt acts as a Pipe.',
      technical: 'Unix pipeline `cat access.log | grep "500" | sort | uniq -c` chains four independent Filters via OS kernel Pipes.',
    },
    prosCons: {
      advantages: ['Easy to reuse, replace, or reorder filters', 'Natural parallel/concurrent execution', 'Simple reasoning via input-output throughput'],
      disadvantages: ['Poor fit for interactive request-response UIs', 'Parsing/unparsing overhead across plain byte streams'],
    },
    applications: ['Unix/Linux CLI pipelines', 'Compilers (Lexer → Parser → Optimizer)', 'Media transcoding (FFmpeg)'],
    examPrep: {
      keyDefinitions: ['Filter: Autonomous stream transformer.', 'Pipe: Unidirectional FIFO data channel connecting filter ports.'],
      pointsToRemember: ['Filters never share state and must not assume who sits upstream/downstream.'],
      shortQuestions: [{ q: 'Why are Pipes-and-Filters poor for interactive apps?', a: 'Batch/stream transformation introduces latency and lacks bi-directional shared UI state.' }],
      longQuestions: [
        {
          q: 'Explain Pipes and Filters architectural style in detail.',
          pyqRef: 'Nov 2023 6(b)',
          outline: ['Define Dataflow & Pipes-and-Filters', 'Draw Source→Filter→Pipe→Filter→Sink diagram', 'Explain Unix/Compiler examples', 'List pros & cons'],
        },
      ],
      diagramToPractice: 'Source → Filter → Pipe → Filter → Sink Flowchart',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.2', label: '2.2 Call-Return & Layered' },
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Components & Connectors' },
    ],
  },

  '2.2': {
    topicId: '2.2',
    introduction: {
      definition:
        'Call-and-Return styles organize execution hierarchically via explicit control transfer (Main-Subroutine, OO, Client-Server), while the Layered style partitions software into stacked virtual machines where layer N serves layer N+1.',
      importance:
        'Provides crisp separation of concerns, encapsulation, and independent layer replacement across OS kernels, networks, and enterprise backends.',
      relevance:
        'Foundational to TCP/IP, OSI 7-Layer networking, Spring Boot/Express N-tier APIs, and operating system HALs.',
    },
    detailedSections: [
      {
        heading: 'Strict vs. Relaxed Layering & Intermediaries',
        paragraphs: [
          'In Strict Layering, layer i may only invoke layer i−1 directly below it (maximizing portability and encapsulation). In Relaxed Layering, higher layers may bypass directly to lower layers for performance. Layers act as intermediaries abstracting common services (e.g., logging, DB access) from business logic.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: N-Tier Layered Architecture',
      nodes: [
        { title: 'Presentation Layer', subtitle: 'UI / Controllers', note: 'Handles HTTP routing, validation, and user rendering.', tone: 'primary' },
        { title: 'Business Layer', subtitle: 'Domain Rules', note: 'Encapsulates core workflows and invariants, isolated from DB/UI.', tone: 'secondary' },
        { title: 'Persistence Layer', subtitle: 'ORM / Repositories', note: 'Abstracts SQL/NoSQL queries via standard data interfaces.', tone: 'primary' },
        { title: 'Database Layer', subtitle: 'Storage Engine', note: 'Durable relational or document storage.', tone: 'success' },
      ],
      explanation: 'Each layer exposes well-defined interfaces upward and hides lower-level implementation details.',
    },
    examples: {
      beginner: 'In an organization, a customer talks to the receptionist (Presentation), who consults the manager (Business), who checks the filing room (Persistence).',
      technical: 'OSI 7-Layer stack lets a browser swap Wi-Fi for 5G (Physical/Link layers) without changing HTTP application code.',
    },
    prosCons: {
      advantages: ['High maintainability and testability via layer isolation', 'Easy hardware/DB swapping via abstraction'],
      disadvantages: ['Cascading request overhead hurts ultra-low-latency paths', 'Risk of "sinkhole" pass-through boilerplate'],
    },
    applications: ['Enterprise web backends (Controller → Service → DAO)', 'OS kernels and network protocol stacks'],
    examPrep: {
      keyDefinitions: ['Layered Style: Hierarchical organization where each layer provides services to the layer above and consumes from below.'],
      pointsToRemember: ['Highlight abstraction of common services, encapsulation, and intermediary roles (Dec 2024 PYQ).'],
      shortQuestions: [{ q: 'What is Strict vs. Relaxed layering?', a: 'Strict restricts calls to the immediate layer below (i→i-1); Relaxed permits skipping layers for performance.' }],
      longQuestions: [
        {
          q: 'Describe how the layered pattern uses abstract common services, encapsulation, and an intermediary.',
          pyqRef: 'Dec 2024 7(a) · Dec 2024 2(b)',
          outline: ['Define Call-and-Return & Layered styles', 'Draw 4-tier stack diagram', 'Explain encapsulation & intermediary roles', 'Discuss trade-offs'],
        },
      ],
      diagramToPractice: '4-Layer Stack Diagram with Strict Downward Arrows',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.3', label: '2.3 Event-Driven Systems' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 J2EE Multi-Tier' },
    ],
  },

  '2.3': {
    topicId: '2.3',
    introduction: {
      definition:
        'Event-Driven Architecture (Implicit Invocation) decouples components by having producers broadcast events to an Event Bus/Broker, which invokes registered subscribers without the producer knowing who listens.',
      importance:
        'Enables loose coupling, asynchronous responsiveness, and plug-and-play extensibility.',
      relevance:
        'Powers Apache Kafka event meshes, React/DOM event handlers, IoT telemetry pipelines, and fintech notification workflows.',
    },
    detailedSections: [
      {
        heading: 'Explicit vs. Implicit Invocation',
        paragraphs: [
          'In explicit invocation (RPC/function call), caller names the callee directly. In implicit invocation, a component emits `OrderPaid` and an event dispatcher notifies Analytics, EmailService, and WarehouseService independently. Adding a FraudService tomorrow requires zero changes to PaymentService.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Event-Driven Publish-Subscribe Flow',
      nodes: [
        { title: 'Event Producer', subtitle: 'Emits Event', note: 'Publishes OrderCreated without knowing downstream listeners.', tone: 'primary' },
        { title: 'Event Broker', subtitle: 'Kafka / Bus', note: 'Routes and buffers events reliably by topic/subscription.', tone: 'secondary' },
        { title: 'Subscriber A', subtitle: 'Email / Notify', note: 'Triggered asynchronously to send confirmation.', tone: 'success' },
        { title: 'Subscriber B', subtitle: 'Inventory Update', note: 'Deducts stock independently in parallel.', tone: 'success' },
      ],
      explanation: 'Producers and consumers remain completely decoupled via the Event Broker.',
    },
    examples: {
      beginner: 'YouTube creators upload a video (publish); YouTube notifies all subscribed users automatically without the creator knowing each subscriber.',
      technical: 'When a user pays via UPI, PaymentService publishes `PaymentSucceeded` to Kafka; Ledger, SMS, and Cashback services react asynchronously.',
    },
    prosCons: {
      advantages: ['Zero compile-time coupling between producer and consumers', 'Natural resilience and load-leveling via queues'],
      disadvantages: ['No guarantee on exact execution order or timing', 'End-to-end distributed tracing & rollback are harder'],
    },
    applications: ['Microservice event choreography (Kafka/RabbitMQ)', 'GUI & browser DOM listeners'],
    examPrep: {
      keyDefinitions: ['Implicit Invocation: Triggering procedures indirectly in response to announced events rather than direct calls.'],
      pointsToRemember: ['Contrast Direct Call (tight coupling) vs Event Bus (loose coupling).'],
      shortQuestions: [{ q: 'Why is debugging harder in Event-Driven systems?', a: 'Control flow is non-deterministic across async queues, requiring correlation IDs for tracing.' }],
      longQuestions: [
        {
          q: 'Explain Event-Driven (Implicit Invocation) architectural style with diagram and trade-offs.',
          outline: ['Define Implicit Invocation & Pub-Sub', 'Draw Producer→Broker→Subscribers diagram', 'Explain real-world Kafka example', 'List pros & cons'],
        },
      ],
      diagramToPractice: 'Producer → Event Bus → Multiple Subscribers Diagram',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.4', label: '2.4 Microservices & Reactive' },
      { unitCode: 'U3', topicId: '3.5', label: '3.5 JMS Messaging' },
    ],
  },

  '2.4': {
    topicId: '2.4',
    introduction: {
      definition:
        'Microservices decompose an application into small, independently deployable services organized around business capabilities; Reactive Systems follow the Reactive Manifesto (Responsive, Resilient, Elastic, Message-Driven) to stay fast under failures and load spikes.',
      importance:
        'Solves monolithic deployment bottlenecks, allows independent horizontal scaling of hot services, and isolates failures via bulkheads and circuit breakers.',
      relevance:
        'Used across Netflix, Uber, Amazon, and modern cloud Kubernetes platforms.',
    },
    detailedSections: [
      {
        heading: 'Core Microservice Principles & Reactive Traits',
        paragraphs: [
          'Each microservice owns its private database (Database-per-Service) and communicates via lightweight APIs (REST/gRPC) or async events (Kafka). Combined with Reactive design—non-blocking async I/O, circuit breakers, and elastic autoscaling—systems avoid cascading failures when a downstream service slows down.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: API Gateway + Microservices Architecture',
      nodes: [
        { title: 'API Gateway', subtitle: 'Auth & Routing', note: 'Single entry point handling TLS, rate limiting, and routing.', tone: 'primary' },
        { title: 'User Service', subtitle: 'Private User DB', note: 'Independently deployed & scaled user capability.', tone: 'secondary' },
        { title: 'Order Service', subtitle: 'Private Order DB', note: 'Owns its schema; communicates via REST/events.', tone: 'primary' },
        { title: 'Message Broker', subtitle: 'Async Resilience', note: 'Decouples services for reactive elasticity & fault isolation.', tone: 'success' },
      ],
      explanation: 'API Gateway routes external requests while services own private databases and communicate via lightweight protocols.',
    },
    examples: {
      beginner: 'Instead of one giant kitchen making burgers, pizzas, and sushi on one stove, separate specialized stalls operate independently so one oven breaking doesn’t stop the rest.',
      technical: 'During a flash sale, CatalogService scales to 40 Kubernetes pods while BillingService stays at 4 pods—impossible in a tightly coupled monolith.',
    },
    comparisonTable: {
      title: 'Monolithic vs. Microservices Architecture',
      headers: ['Dimension', 'Monolithic', 'Microservices'],
      rows: [
        ['Deployment', 'Single unified binary/WAR', 'Independent per-service deployments'],
        ['Database', 'Shared single database', 'Database-per-service (decentralized)'],
        ['Scaling', 'Scale entire app together', 'Scale individual hot services independently'],
        ['Complexity', 'Simple local debugging, couples over time', 'High distributed ops, network latency & Saga txns'],
      ],
    },
    applications: ['Cloud-native SaaS & streaming backends (Netflix, Amazon)', 'High-throughput fintech & ride-hailing'],
    examPrep: {
      keyDefinitions: [
        'Microservices: Loosely coupled, independently deployable services aligned to bounded business domains.',
        'Reactive System: System designed to be Responsive, Resilient, Elastic, and Message-Driven.',
      ],
      pointsToRemember: ['Always cite Database-per-Service, API Gateway, Circuit Breaker, and independent scaling.'],
      shortQuestions: [{ q: 'Name the 4 traits of a Reactive System.', a: 'Responsive, Resilient, Elastic, and Message-Driven.' }],
      longQuestions: [
        {
          q: 'What is Microservices architecture and how does it enhance scalability compared to Monoliths?',
          pyqRef: 'Jun 2025 3(a) · Dec 2025 2(a)',
          outline: ['Define Microservices & Bounded Context', 'Draw Gateway + Independent Services diagram', 'Include Monolith vs Microservices table', 'Discuss trade-offs (network, Saga)'],
        },
      ],
      diagramToPractice: 'Client → API Gateway → Microservices + Private DBs',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.5', label: '2.5 RESTful Architecture' },
      { unitCode: 'U2', topicId: '2.3', label: '2.3 Event-Driven Systems' },
    ],
  },

  '2.5': {
    topicId: '2.5',
    introduction: {
      definition:
        'REST (Representational State Transfer), defined by Roy Fielding (2000), is an architectural style for distributed hypermedia systems built around resources, uniform HTTP interfaces, and stateless communication.',
      importance:
        'Provides web-scale interoperability, CDN caching, and horizontal backend scaling without server-side session affinity.',
      relevance:
        'Powers nearly all public web APIs, mobile backends, cloud SDKs, and microservice HTTP interfaces.',
    },
    detailedSections: [
      {
        heading: "Fielding's 6 Architectural Constraints",
        paragraphs: [
          '1. Client-Server separation decouples UI from storage. 2. Statelessness requires every request to contain full credentials/state (no server session memory). 3. Cacheability labels responses cacheable/non-cacheable. 4. Uniform Interface standardizes resource URIs, HTTP verbs (GET/POST/PUT/DELETE), JSON representations, and HATEOAS links. 5. Layered System permits CDNs/proxies transparently. 6. Code-on-Demand (optional) allows executable scripts.',
        ],
      },
    ],
    codeExample: {
      title: 'RESTful Resource API & HTTP Semantics',
      code: `GET    /api/v1/students/101   -> 200 OK (Safe & Idempotent)
POST   /api/v1/students       -> 201 Created (Non-idempotent)
PUT    /api/v1/students/101   -> 200 OK (Idempotent full replace)
DELETE /api/v1/students/101   -> 204 No Content (Idempotent)`,
      lineByLine: [
        { line: 'GET /students/101', explanation: 'Retrieves resource representation without mutating server state (safe + cacheable).' },
        { line: 'POST /students', explanation: 'Creates a new resource; repeating twice creates two records (non-idempotent).' },
        { line: 'PUT /students/101', explanation: 'Replaces record 101; repeating yields identical final server state (idempotent).' },
        { line: 'DELETE /students/101', explanation: 'Removes resource 101; subsequent retries leave state unchanged (idempotent).' },
      ],
    },
    examples: {
      beginner: 'Using clean noun URLs (`/books/42`) with standard verbs (`GET` to read, `DELETE` to remove) instead of `/getBookById?id=42`.',
      technical: 'A CDN caches `GET /products/99` (`Cache-Control: max-age=300`), serving 95% of traffic without hitting origin servers.',
    },
    comparisonTable: {
      title: 'REST vs. SOAP Web Services',
      headers: ['Feature', 'REST', 'SOAP'],
      rows: [
        ['Style vs Protocol', 'Architectural style over HTTP', 'Strict XML messaging protocol'],
        ['Data Format', 'JSON (most common), XML, HTML', 'XML only (Envelope/Header/Body)'],
        ['State & Caching', 'Stateless & HTTP-cacheable', 'Not natively HTTP-cacheable'],
        ['Payload Overhead', 'Lightweight & mobile-friendly', 'Verbose XML + WSDL contract'],
      ],
    },
    applications: ['Public cloud APIs (Stripe, GitHub, AWS)', 'Mobile & SPA backend APIs'],
    examPrep: {
      keyDefinitions: [
        'Statelessness: Server stores no client session context between requests; every call is self-contained.',
        'Idempotency: Executing the same request multiple times produces the same server state as executing it once.',
      ],
      pointsToRemember: ['Always list all 6 REST constraints (Client-Server, Stateless, Cacheable, Uniform Interface, Layered, Code-on-Demand).'],
      shortQuestions: [{ q: 'Which HTTP methods are idempotent?', a: 'GET, PUT, and DELETE are idempotent; POST is not idempotent.' }],
      longQuestions: [
        {
          q: 'What are the Architectural Constraints of RESTful API? Explain.',
          pyqRef: 'Nov 2023 2(a) · Dec 2025 2(b)',
          outline: ['Define REST (Roy Fielding)', 'Explain all 6 constraints', 'Show HTTP verbs & status codes', 'Compare REST vs SOAP'],
        },
      ],
      diagramToPractice: 'Client → Stateless Cache/Proxy Layer → REST API Resource Server',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.4', label: '2.4 Microservices & Reactive' },
      { unitCode: 'U3', topicId: '3.3', label: '3.3 Node.js & Angular' },
    ],
  },

  '2.6': {
    topicId: '2.6',
    introduction: {
      definition:
        'Data-Centered architectures revolve around a shared data store accessed by multiple independent components—either passively (Repository) or opportunistically via event/control triggering (Blackboard). Heterogeneous architectures combine multiple styles in one real-world system.',
      importance:
        'Explains how IDEs, compilers, AI expert systems, and modern polyglot platforms integrate shared state with diverse computational styles.',
      relevance:
        'Used in Git/databases (Repository), speech/vision AI pipelines (Blackboard), and hybrid cloud architectures.',
    },
    detailedSections: [
      {
        heading: 'Repository vs. Blackboard Control Model',
        paragraphs: [
          'In a passive Repository, independent client tools (like compiler phases or SQL clients) query and update a central database whenever invoked by the user or driver. In a Blackboard, specialist Knowledge Sources watch a shared Blackboard state and trigger opportunistically whenever partial results appear that they can refine, coordinated by a Control loop.',
        ],
      },
    ],
    examples: {
      beginner: 'Repository = library books checked out on demand; Blackboard = detectives pinning clues to a board while specialists step up whenever they recognize a clue.',
      technical: 'An autonomous vehicle merges Sensor Dataflow (Pipes), a World-Model Blackboard (perception fusion), and Layered safety actuators—a Heterogeneous Architecture.',
    },
    comparisonTable: {
      title: 'Repository vs. Blackboard Style',
      headers: ['Feature', 'Repository', 'Blackboard'],
      rows: [
        ['Control Trigger', 'Client tools initiate reads/writes', 'Blackboard state changes trigger Knowledge Sources'],
        ['Data Store Role', 'Passive central database', 'Active shared workspace driving problem solving'],
        ['Typical Use', 'Compilers, IDEs, Banking DBs', 'Speech recognition, AI diagnosis, robotics'],
      ],
    },
    applications: ['Integrated Development Environments (IDEs)', 'AI inference & sensor-fusion systems'],
    examPrep: {
      keyDefinitions: ['Blackboard Style: Data-centered style where independent knowledge sources opportunistically update a shared solution space.'],
      pointsToRemember: ['Real enterprise systems are always Heterogeneous—combining Layered, REST, Event-Driven, and Repository styles.'],
      shortQuestions: [{ q: 'What is a Heterogeneous Architecture?', a: 'Combining two or more architectural styles hierarchically or side-by-side within one system.' }],
      longQuestions: [
        {
          q: 'Compare Repository and Blackboard architectures and explain Heterogeneous systems.',
          outline: ['Define Data-Centered family', 'Draw Repository vs Blackboard hub diagrams', 'Include comparison table', 'Give real heterogeneous e-commerce example'],
        },
      ],
      diagramToPractice: 'Central Blackboard ↔ Multiple Knowledge Sources + Control Loop',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Pipes & Filters' },
      { unitCode: 'U1', topicId: '1.7', label: '1.7 Patterns & Ref Models' },
    ],
  },
};
