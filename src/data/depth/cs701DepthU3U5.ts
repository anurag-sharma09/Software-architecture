import type { TopicDepthContent } from '../syllabusData';

export const CS701_DEPTH_U3_U5: Record<string, TopicDepthContent> = {
  '3.1': {
    topicId: '3.1',
    introduction: {
      definition:
        'An Architecture Description Language (ADL) is a formal notation for specifying software components, connectors, ports, roles, constraints, and configurations; UML provides visual standardized modeling diagrams (Component, Deployment, Package, Sequence) for architectural communication.',
      importance:
        'Removes ambiguity from informal boxes-and-arrows sketches and allows early static checks for deadlocks, mismatched interfaces, and missing connections.',
      relevance:
        'ADLs (Acme, Wright, Darwin, Rapide, AADL) underpin embedded/aerospace modeling, while UML 2.x Component & Deployment views document enterprise software.',
    },
    detailedSections: [
      {
        heading: 'Core ADL Building Blocks & UML Mapping',
        paragraphs: [
          'Every ADL explicitly declares Components (computational loci), Connectors (interaction protocols), Interfaces (Ports/Roles), and Configurations (topology bindings). Classic ADLs specialize in specific analyses: Wright uses CSP formalisms to detect connector deadlocks; Rapide models event-based simulation; Acme serves as an architecture interchange format.',
          'In UML 2.x, Component Diagrams model provided (lollipop) and required (socket) interfaces, while Deployment Diagrams map software artifacts onto physical/cloud execution nodes.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Formal ADL Configuration Elements',
      nodes: [
        { title: 'Component + Ports', subtitle: 'Provided / Required', note: 'Declares computational module and service ports in Acme/Wright.', tone: 'primary' },
        { title: 'Connector + Roles', subtitle: 'Protocol Rules', note: 'Formalizes caller/callee or pipe semantics (Wright CSP checks).', tone: 'secondary' },
        { title: 'Attachments', subtitle: 'Port ↔ Role Bind', note: 'Binds component ports to connector roles into a valid System.', tone: 'primary' },
        { title: 'UML 2.x Views', subtitle: 'Component & Deploy', note: 'Visual counterpart using lollipop-socket & hardware node diagrams.', tone: 'success' },
      ],
      explanation: 'ADLs bind Component Ports to Connector Roles formally, while UML expresses these structures visually.',
    },
    examples: {
      beginner: 'Writing `System WebApp = { Component client; Component server; Connector http; Attachments { client.req to http.caller; server.api to http.callee } }` leaves zero doubt about how modules connect.',
      technical: 'Avionics teams use AADL (Architecture Analysis & Design Language) to verify bus bandwidth and thread latency before writing flight-control C code.',
    },
    comparisonTable: {
      title: 'ADL vs. UML 2.x vs. Programming Language',
      headers: ['Aspect', 'ADL (Acme / Wright)', 'UML 2.x', 'Java / C++'],
      rows: [
        ['Primary Level', 'Architectural components & connectors', 'Visual multi-view design models', 'Detailed implementation & data structures'],
        ['Connector Support', 'First-class explicit element', 'Associations / lollipop-socket ports', 'Implicit via method calls / sockets'],
        ['Formal Verification', 'High (CSP deadlock, type checks)', 'Moderate (OCL constraints)', 'Compiler type checks only'],
      ],
    },
    applications: ['Safety-critical aerospace & automotive modeling (AADL)', 'Enterprise Component & Deployment UML blueprints'],
    examPrep: {
      keyDefinitions: ['ADL: Formal language for representing software architectures in terms of components, connectors, and configurations.'],
      pointsToRemember: ['Mention Acme, Wright, Darwin, Rapide, C2 as standard ADL examples.', 'Cite UML Component and Deployment diagrams.'],
      shortQuestions: [{ q: 'How does an ADL differ from a programming language?', a: 'Programming languages implement module internals, whereas ADLs specify coarse-grained components, connectors, and system-wide topology.' }],
      longQuestions: [
        {
          q: 'What is an Architecture Description Language (ADL)? Outline its features and UML role.',
          pyqRef: 'Nov 2023 3(a), 7(a) · Jun 2025 4(a)',
          outline: ['Define ADL & motivation', 'Explain Components, Connectors, Ports, Roles & Attachments', 'Name Acme, Wright, Rapide, Darwin', 'Explain UML Component & Deployment diagrams'],
        },
      ],
      diagramToPractice: 'UML Component Lollipop-Socket & Deployment Node Diagram',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Components & Connectors' },
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Views & Refinement' },
    ],
  },

  '3.2': {
    topicId: '3.2',
    introduction: {
      definition:
        'Apache Struts is a Java web framework implementing the Model-View-Controller (MVC2) pattern via a central Front Controller, while Hibernate is an Object-Relational Mapping (ORM) framework bridging Java objects and SQL tables.',
      importance:
        'Separates HTTP navigation/UI rendering from business models and removes repetitive JDBC boilerplate & SQL dialect lock-in.',
      relevance:
        'Foundational in enterprise Java web systems and directly underpins modern Spring MVC + JPA/Hibernate stacks.',
    },
    detailedSections: [
      {
        heading: 'Struts MVC2 Request Lifecycle & Hibernate ORM',
        paragraphs: [
          'In Struts, an incoming HTTP request hits the Front Controller (`ActionServlet` / `FilterDispatcher`), consults `struts-config.xml` / `struts.xml` routing, populates a FormBean/Action, invokes business logic, and forwards to a JSP View. This isolates presentation markup from domain rules.',
          'Hibernate sits in the persistence layer: `Configuration` builds a `SessionFactory`, which opens lightweight `Session` objects to persist POJOs using HQL, Criteria API, dirty checking, lazy loading, and first/second-level caches.',
        ],
      },
    ],
    codeExample: {
      title: 'Hibernate Session Persist & HQL Query Flow',
      code: `Session session = sessionFactory.openSession();
Transaction tx = session.beginTransaction();
Student s = new Student(101, "Anurag");
session.persist(s);
List<Student> list = session.createQuery("FROM Student WHERE id = :id", Student.class).setParameter("id", 101).list();
tx.commit();
session.close();`,
      lineByLine: [
        { line: 'sessionFactory.openSession()', explanation: 'Obtains a database session wrapping a pooled JDBC connection.' },
        { line: 'session.persist(s)', explanation: 'Schedules POJO insertion without writing manual INSERT SQL.' },
        { line: 'session.createQuery(...)', explanation: 'Runs object-oriented HQL translated to target SQL dialect.' },
        { line: 'tx.commit()', explanation: 'Flushes SQL statements atomically and commits transaction.' },
      ],
    },
    examples: {
      beginner: 'Struts is the restaurant waiter/router taking orders to the right chef; Hibernate is the translator turning Java objects into SQL table rows automatically.',
      technical: 'Migrating an enterprise app from Oracle to PostgreSQL with Hibernate requires changing only the dialect property in `hibernate.cfg.xml`.',
    },
    comparisonTable: {
      title: 'Raw JDBC vs. Hibernate ORM',
      headers: ['Aspect', 'Raw JDBC', 'Hibernate ORM'],
      rows: [
        ['Querying', 'Manual SQL strings & ResultSet mapping', 'HQL / JPQL + automatic POJO mapping'],
        ['Caching', 'Manual implementation required', 'Built-in 1st-level (Session) & 2nd-level cache'],
        ['DB Portability', 'Vendor-specific SQL rewrites', 'Dialect abstraction handles SQL differences'],
      ],
    },
    applications: ['Enterprise Java portals & legacy ERP backends', 'Banking CRUD and reporting modules'],
    examPrep: {
      keyDefinitions: [
        'MVC: Architectural pattern separating Model (data/logic), View (UI), and Controller (request dispatch).',
        'ORM: Technique mapping object-oriented domain classes to relational database tables.',
      ],
      pointsToRemember: ['Mention SessionFactory, Session, Transaction, HQL, and lazy loading for Hibernate.', 'Mention ActionServlet/Front Controller for Struts.'],
      shortQuestions: [{ q: 'What is the role of SessionFactory in Hibernate?', a: 'A thread-safe, heavyweight singleton created once per database to dispense lightweight Session instances.' }],
      longQuestions: [
        {
          q: 'Explain MVC architecture with Struts and demonstrate how Hibernate interacts with a database.',
          pyqRef: 'Nov 2023 3(b) · Jun 2025 4(b)',
          outline: ['Explain MVC2 Front Controller flow', 'Draw Browser→Controller→Action→Model/Hibernate→View', 'Explain Hibernate SessionFactory/Session/HQL', 'Include JDBC vs Hibernate table'],
        },
      ],
      diagramToPractice: 'MVC2 Request Lifecycle + Hibernate SessionFactory Flow',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.4', label: '3.4 J2EE Multi-Tier' },
      { unitCode: 'U3', topicId: '3.5', label: '3.5 JDBC, JNDI & JMS' },
    ],
  },

  '3.3': {
    topicId: '3.3',
    introduction: {
      definition:
        'Node.js is a server-side JavaScript runtime built on Chrome V8 and the libuv non-blocking event loop; Angular is a TypeScript-based Single Page Application (SPA) frontend framework structured around components, services, and dependency injection.',
      importance:
        'Enables full-stack JavaScript/TypeScript architectures capable of high-concurrency I/O on the backend and reactive modular UIs in the browser.',
      relevance:
        'Forms the MEAN stack (MongoDB, Express, Angular, Node.js) used across modern SaaS dashboards and real-time collaborative apps.',
    },
    detailedSections: [
      {
        heading: 'Node.js Event Loop vs. Angular Client Architecture',
        paragraphs: [
          'Unlike traditional thread-per-request servers (Apache/Tomcat) that block threads waiting on database/network I/O, Node.js executes JS on a single event loop thread and offloads I/O operations to the OS/libuv worker pool, firing callbacks/Promises upon completion.',
          'Angular runs in the browser, organizing UI into Components (templates + classes), Services (shared HTTP/state logic injected via DI), Routing, and RxJS Observables for async streams.',
        ],
      },
    ],
    examples: {
      beginner: 'A traditional server hires one waiter per table who stands idle while food cooks; Node.js uses one fast waiter who takes orders from all tables and delivers dishes as soon as the kitchen rings the bell.',
      technical: 'An Angular dashboard fetches live telemetry over WebSockets from a Node.js API server handling 20,000 concurrent connections with minimal RAM.',
    },
    comparisonTable: {
      title: 'Node.js vs. Angular',
      headers: ['Dimension', 'Node.js', 'Angular'],
      rows: [
        ['Execution Environment', 'Server-side runtime (V8 + libuv)', 'Client-side browser SPA framework'],
        ['Primary Role', 'REST APIs, WebSockets, BFF microservices', 'Component UI, routing, forms, client state'],
        ['Core Mechanism', 'Single-threaded non-blocking event loop', 'TypeScript components, DI, RxJS change detection'],
        ['Ideal Workload', 'I/O-bound concurrent services (not heavy CPU)', 'Structured enterprise browser applications'],
      ],
    },
    applications: ['MEAN/MERN real-time SaaS apps', 'API Gateways & Backend-for-Frontend (BFF) layers'],
    examPrep: {
      keyDefinitions: ['Event Loop: Non-blocking dispatch mechanism in Node.js that processes async I/O callbacks without spawning a thread per request.'],
      pointsToRemember: ['Always contrast server runtime (Node.js) vs browser SPA framework (Angular) in comparison questions.'],
      shortQuestions: [{ q: 'Why is Node.js unsuitable for heavy CPU computation?', a: 'Long synchronous CPU loops block the single event loop thread, stalling all other concurrent requests.' }],
      longQuestions: [
        {
          q: 'How is Node.js different from Angular and how do they build modern web apps?',
          pyqRef: 'Dec 2024 3(a) · Dec 2025 3(a)',
          outline: ['Define Node.js Event Loop & libuv', 'Define Angular Component + DI + RxJS architecture', 'Draw Browser(Angular) ↔ JSON/REST ↔ Node.js Event Loop', 'Include comparison table'],
        },
      ],
      diagramToPractice: 'Angular SPA ↔ REST/JSON ↔ Node.js Event Loop & libuv Pool',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.5', label: '2.5 RESTful Architecture' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 J2EE Multi-Tier' },
    ],
  },

  '3.4': {
    topicId: '3.4',
    introduction: {
      definition:
        'J2EE / Jakarta EE is a standardized multi-tier enterprise Java platform providing Web Containers (Servlets, JSP) and EJB Containers (Session/Message-Driven Beans) with built-in transaction, security, and pooling services.',
      importance:
        'Separates business logic from infrastructure plumbing so developers focus on domain rules while the application server handles distributed transactions, clustering, and lifecycle.',
      relevance:
        'Powers legacy and modern banking cores, insurance backends, and government portals (WildFly, WebLogic, Payara, Spring/Jakarta ecosystems).',
    },
    detailedSections: [
      {
        heading: 'Servlet Lifecycle & Multi-Tier Containers',
        paragraphs: [
          'A Servlet runs inside the Web Container following three lifecycle methods: `init()` (called once on load), `service()` / `doGet()` / `doPost()` (executed per HTTP request in worker threads), and `destroy()` (cleanup on shutdown). JSP pages compile automatically into Servlets on first request.',
          'Business logic resides in EJBs (Stateless Session Beans for scalable operations, Stateful Session Beans for shopping-cart conversations, and Message-Driven Beans for async JMS queues) inside the EJB Container.',
        ],
      },
    ],
    examples: {
      beginner: 'An apartment building (Application Server) provides electricity, water, and security guards (JTA, JAAS, Pooling) automatically to every resident component (Servlets & EJBs).',
      technical: 'An online ticket booking system uses JSP/Servlets in the Web Tier calling a Stateless EJB `ReservationBean` wrapped in an atomic JTA transaction across Payment and Seat DBs.',
    },
    comparisonTable: {
      title: 'JSP vs. Servlet vs. EJB',
      headers: ['Component', 'Tier / Container', 'Primary Responsibility'],
      rows: [
        ['Servlet', 'Web Tier (Web Container)', 'HTTP request controller, session handling, routing'],
        ['JSP', 'Web Tier (compiles to Servlet)', 'Dynamic HTML view rendering with taglibs'],
        ['EJB (Session/MDB)', 'Business Tier (EJB Container)', 'Transactional business logic, pooling, security, async JMS'],
      ],
    },
    applications: ['Enterprise banking & airline reservation systems', 'E-governance & university examination backends'],
    examPrep: {
      keyDefinitions: ['Servlet Lifecycle: init() → service() (doGet/doPost) → destroy() managed by the Web Container.'],
      pointsToRemember: ['Draw all 4 tiers: Client Tier → Web Tier (JSP/Servlet) → Business Tier (EJB) → EIS Tier (DB/ERP).'],
      shortQuestions: [{ q: 'Compare Stateless vs. Stateful Session Beans.', a: 'Stateless beans hold no client-specific state between calls (easily pooled); Stateful beans retain conversational state per client.' }],
      longQuestions: [
        {
          q: 'Develop/discuss an enterprise architecture using J2EE components (JSP, Servlets, EJBs).',
          pyqRef: 'Dec 2024 3(b) · Jun 2025 5(a) · Dec 2025 3(b)',
          outline: ['Define Jakarta EE 4-tier architecture', 'Draw Client→Web→Business→EIS tier diagram', 'Explain Servlet init/service/destroy lifecycle & JSP', 'Explain EJB container services (JTA, pooling, security)'],
        },
      ],
      diagramToPractice: '4-Tier J2EE Architecture (Client / Web / EJB / EIS)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.5', label: '3.5 JDBC, JNDI & JMS' },
      { unitCode: 'U2', topicId: '2.2', label: '2.2 Layered Systems' },
    ],
  },

  '3.5': {
    topicId: '3.5',
    introduction: {
      definition:
        'JDBC, JNDI, and JMS are the three cornerstone enterprise middleware APIs in Java EE: JDBC standardizes relational database access, JNDI provides logical naming/directory lookups, and JMS provides asynchronous enterprise messaging.',
      importance:
        'Decouples application code from specific database vendors, hardcoded host/port strings, and synchronous blocking calls.',
      relevance:
        'Forms the backbone of connection pooling, service discovery, and reliable message queuing (ActiveMQ, RabbitMQ, IBM MQ) in enterprise systems.',
    },
    detailedSections: [
      {
        heading: 'How JDBC, JNDI & JMS Work Together',
        paragraphs: [
          'Rather than hardcoding DB credentials in code, an administrator binds a pooled DataSource or JMS Queue in JNDI (e.g., `java:comp/env/jdbc/StudentDB`). At runtime, an EJB or Servlet uses JNDI `InitialContext.lookup()` to retrieve the DataSource (and executes SQL via JDBC PreparedStatements) or posts an asynchronous order message to a JMS Queue/Topic.',
        ],
      },
    ],
    examples: {
      beginner: 'JNDI is the phonebook finding contacts by name; JDBC is the spoken database language; JMS is registered postal mail delivered even if the receiver is temporarily offline.',
      technical: 'An e-commerce checkout writes the order via JDBC (`DataSource` looked up via JNDI) and sends an invoice job to a JMS Queue (`Point-to-Point`) so PDF generation doesn’t slow down checkout.',
    },
    comparisonTable: {
      title: 'JMS Point-to-Point (Queue) vs. Publish-Subscribe (Topic)',
      headers: ['Feature', 'Point-to-Point (Queue)', 'Publish-Subscribe (Topic)'],
      rows: [
        ['Delivery Semantics', 'Each message consumed by exactly ONE receiver', 'Message broadcast to ALL active subscribers'],
        ['Buffering', 'Retains messages until a consumer reads them', 'Typically delivered only to active/durable subscribers'],
        ['Use Case', 'Order processing / email worker tasks', 'Live stock tickers / multi-service event notifications'],
      ],
    },
    applications: ['Pooled database access in banking servers', 'Reliable async order & billing pipelines'],
    examPrep: {
      keyDefinitions: [
        'JDBC: Java Database Connectivity API (Types 1–4 drivers; Type 4 Thin Pure-Java is standard).',
        'JNDI: Java Naming and Directory Interface for locating resources by logical name.',
        'JMS: Java Message Service for async Queues and Topics.',
      ],
      pointsToRemember: ['Type 4 JDBC driver talks directly to the DB protocol in pure Java without native middleware.'],
      shortQuestions: [{ q: 'Why use JNDI instead of DriverManager.getConnection()?', a: 'JNDI separates server configuration from application code and enables container-managed connection pooling.' }],
      longQuestions: [
        {
          q: 'Explain enterprise middleware services: JDBC, JNDI, and JMS.',
          outline: ['Define JDBC & 4 driver types', 'Explain JNDI InitialContext lookup', 'Explain JMS Point-to-Point vs Pub-Sub', 'Show integrated enterprise flow'],
        },
      ],
      diagramToPractice: 'App Component → JNDI Lookup → JDBC DataSource / JMS Queue',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.4', label: '3.4 J2EE Multi-Tier' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 RMI & CORBA' },
    ],
  },

  '3.6': {
    topicId: '3.6',
    introduction: {
      definition:
        'Java RMI (Remote Method Invocation) and CORBA (Common Object Request Broker Architecture) are distributed object middleware technologies allowing a client in one JVM/process to invoke methods on an object running on a remote machine transparently.',
      importance:
        'Hides network socket programming, byte serialization (marshaling), and remote location behind local proxy interfaces.',
      relevance:
        'Laid the architectural foundation for gRPC, Protobuf, and modern microservice RPC frameworks.',
    },
    detailedSections: [
      {
        heading: 'Stub-Skeleton Proxy Pattern & CORBA ORB',
        paragraphs: [
          'In Java RMI, the client calls a local proxy called a Stub, which marshals parameters and sends them over JRMP (Java Remote Method Protocol) to the server’s Skeleton/Remote Reference layer, which invokes the real Java object and returns the result.',
          'CORBA (standardized by OMG) generalizes this across languages (C++, Java, Python, Ada): interfaces are written in language-neutral IDL (Interface Definition Language), compiled into client stubs and server skeletons, and routed by an ORB (Object Request Broker) over IIOP.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Distributed Object Invocation (Stub → ORB/JRMP → Skeleton)',
      nodes: [
        { title: 'Client Object', subtitle: 'Local Call', note: 'Invokes interface method transparently as if local.', tone: 'primary' },
        { title: 'Client Stub', subtitle: 'Marshaling Proxy', note: 'Serializes arguments into network stream.', tone: 'secondary' },
        { title: 'JRMP / IIOP ORB', subtitle: 'Network Transport', note: 'Transports invocation across TCP to remote host.', tone: 'primary' },
        { title: 'Skeleton & Server', subtitle: 'Unmarshal & Exec', note: 'Unpacks arguments, runs remote method, returns result.', tone: 'success' },
      ],
      explanation: 'Client Stubs marshal arguments across the network (JRMP in RMI, IIOP/ORB in CORBA) to server Skeletons.',
    },
    examples: {
      beginner: 'Calling a remote helper via an office intercom (Stub → Intercom Wire → Speaker → Helper) feels like talking across a desk.',
      technical: 'A legacy C++ billing engine exposes an IDL interface over CORBA ORB so a Java web portal can call `calculateInvoice()` seamlessly.',
    },
    comparisonTable: {
      title: 'Java RMI vs. CORBA vs. Traditional RPC',
      headers: ['Dimension', 'Java RMI', 'CORBA', 'Traditional RPC'],
      rows: [
        ['Language Support', 'Java-to-Java only', 'Multi-language via OMG IDL', 'Procedural (C/SunRPC)'],
        ['Paradigm', 'Object-oriented (passes objects)', 'Object-oriented (passes IDL refs)', 'Procedural functions only'],
        ['Wire Protocol', 'JRMP / RMI-IIOP', 'GIOP / IIOP', 'XDR / TCP-UDP'],
        ['Discovery', 'RMI Registry', 'CORBA Naming Service', 'Portmapper'],
      ],
    },
    applications: ['Telecom, defense & legacy multi-language enterprise integration', 'Foundation for modern gRPC/Protobuf RPC'],
    examPrep: {
      keyDefinitions: [
        'Stub: Client-side proxy responsible for marshaling parameters and sending remote invocations.',
        'IDL: Language-independent Interface Definition Language used in CORBA.',
      ],
      pointsToRemember: ['Compare RMI vs RPC (Dec 2024 PYQ): RMI passes objects & supports OO inheritance; RPC passes primitive structs/procedures.'],
      shortQuestions: [{ q: 'What is marshaling?', a: 'Converting in-memory objects/parameters into a serialized byte stream suitable for network transmission.' }],
      longQuestions: [
        {
          q: 'Compare RMI and RPC, and explain CORBA ORB architecture.',
          pyqRef: 'Dec 2024 6(a)',
          outline: ['Define RMI & CORBA', 'Draw Client→Stub→Transport→Skeleton→Server diagram', 'Explain IDL & ORB role', 'Include RMI vs CORBA vs RPC table'],
        },
      ],
      diagramToPractice: 'Client → Stub → ORB / JRMP → Skeleton → Remote Object',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.5', label: '3.5 JDBC, JNDI & JMS' },
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Components & Connectors' },
    ],
  },

  '4.1': {
    topicId: '4.1',
    introduction: {
      definition:
        'ATAM (Architecture Tradeoff Analysis Method), developed by the SEI, is a scenario-based architecture evaluation method that reveals how architectural decisions satisfy multiple competing quality attributes and uncovers Risks, Sensitivity Points, and Tradeoff Points.',
      importance:
        'Catches costly architectural flaws before implementation begins and clarifies where quality goals conflict (e.g., security vs. latency).',
      relevance:
        'Standard practice in aerospace, defense, healthcare, and large enterprise architecture review boards.',
    },
    detailedSections: [
      {
        heading: 'The 4 Phases & 9 Steps of ATAM',
        paragraphs: [
          'Phase 1 (Presentation): Present ATAM, Business Drivers, and Architecture. Phase 2 (Investigation & Analysis): Identify Architectural Approaches, build the Quality Attribute Utility Tree (Root → Quality Attribute → Refinement → Concrete Scenario with [Priority, Difficulty]), and analyze approaches.',
          'Phase 3 (Testing): Brainstorm & prioritize stakeholder scenarios, then re-analyze approaches against top scenarios. Phase 4 (Reporting): Present final Risks, Non-Risks, Sensitivity Points, and Tradeoff Points.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: ATAM Quality Attribute Utility Tree & Outputs',
      nodes: [
        { title: 'Business Drivers', subtitle: 'Stakeholder Goals', note: 'Core operational and business priorities for the system.', tone: 'primary' },
        { title: 'Utility Tree', subtitle: 'QA → Scenarios', note: 'Prioritizes Performance, Availability, Security & Modifiability scenarios.', tone: 'secondary' },
        { title: 'Approach Analysis', subtitle: 'Probe Decisions', note: 'Maps scenarios against tactics (e.g., replication, encryption).', tone: 'primary' },
        { title: 'Risks & Tradeoffs', subtitle: '4 Key Outputs', note: 'Produces Risks, Non-Risks, Sensitivity Points & Tradeoff Points.', tone: 'success' },
      ],
      explanation: 'ATAM uses the Utility Tree to elicit concrete quality scenarios and expose Sensitivity and Tradeoff points.',
    },
    examples: {
      beginner: 'Choosing thicker armor on a race car increases safety (Sensitivity) but lowers top speed and increases fuel cost (Tradeoff).',
      technical: 'Adding synchronous 3-node database replication raises Availability to 99.99% (Sensitivity) while increasing write latency from 5 ms to 28 ms (Tradeoff Point).',
    },
    comparisonTable: {
      title: 'ATAM Output Concepts',
      headers: ['Term', 'Meaning', 'Example'],
      rows: [
        ['Sensitivity Point', 'Property critical to achieving a single quality attribute', 'AES key/round choice affects Security'],
        ['Tradeoff Point', 'Property affecting 2+ attributes in opposite directions', 'Replication boosts Availability but slows writes'],
        ['Risk', 'Decision that may fail a prioritized quality scenario', 'Single master DB with no automatic failover'],
        ['Non-Risk', 'Sound architectural decision meeting target scenario', 'Stateless REST nodes behind active load balancer'],
      ],
    },
    applications: ['Pre-implementation architecture reviews', 'Evaluating cloud migration & high-availability blueprints'],
    examPrep: {
      keyDefinitions: [
        'ATAM: SEI evaluation method uncovering architectural risks and quality-attribute tradeoffs using a Utility Tree.',
        'Tradeoff Point: A decision affecting multiple quality attributes positively for one and negatively for another.',
      ],
      pointsToRemember: ['Always list all 4 ATAM outputs: Risks, Non-Risks, Sensitivity Points, Tradeoff Points.', 'Know the 6 parts of a quality scenario (Source, Stimulus, Artifact, Environment, Response, Response Measure — Nov 2023 4(a)).'],
      shortQuestions: [{ q: 'What are the 6 parts of a quality attribute scenario?', a: 'Source of stimulus, Stimulus, Environment, Artifact, Response, and Response Measure.' }],
      longQuestions: [
        {
          q: 'Explain ATAM (Architecture Tradeoff Analysis Method) and its phases with an example.',
          pyqRef: 'Nov 2023 4(a), 4(b) · Jun 2025 5(b)',
          outline: ['Define ATAM & its goal', 'Draw Utility Tree + 4-phase flow', 'Explain 9 steps across 4 phases', 'Define & give example of Sensitivity vs Tradeoff point'],
        },
      ],
      diagramToPractice: 'Quality Attribute Utility Tree (Utility → Attribute → Scenario [H,H])',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.2', label: '4.2 CBAM Economics' },
      { unitCode: 'U4', topicId: '4.3', label: '4.3 ARID Design Reviews' },
    ],
  },

  '4.2': {
    topicId: '4.2',
    introduction: {
      definition:
        'CBAM (Cost Benefit Analysis Method) extends ATAM by adding quantitative economic modeling—scoring stakeholder utility curves against implementation cost to rank architectural strategies by Return on Investment (ROI = Benefit / Cost).',
      importance:
        'Engineering teams never have infinite budgets; CBAM helps executives decide which architectural improvements deliver the highest business value per rupee/dollar spent.',
      relevance:
        'Used when prioritizing technical investments like multi-region active-active failover vs. CDN caching vs. microservices refactoring.',
    },
    detailedSections: [
      {
        heading: 'How CBAM Quantifies Architectural ROI',
        paragraphs: [
          'For each top-priority scenario from ATAM, stakeholders define four response levels: Worst, Current, Desired, and Best, assigning Utility scores (0–100) to form a Utility-Response Curve. Each candidate architectural strategy shifts the expected response, yielding ΔUtility multiplied by scenario importance weight to get Total Benefit.',
          'Dividing Total Benefit by Strategy Cost produces the Desirability (ROI) ratio, giving an objective ranked investment roadmap.',
        ],
      },
    ],
    formula: {
      title: 'CBAM Benefit & Desirability (ROI) Formula',
      expression: `Benefit(Strategy_k) = SUM_i [ Weight(Scenario_i) × ΔUtility_i(Strategy_k) ]
Desirability / ROI(Strategy_k) = Benefit(Strategy_k) / Cost(Strategy_k)`,
      variables: [
        { symbol: 'Weight(i)', meaning: 'Stakeholder priority vote assigned to scenario i (sum = 100).' },
        { symbol: 'ΔUtility_i', meaning: 'Utility gain between Current response and Strategy k response.' },
        { symbol: 'Cost(k)', meaning: 'Estimated engineering, hardware, and operational cost.' },
      ],
    },
    examples: {
      beginner: 'Spending ₹50,000 on an SSD/CDN cuts page load by 2 seconds (high utility gain), whereas spending ₹50,00,000 on custom hardware saves only 0.1s—CBAM picks the CDN.',
      technical: 'Strategy A (Redis cache, Benefit=600, Cost=20) gives ROI = 30 vs Strategy B (Global Active-Active DB, Benefit=900, Cost=150) giving ROI = 6.',
      numerical: {
        problem: 'Compare Strategy A (Benefit 600, Cost 20) vs Strategy B (Benefit 900, Cost 150) using CBAM ROI.',
        steps: [
          'ROI(A) = Benefit(A) / Cost(A) = 600 / 20 = 30.0',
          'ROI(B) = Benefit(B) / Cost(B) = 900 / 150 = 6.0',
        ],
        finalMeaning: 'Strategy A provides 5× higher return per unit cost and is selected first within budget.',
      },
    },
    comparisonTable: {
      title: 'ATAM vs. CBAM',
      headers: ['Dimension', 'ATAM', 'CBAM'],
      rows: [
        ['Primary Focus', 'Technical risks & quality tradeoffs', 'Economic cost, utility & ROI prioritization'],
        ['Inputs', 'Architecture + Quality scenarios', 'ATAM outputs + Cost + Utility curves'],
        ['Outputs', 'Risks, Sensitivity & Tradeoff points', 'Ranked strategies by Benefit/Cost ratio'],
      ],
    },
    applications: ['Cloud budget prioritization', 'Selecting cost-effective latency/availability upgrades'],
    examPrep: {
      keyDefinitions: ['CBAM: Economic architecture evaluation method ranking design strategies using Utility-Response curves and Benefit/Cost ratios.'],
      pointsToRemember: ['State explicitly: CBAM builds directly on top of ATAM by introducing Cost and Utility.'],
      shortQuestions: [{ q: 'What are the 4 response levels in a CBAM utility curve?', a: 'Worst-case, Current, Desired, and Best-case responses.' }],
      longQuestions: [
        {
          q: 'Explain Cost Benefit Analysis Method (CBAM) and compare it with ATAM.',
          pyqRef: 'Dec 2024 4(b)',
          outline: ['Define CBAM & why ATAM alone isn’t enough', 'Explain Utility-Response curves & 4 response levels', 'Write Benefit/Cost ROI formula with numerical example', 'Include ATAM vs CBAM table'],
        },
      ],
      diagramToPractice: 'CBAM Utility-Response Curve (Response vs Utility 0–100)',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 ATAM Evaluation' },
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Business Cycle (ABC)' },
    ],
  },

  '4.3': {
    topicId: '4.3',
    introduction: {
      definition:
        'ARID (Active Reviews for Intermediate Designs) is a lightweight, scenario-based review technique blending Active Design Reviews (ADR) and ATAM to evaluate whether a partial or intermediate architectural design is clear and usable for developers.',
      importance:
        'Instead of waiting until the full architecture is complete, ARID tests intermediate subsystems/APIs while they are still cheap to fix.',
      relevance:
        'Used by platform and SDK teams to verify whether internal libraries and microservice APIs actually make sense to consumer engineers.',
    },
    detailedSections: [
      {
        heading: 'Two Phases of ARID',
        paragraphs: [
          'Phase 1 (Rehearsal): The lead designer meets the facilitator to refine presentation materials, prepare seed developer scenarios, and confirm the review panel (actual engineers who will use the design).',
          'Phase 2 (Review): The designer presents the partial design, reviewers brainstorm/vote on real usage scenarios, and reviewers actively try to write code or sequence diagrams using ONLY the documented design interfaces—exposing missing methods, unclear errors, or awkward abstractions immediately.',
        ],
      },
    ],
    examples: {
      beginner: 'Asking cooks to actually prepare a dish using a half-written kitchen recipe exposes missing ingredient quantities before printing 10,000 cookbooks.',
      technical: 'Before releasing an internal PaymentSDK, 5 backend engineers attempt to code a refund-with-retry workflow in an ARID session and discover idempotency keys are missing from the interface.',
    },
    comparisonTable: {
      title: 'ATAM vs. ARID',
      headers: ['Dimension', 'ATAM', 'ARID'],
      rows: [
        ['Target Maturity', 'Complete architecture design', 'Partial / intermediate design or API'],
        ['Reviewers', 'Broad stakeholders (PM, ops, users, devs)', 'Mainly developers who will consume/extend the design'],
        ['Validation Style', 'Quality attribute Utility Tree probing', 'Active hands-on coding/modeling exercises with scenarios'],
      ],
    },
    applications: ['Internal SDK & platform API reviews', 'Mid-project subsystem design validation'],
    examPrep: {
      keyDefinitions: ['ARID: Hybrid review combining ADR and ATAM to test suitability of intermediate designs through active developer scenarios.'],
      pointsToRemember: ['Highlight the 2 phases: Phase 1 (Rehearsal) and Phase 2 (Active Review with code/sequence walkthroughs).'],
      shortQuestions: [{ q: 'Why is ARID called an "Active" review?', a: 'Reviewers do not passively listen—they actively use the design to solve concrete developer tasks and spot interface gaps.' }],
      longQuestions: [
        {
          q: 'Define ARID with its characteristics and phases.',
          pyqRef: 'Nov 2023 7(b) · Dec 2024 4(a) · Dec 2025 4(b)',
          outline: ['Define ARID (ADR + ATAM hybrid)', 'Explain characteristics & target audience', 'Detail Phase 1 (Rehearsal) & Phase 2 (Review)', 'Compare ARID vs ATAM'],
        },
      ],
      diagramToPractice: 'ARID 2-Phase Rehearsal & Active Scenario Review Flow',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 ATAM Evaluation' },
      { unitCode: 'U4', topicId: '4.4', label: '4.4 Attribute-Driven (ADD)' },
    ],
  },

  '4.4': {
    topicId: '4.4',
    introduction: {
      definition:
        'Attribute-Driven Design (ADD) is an iterative architecture design method created by SEI that decomposes a system recursively driven primarily by prioritized Quality Attribute Scenarios rather than functional features alone.',
      importance:
        'Guarantees that performance, availability, security, and modifiability are baked into the structural skeleton from step one instead of bolted on afterward.',
      relevance:
        'Guides how architects select concrete tactics (e.g., Heartbeat, Circuit Breaker, Caching, RBAC) and patterns during greenfield system design.',
    },
    workingMechanism: {
      title: 'Iterative Steps of Attribute-Driven Design (ADD)',
      steps: [
        { step: '1. Confirm Input Requirements', detail: 'Verify functional requirements, constraints, and prioritized Quality Attribute Scenarios.' },
        { step: '2. Choose Element to Decompose', detail: 'Start with the whole system at iteration 1; pick child subsystems in later iterations.' },
        { step: '3. Identify Architectural Drivers', detail: 'Select the 3–5 highest-priority quality + functional drivers for this element.' },
        { step: '4. Choose Design Concepts & Tactics', detail: 'Select architectural patterns (e.g., Layered, Microservices) and quality tactics (e.g., Active-Passive failover).' },
        { step: '5. Instantiate & Allocate Responsibilities', detail: 'Create child elements, assign responsibilities, and define provided/required interfaces.' },
        { step: '6. Verify & Repeat', detail: 'Check against driver scenarios and iterate on remaining unrefined elements.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Architectural Tactics Inside ADD',
        paragraphs: [
          'ADD translates quality goals into concrete design tactics: Availability uses Ping/Echo, Heartbeat, and Redundancy; Performance uses Resource Pooling, Caching, and Concurrency; Security uses Authenticate Actors, Encrypt Data, and Audit Trails; Modifiability uses Semantic Coherence and Encapsulation.',
        ],
      },
    ],
    examples: {
      beginner: 'Designing a bank vault starts with Security & Fireproof drivers first (reinforced steel, dual keys) before deciding where to place shelves.',
      technical: 'For a telemedicine app, ADD picks Availability (stateless API + multi-AZ DB) and Security (TLS + HIPAA RBAC) in Iteration 1, then decomposes Video Consultation and Prescription modules in Iteration 2.',
    },
    applications: ['Greenfield cloud & enterprise architecture design', 'Embedded real-time system decomposition'],
    examPrep: {
      keyDefinitions: ['ADD: Recursive quality-attribute-driven method decomposing a system into modules, components, and interfaces.'],
      pointsToRemember: ['Always list the 6 iterative ADD steps and link them to architectural Tactics.'],
      shortQuestions: [{ q: 'What are "Architectural Drivers" in ADD?', a: 'The subset of functional requirements, constraints, and quality attribute scenarios that exert the strongest influence on structure.' }],
      longQuestions: [
        {
          q: 'Describe the steps of Attribute-Driven Design (ADD) method with a case study.',
          pyqRef: 'Dec 2024 7(b) · Jun 2025 6(a) · Dec 2025 4(b)',
          outline: ['Define ADD & inputs', 'List all 6 iterative steps', 'Draw recursive decomposition cycle diagram', 'Walk through a 2-iteration e-commerce or telemedicine case study'],
        },
      ],
      diagramToPractice: 'ADD Recursive Cycle (Drivers → Tactics/Patterns → Elements → Interfaces)',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.2', label: '1.2 Software Quality Model' },
      { unitCode: 'U4', topicId: '4.1', label: '4.1 ATAM Evaluation' },
    ],
  },

  '4.5': {
    topicId: '4.5',
    introduction: {
      definition:
        'Architecture Reuse leverages proven structural assets across multiple products (Software Product Lines / SPL), while a Domain-Specific Software Architecture (DSSA) defines a standardized reference architecture, domain model, and component library for an entire vertical industry.',
      importance:
        'Dramatically cuts development time, defect rates, and maintenance cost compared to reinventing system architecture for every new product variant.',
      relevance:
        'Powers automotive ECU platforms (AUTOSAR), smartphone OS families, and multi-tenant SaaS white-label platforms.',
    },
    detailedSections: [
      {
        heading: 'DSSA Components & Software Product Line Economics',
        paragraphs: [
          'A DSSA consists of three core artifacts: (1) Domain Model (shared vocabulary, entities, and requirements), (2) Reference Requirements (mandatory + optional features), and (3) Reference Architecture (standard components/connectors tailored to the domain).',
          'Software Product Lines combine a Core Asset Base (shared architecture + reusable modules) with explicit Variation Points so product variants (e.g., Basic, Pro, Enterprise editions) are assembled rapidly.',
        ],
      },
    ],
    examples: {
      beginner: 'Car manufacturers share one common chassis/engine platform across sedan, hatchback, and SUV models instead of designing from scratch each time.',
      technical: 'An EdTech vendor builds a DSSA for LMS platforms (Auth, Video Streaming, Quiz Engine, Gradebook) and deploys customized portals for 50 universities from one core asset base.',
    },
    prosCons: {
      advantages: ['Faster time-to-market for new variants', 'Higher reliability from battle-tested core components', 'Consistent quality across products'],
      disadvantages: ['High upfront domain-engineering investment', 'Coordination bottleneck when core asset changes impact multiple product teams'],
    },
    applications: ['Automotive embedded software (AUTOSAR)', 'Multi-brand e-commerce & banking product lines'],
    examPrep: {
      keyDefinitions: ['DSSA: Standardized reference architecture, domain model, and reusable component set built for a specific application domain.'],
      pointsToRemember: ['Name the 3 DSSA pillars: Domain Model, Reference Requirements, Reference Architecture.'],
      shortQuestions: [{ q: 'What is a Software Product Line (SPL)?', a: 'A family of systems sharing a common managed architecture and core assets customized via variation points.' }],
      longQuestions: [
        {
          q: 'Evaluate the advantages and challenges of Domain-Specific Software Architectures (DSSA) and Reuse.',
          pyqRef: 'Jun 2025 6(b)',
          outline: ['Define Architecture Reuse & SPL', 'Explain 3 components of DSSA', 'Provide automotive or EdTech example', 'List advantages & organizational challenges'],
        },
      ],
      diagramToPractice: 'Domain Model + Reference Req + Core Assets → Product Variants',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.7', label: '1.7 Patterns & Ref Models' },
      { unitCode: 'U5', topicId: '5.4', label: '5.4 Documenting Variability' },
    ],
  },

  '5.1': {
    topicId: '5.1',
    introduction: {
      definition:
        'Architecture Documentation records design decisions, structural views, interfaces, and rationale so engineers, testers, and future maintainers understand and preserve the architecture accurately.',
      importance:
        'An undocumented architecture quickly erodes into a "big ball of mud" as new developers violate intended boundaries.',
      relevance:
        'Follows Clements et al. ("Documenting Software Architectures: Views and Beyond") and arc42/C4 industry templates.',
    },
    detailedSections: [
      {
        heading: 'Seven Rules of Sound Documentation (Clements et al.)',
        paragraphs: [
          '1. Write from the Reader’s Point of View (tailor detail for maintainers, testers, PMs). 2. Avoid Unnecessary Repetition (single source of truth). 3. Avoid Ambiguity (mandatory legend/key explaining every box and arrow). 4. Follow a Standard Organization (consistent view template). 5. Record Rationale (why alternatives were rejected). 6. Keep Documentation Current (update alongside code/PRs). 7. Review Documentation for Fitness of Purpose.',
        ],
      },
    ],
    examples: {
      beginner: 'A map without a legend leaves travelers guessing whether a blue line is a river, highway, or boundary—Rule 3 makes legends mandatory.',
      technical: 'Teams store Architecture Decision Records (ADRs) directly inside `/docs/adr/` in Git alongside code so Rationale stays current (Rules 5 & 6).',
    },
    applications: ['Architecture Decision Records (ADRs) in Git repositories', 'Onboarding documentation for new engineers'],
    examPrep: {
      keyDefinitions: ['Sound Documentation: Clear, unambiguous, reader-centric architectural records capturing structure, interfaces, and rationale.'],
      pointsToRemember: ['Memorize all 7 Rules cleanly—this is one of the highest-frequency Unit 5 questions!'],
      shortQuestions: [{ q: 'Why is recording Rationale (Rule 5) critical?', a: 'It stops future engineers from unknowingly re-introducing a previously rejected flawed design.' }],
      longQuestions: [
        {
          q: 'What are the basic principles of sound software architecture documentation?',
          pyqRef: 'Nov 2023 8(a) · Dec 2024 5(a) · Dec 2025 5(b)',
          outline: ['Define purpose of architecture documentation', 'List and explain all 7 rules of Clements et al.', 'Give concrete ADR / legend example'],
        },
      ],
      diagramToPractice: 'Architecture Documentation Package Structure',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Views & Refinement' },
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Interfaces & 7-Part' },
    ],
  },

  '5.2': {
    topicId: '5.2',
    introduction: {
      definition:
        'An Architectural View represents a system from a single coherent concern using one of three Viewtypes (Module, Component-and-Connector, Allocation), while Refinement organizes views hierarchically from coarse overviews down to detailed child packets.',
      importance:
        'Prevents cluttered "all-in-one" diagrams while ensuring every stakeholder finds exact answers quickly.',
      relevance:
        'Directly mirrors the modern C4 Model (Context → Container → Component → Code) and Clements’ Views and Beyond.',
    },
    detailedSections: [
      {
        heading: 'Three Core Viewtypes & Top-Down Refinement',
        paragraphs: [
          'Module Viewtype documents static code units (Decomposition, Uses, Generalization, Layered). Component-and-Connector (C&C) Viewtype documents runtime execution and data flow (Pipes, Client-Server, Pub-Sub). Allocation Viewtype maps software onto hardware, filesystem, and team assignments (Deployment, Implementation, Work Assignment).',
          'Refinement zooms into complex elements cleanly: View Packet 1 shows top-level subsystems; child View Packets decompose individual subsystems while keeping boundary ports identical.',
        ],
      },
    ],
    comparisonTable: {
      title: 'The 3 Viewtypes (Views & Beyond)',
      headers: ['Viewtype', 'Elements', 'Relations', 'Example Views'],
      rows: [
        ['Module', 'Code modules / packages / classes', 'Is-part-of, uses, inherits', 'Layered, Decomposition, Class'],
        ['Component & Connector', 'Runtime services, DBs, filters', 'Calls, pipes, pub-sub events', 'Microservices, Pipes & Filters'],
        ['Allocation', 'SW elements + external env', 'Deployed-on, stored-in, owned-by', 'Deployment, Git Repo, Team Map'],
      ],
    },
    examples: {
      beginner: 'Google Maps shows country view first (Level 0), then state/city (Refinement 1), then individual street lanes (Refinement 2).',
      technical: 'Level 1 C&C diagram shows API Gateway ↔ OrderService ↔ DB; refining OrderService zooms into PaymentAdapter, Validator, and OutboxPublisher.',
    },
    applications: ['C4 Model multi-level architecture docs', 'DevOps deployment & team ownership blueprints'],
    examPrep: {
      keyDefinitions: ['Refinement: Gradual hierarchical detailing of coarse architectural elements into finer child view packets.'],
      pointsToRemember: ['Always list all 3 Viewtypes: Module, Component-and-Connector, and Allocation.'],
      shortQuestions: [{ q: 'Which viewtype shows Kubernetes nodes and cloud servers?', a: 'The Allocation Viewtype (specifically the Deployment style).' }],
      longQuestions: [
        {
          q: 'Define Refinement and explain architectural views & viewtypes.',
          pyqRef: 'Dec 2024 5(a)',
          outline: ['Define View vs Viewtype', 'Explain Module, C&C, and Allocation viewtypes with table', 'Explain top-down Refinement with zoom diagram'],
        },
      ],
      diagramToPractice: 'Top-Level System View → Refined Child View Packet Diagram',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.3', label: '5.3 Context Diagrams' },
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Interfaces & 7-Part' },
    ],
  },

  '5.3': {
    topicId: '5.3',
    introduction: {
      definition:
        'A System Context Diagram represents the entire software system as a single central black-box surrounded by all external entities (human users, hardware sensors, third-party APIs, legacy systems) that exchange data or events with it.',
      importance:
        'Establishes the exact system scope boundary before refining internal components, preventing scope creep and missed external integrations.',
      relevance:
        'Serves as Level 1 ("System Context") in C4 diagrams and Part 3 of Clements’ 7-part view packet template.',
    },
    detailedSections: [
      {
        heading: 'How Context Diagrams Aid Refinement',
        paragraphs: [
          'By freezing external actors and external interfaces on a single clean diagram, every downstream refined view must account for those exact inbound/outbound flows. If an external PaymentGateway sends webhooks in the Context Diagram, child views must explicitly show which internal component receives that webhook.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: System Context Boundary (University Exam Portal)',
      nodes: [
        { title: 'Students & Faculty', subtitle: 'External Actors', note: 'Submit exams, download admit cards, and grade sheets.', tone: 'primary' },
        { title: 'Exam Portal System', subtitle: 'Black-Box Scope', note: 'Central system being architected (internal modules hidden).', tone: 'success' },
        { title: 'Payment Gateway', subtitle: 'External SaaS', note: 'Handles exam-fee checkout and payment callbacks.', tone: 'secondary' },
        { title: 'SMS / Email SMTP', subtitle: 'External Notify', note: 'Delivers OTPs and result alerts.', tone: 'primary' },
      ],
      explanation: 'A Context Diagram frames external actors and systems interacting across the boundary of the central system.',
    },
    examples: {
      beginner: 'Drawing a house’s property fence first—showing roads, power lines, and water pipes entering the lot—before designing room furniture.',
      technical: 'Context diagram for an e-commerce platform maps Shoppers, Admins, Stripe Payment API, Logistics Carrier API, and SendGrid Email around the central E-Commerce System.',
    },
    applications: ['Project kickoff scope alignment', 'C4 Level-1 architecture presentations'],
    examPrep: {
      keyDefinitions: ['Context Diagram: Highest-level boundary diagram depicting a system as a single entity interacting with external actors and systems.'],
      pointsToRemember: ['Never draw internal microservices inside a pure Context Diagram—keep the system a single black box.'],
      shortQuestions: [{ q: 'Who reads a Context Diagram?', a: 'All stakeholders—executives, clients, product managers, and engineers—to agree on system boundaries.' }],
      longQuestions: [
        {
          q: 'Demonstrate how context diagrams help in refining architecture documentation.',
          pyqRef: 'Jun 2025 7(a)',
          outline: ['Define Context Diagram & scope contract', 'Draw labeled Context Diagram with external actors & systems', 'Explain how external flows anchor child refinement diagrams'],
        },
      ],
      diagramToPractice: 'Central System Box + External Actors & 3rd-Party APIs',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.2', label: '5.2 Views & Refinement' },
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Interfaces & 7-Part' },
    ],
  },

  '5.4': {
    topicId: '5.4',
    introduction: {
      definition:
        'Documenting Variability records where an architecture can intentionally vary across products, environments, or customers—specifying Variation Points, available Variants, and Binding Time.',
      importance:
        'Prevents ad-hoc copy-paste forks by making optional features, plugin hooks, and multi-tenant configurations explicit in the documentation.',
      relevance:
        'Essential for SaaS feature flags, white-label platforms, and Software Product Lines (SPL).',
    },
    detailedSections: [
      {
        heading: 'Variation Points & Binding Times',
        paragraphs: [
          'Every Variability Guide entry specifies: (1) Variation Point (what can change, e.g., Authentication Provider), (2) Variants (allowed options: OAuth2, SAML SSO, Local LDAP), and (3) Binding Time (when the variant is locked: Compile-Time `#ifdef`, Build-Time Maven profile, Startup `.env` config, or Runtime Feature Flag).',
        ],
      },
    ],
    examples: {
      beginner: 'A laptop order form lets you choose RAM (8GB/16GB/32GB) at purchase time; documentation lists valid options and when they can be swapped.',
      technical: 'An e-commerce checkout documents `PaymentAdapter` as a runtime variation point supporting Razorpay (India) and Stripe (US) selected via tenant config.',
    },
    comparisonTable: {
      title: 'Variability Binding Times',
      headers: ['Binding Time', 'Mechanism', 'Flexibility'],
      rows: [
        ['Design / Compile Time', 'Subclasses, build flags, preprocessor', 'Lowest (requires rebuild)'],
        ['Link / Build Time', 'Plugin JARs, dependency injection profiles', 'Moderate (redeploy artifact)'],
        ['Startup / Runtime', 'Environment vars, feature flags, Strategy pattern', 'Highest (instant live switch)'],
      ],
    },
    applications: ['Multi-region payment & compliance toggles', 'Feature-flagged SaaS rollouts'],
    examPrep: {
      keyDefinitions: ['Variation Point: Explicit architectural place where alternative choices can be substituted to produce different system variants.'],
      pointsToRemember: ['Always specify all 3: Variation Point, Variants, and Binding Time.'],
      shortQuestions: [{ q: 'What is Binding Time?', a: 'The lifecycle phase (compile, build, startup, or runtime) at which a specific variant is selected.' }],
      longQuestions: [
        {
          q: 'Analyze the role of variability in architecture documentation with an example.',
          pyqRef: 'Jun 2025 7(b)',
          outline: ['Define Variability & Variation Points', 'Explain Binding Times table', 'Provide SaaS Payment/Auth example', 'Link to 7-Part Template Part 4'],
        },
      ],
      diagramToPractice: 'Core Interface → Variation Point → Variant A / Variant B',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.5', label: '4.5 Reuse & DSSA' },
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Interfaces & 7-Part' },
    ],
  },

  '5.5': {
    topicId: '5.5',
    introduction: {
      definition:
        'Interface Documentation specifies exact syntactic, semantic, error, and quality contracts between elements; the 7-Part View Packet Template (Clements et al.) standardizes every architectural view into seven repeatable sections.',
      importance:
        'Allows independent teams to build and integrate modules simultaneously without ambiguity or runtime surprises.',
      relevance:
        'Mirrors modern OpenAPI/Swagger, gRPC `.proto` contracts, and standardized architecture doc packages.',
    },
    detailedSections: [
      {
        heading: 'The 7-Part View Packet Template (Must-Know Exam Structure)',
        paragraphs: [
          '1. Primary Presentation (diagram + mandatory key/legend). 2. Element Catalog (properties, interfaces, and behavior of every element/relation). 3. Context Diagram (how this view relates to its environment). 4. Variability Guide (variation points & binding times). 5. Architecture Background (rationale, constraints, rejected alternatives). 6. Glossary of Terms. 7. Other Information (author, version, change history).',
          'For Interfaces specifically, document: Interface Identity, Resources Provided (method signatures & data types), Locally Defined Types, Error/Exception Handling, Variability, Quality Attribute Guarantees (latency/throughput), and Rationale.',
        ],
      },
    ],
    examples: {
      beginner: 'An electrical wall socket standardizes voltage (230V), pin geometry, and safety grounding so any appliance plug works safely.',
      technical: 'An OpenAPI spec for `POST /orders` documents JSON schema, HTTP 400/409 error codes, idempotency header, and p99 < 120ms SLA.',
    },
    applications: ['API-first microservice contracts (OpenAPI / Protobuf)', 'Enterprise architecture documentation packages'],
    examPrep: {
      keyDefinitions: ['View Packet: Smallest standalone unit of architecture documentation following the 7-part template.'],
      pointsToRemember: ['Memorize all 7 parts in exact order for guaranteed 7-mark Unit 5 questions!'],
      shortQuestions: [{ q: 'How do you document element behavior alongside interfaces?', a: 'Using interaction traces (UML Sequence diagrams) and state-transition models (Statecharts).' }],
      longQuestions: [
        {
          q: 'Describe the seven-part template for a software architecture documentation package and interface documentation.',
          pyqRef: 'Nov 2023 5(b) · Dec 2024 5(b) · Jun 2025 8(a) · Dec 2025 5(a)',
          outline: ['Define View Packet & Documentation Package', 'List and explain all 7 parts in order', 'Detail interface spec sections (syntax, semantics, errors, SLAs)', 'Give OpenAPI/microservice example'],
        },
      ],
      diagramToPractice: '7-Part View Packet Structural Block Layout',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Sound Documentation' },
      { unitCode: 'U5', topicId: '5.3', label: '5.3 Context Diagrams' },
    ],
  },
};
