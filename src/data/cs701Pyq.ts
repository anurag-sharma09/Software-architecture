import type { PyqBank } from './syllabusData';

export const CS701_PYQ: PyqBank = {
  "subjectId": "cs701",
  "title": "CS701 Software Architecture — Solved PYQ Papers",
  "subtitle": "Complete point-by-point solutions for RGPV Nov 2023, Dec 2024, Jun 2025, and Dec 2025 question papers.",
  "examTip": "Follow the 4-step 7-mark format: Standard Definition → Neat Diagram → Numbered Points → Real-World Example.",
  "categories": [
    "Nov 2023",
    "Dec 2024",
    "Jun 2025",
    "Dec 2025"
  ],
  "items": [
    {
      "id": "cs701-nov-2023-1",
      "category": "Nov 2023",
      "label": "NOV 2023 · 1(a)",
      "question": "What is Software Architecture? How does it represent a system's earliest set of design decisions?",
      "points": [
        {
          "lead": "Definition",
          "text": "Software architecture is the structure(s) of a system comprising software elements, their externally visible properties, and the relationships among them (Bass, Clements, Kazman)."
        },
        {
          "lead": "Earliest Design Decisions",
          "text": "Architecture is the first design artifact that freezes high-impact choices: (1) Hardest to change later without costly rework (e.g., choosing monolith vs. microservices), (2) Constrains all downstream module design, coding, and testing, and (3) Dictates quality attributes like performance, security, and availability."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-2",
      "category": "Nov 2023",
      "label": "NOV 2023 · 1(b)",
      "question": "What is Software Quality Model? Explain McCall's Model in detail.",
      "points": [
        {
          "lead": "Software Quality Model",
          "text": "A structured hierarchy of quality factors, criteria, and metrics used to evaluate how well software meets user and engineering needs."
        },
        {
          "lead": "McCall's Quality Model (1977) — 3 Perspectives (11 Factors)",
          "text": "(1) Product Operation: Correctness, Reliability, Efficiency, Integrity, Usability. (2) Product Revision: Maintainability, Flexibility, Testability. (3) Product Transition: Portability, Reusability, Interoperability."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-3",
      "category": "Nov 2023",
      "label": "NOV 2023 · 2(a)",
      "question": "What are the Architectural Constraints of RESTful API? Explain.",
      "points": [
        {
          "lead": "1. Client–Server",
          "text": "Separates UI concerns from data storage for independent evolution."
        },
        {
          "lead": "2. Stateless",
          "text": "Every request carries complete auth & state; server stores no client session."
        },
        {
          "lead": "3. Cacheable",
          "text": "Responses declare cacheability to reduce latency and server load."
        },
        {
          "lead": "4. Uniform Interface",
          "text": "Standard URIs + HTTP verbs (GET, POST, PUT, DELETE) + HATEOAS."
        },
        {
          "lead": "5. Layered System",
          "text": "Intermediaries (proxies, gateways, CDNs) sit transparently between client and server."
        },
        {
          "lead": "6. Code-on-Demand (Optional)",
          "text": "Server can send executable scripts (e.g., JS) to extend client behavior."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-4",
      "category": "Nov 2023",
      "label": "NOV 2023 · 2(b)",
      "question": "How can we decide the quality of software architecture? Explain.",
      "points": [
        {
          "lead": "1. Quality Attribute Scenarios",
          "text": "Specify measurable targets for availability, modifiability, security, and latency."
        },
        {
          "lead": "2. Scenario-Based Evaluation",
          "text": "Run formal reviews like ATAM (tradeoffs & risks), CBAM (ROI/cost-benefit), or ARID (early API usability)."
        },
        {
          "lead": "3. Structural Metrics & Prototyping",
          "text": "Check coupling, cohesion, cyclomatic complexity, and build executable prototypes for high-risk bottlenecks."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-5",
      "category": "Nov 2023",
      "label": "NOV 2023 · 3(a)",
      "question": "What is Architecture Description Language (ADL)? Outline its features.",
      "points": [
        {
          "lead": "ADL",
          "text": "A formal notation for specifying software architectures (components, connectors, and configurations) unambiguously (e.g., Acme, Wright, Rapide, C2)."
        },
        {
          "lead": "Key Features",
          "text": "Formal syntax & semantics, separation of computation (components) from interaction (connectors), support for hierarchical refinement, and automated deadlock/consistency checking."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-6",
      "category": "Nov 2023",
      "label": "NOV 2023 · 3(b)",
      "question": "What is Model View Architecture (MVC)? Explain its characteristics in detail.",
      "points": [
        {
          "lead": "MVC Pattern",
          "text": "Separates an interactive application into Model (domain data & rules), View (UI presentation), and Controller (handles user input and updates Model/View)."
        },
        {
          "lead": "Characteristics",
          "text": "Loose coupling between UI and business logic, multiple views per model, high testability, and parallel UI/backend development (used in Struts, Spring MVC, Angular)."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-7",
      "category": "Nov 2023",
      "label": "NOV 2023 · 4(a)",
      "question": "What are the six characteristics of a scenario for quality attributes specification?",
      "points": [
        {
          "lead": "Source of Stimulus",
          "text": "Who/what triggers the event (e.g., end user, external system, hardware fault)."
        },
        {
          "lead": "Stimulus",
          "text": "The condition arriving at the system (e.g., 10,000 concurrent requests or server crash)."
        },
        {
          "lead": "Environment",
          "text": "System state when stimulus occurs (e.g., normal operation, peak load, degraded mode)."
        },
        {
          "lead": "Artifact",
          "text": "Which part of the system is affected (e.g., whole system, database, API gateway)."
        },
        {
          "lead": "Response",
          "text": "Activity undertaken after stimulus arrives (e.g., fail over to replica)."
        },
        {
          "lead": "Response Measure",
          "text": "Measurable criterion for success (e.g., recovery in < 2 seconds, 99.99% uptime)."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-8",
      "category": "Nov 2023",
      "label": "NOV 2023 · 4(b)",
      "question": "Explain ATAM (Architecture Tradeoff Analysis Method) and its phases.",
      "points": [
        {
          "lead": "ATAM",
          "text": "Evaluates how well an architecture satisfies competing quality goals and uncovers Sensitivity Points, Tradeoff Points, and Risks."
        },
        {
          "lead": "4 Phases",
          "text": "(1) Presentation (present business drivers & architecture), (2) Investigation & Analysis (build Utility Tree & analyze architectural approaches), (3) Testing (brainstorm & prioritize scenarios), (4) Reporting (present findings, risks, and non-risks to stakeholders)."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-9",
      "category": "Nov 2023",
      "label": "NOV 2023 · 5(a)",
      "question": "Explain design rules of user interface architecture.",
      "points": [
        {
          "lead": "Separation of Concerns",
          "text": "Isolate UI rendering from business logic and data persistence (MVC/MVVM)."
        },
        {
          "lead": "Consistency & Standards",
          "text": "Reuse a unified design system, layout, and navigation across all screens."
        },
        {
          "lead": "Immediate Feedback & Error Prevention",
          "text": "Show clear loading, validation, and undo states."
        },
        {
          "lead": "Accessibility & Responsiveness",
          "text": "Support keyboard navigation, readable contrast, and adaptive layouts."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-10",
      "category": "Nov 2023",
      "label": "NOV 2023 · 5(b)",
      "question": "What is the Documentation Package? Explain in detail.",
      "intro": "A Documentation Package (View Packet) is the standardized bundle of diagrams, catalogs, and rationale documenting an architectural view using the Seven-Part Template: (1) Primary Presentation, (2) Element Catalog, (3) Context Diagram, (4) Variability Guide, (5) Architecture Background, (6) Glossary, and (7) Other Information."
    },
    {
      "id": "cs701-nov-2023-11",
      "category": "Nov 2023",
      "label": "NOV 2023 · 6(a)",
      "question": "What is Rapid Application Development (RAD) Methodology? Advantages & Disadvantages.",
      "points": [
        {
          "lead": "RAD",
          "text": "An adaptive, iterative methodology emphasizing rapid prototyping, reusable components, and continuous user feedback over long upfront planning (60–90 day timeboxes)."
        },
        {
          "lead": "Advantages",
          "text": "Faster delivery, early user feedback, reduced time-to-market, high component reuse."
        },
        {
          "lead": "Disadvantages",
          "text": "Unsuitable for large high-risk systems, requires highly skilled developers, and weak architectural documentation if rushed."
        }
      ]
    },
    {
      "id": "cs701-nov-2023-12",
      "category": "Nov 2023",
      "label": "NOV 2023 · 6(b)",
      "question": "Explain Pipes and Filters in detail.",
      "intro": "Filters are independent, stateless processing components that read data streams from input ports, transform them, and write to output ports. Pipes are unidirectional buffers/conduits connecting filters. Ideal for compilers and Unix pipelines; poor for interactive UIs."
    },
    {
      "id": "cs701-nov-2023-13",
      "category": "Nov 2023",
      "label": "NOV 2023 · 7(a)",
      "question": "Discuss the role of UML in Software Architecture.",
      "intro": "UML provides a standardized visual vocabulary to model both Static Structure (Class, Component, Package, Deployment diagrams) and Dynamic Behavior (Use Case, Sequence, Activity, Statechart diagrams), aligning Kruchten's 4+1 views across teams."
    },
    {
      "id": "cs701-nov-2023-14",
      "category": "Nov 2023",
      "label": "NOV 2023 · 7(b)",
      "question": "Write a note on Active Reviews for Intermediate Design (ARID).",
      "intro": "ARID is a lightweight, scenario-based review conducted on a partial/intermediate architecture before full completion. In Phase 1 (Rehearsal), reviewers prepare scenarios; in Phase 2 (Review), developers attempt to write pseudocode using the proposed interfaces to uncover usability flaws early."
    },
    {
      "id": "cs701-nov-2023-15",
      "category": "Nov 2023",
      "label": "NOV 2023 · 8(a)",
      "question": "What are the basic principles of Sound Documentation?",
      "intro": "The 7 rules: (1) Write for the reader, (2) Avoid unnecessary repetition, (3) Avoid ambiguity (always include a diagram key), (4) Use a standard organization, (5) Record rationale, (6) Keep documentation current, and (7) Review for fitness of purpose."
    },
    {
      "id": "cs701-nov-2023-16",
      "category": "Nov 2023",
      "label": "NOV 2023 · 8(b)",
      "question": "Write a short note on Architectural Patterns.",
      "intro": "An architectural pattern is a proven, reusable solution to a recurring structural problem in a given context (e.g., Layered, MVC, Pipes & Filters, Microkernel, Broker). Each pattern defines element types, responsibilities, and allowed communication rules."
    },
    {
      "id": "cs701-dec-2024-1",
      "category": "Dec 2024",
      "label": "DEC 2024 · 1(a)",
      "question": "Describe various models of software development with their issues.",
      "points": [
        {
          "lead": "Waterfall",
          "text": "Linear phases; Issue: rigid to requirement changes, late testing."
        },
        {
          "lead": "Prototyping",
          "text": "Quick mockups; Issue: throwaway code often shipped to production causing poor architecture."
        },
        {
          "lead": "Spiral (Boehm)",
          "text": "Risk-driven 4-quadrant loops; Issue: costly and relies heavily on risk expertise."
        },
        {
          "lead": "Agile / Iterative",
          "text": "Short sprints; Issue: architectural erosion if refactoring is skipped."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-2",
      "category": "Dec 2024",
      "label": "DEC 2024 · 1(b)",
      "question": "Explain Architectural Business Cycle (ABC) in detail.",
      "intro": "ABC shows how Stakeholders, Developing Organization, Architect's Background, and Technical Environment influence the Architect to create an Architecture → System, which in turn feeds back to reshape the organization's capabilities and future systems."
    },
    {
      "id": "cs701-dec-2024-3",
      "category": "Dec 2024",
      "label": "DEC 2024 · 2(a)",
      "question": "Compare Structural Model, Framework Model and Dynamic Model.",
      "points": [
        {
          "lead": "Structural Model",
          "text": "Static components, connectors, and topology (UML Component/Class, ADLs)."
        },
        {
          "lead": "Framework Model",
          "text": "Reusable domain-specific skeletons emphasizing structure (J2EE, Spring)."
        },
        {
          "lead": "Dynamic Model",
          "text": "Runtime behavior, state transitions, and message ordering (Sequence, Statecharts)."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-4",
      "category": "Dec 2024",
      "label": "DEC 2024 · 2(b)",
      "question": "What is the importance of Call-and-Return architecture?",
      "intro": "Call-and-Return decomposes programs into manageable subroutines/objects with predictable top-down control flow, simplifying debugging, modular testing, and hierarchical abstraction (Main-Subroutine, OO, Layered)."
    },
    {
      "id": "cs701-dec-2024-5",
      "category": "Dec 2024",
      "label": "DEC 2024 · 3(a)",
      "question": "How is Node.js different from AngularJS?",
      "points": [
        {
          "lead": "Node.js",
          "text": "Server-side JavaScript runtime (V8 + Event Loop) for non-blocking backend APIs, file/DB I/O, and microservices."
        },
        {
          "lead": "AngularJS",
          "text": "Client-side browser MVW framework for building interactive Single Page Applications (SPAs) with two-way data binding and directives."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-6",
      "category": "Dec 2024",
      "label": "DEC 2024 · 3(b)",
      "question": "Define JSP. Describe the life cycle of Servlets.",
      "intro": "JSP (JavaServer Pages): Server-side view technology embedding Java in HTML, compiled into a Servlet. Servlet Lifecycle: (1) Loading & Instantiation, (2) init() (called once), (3) service() (handles each request via doGet/doPost), (4) destroy() (cleanup before unloading)."
    },
    {
      "id": "cs701-dec-2024-7",
      "category": "Dec 2024",
      "label": "DEC 2024 · 4(a)",
      "question": "Define ARID with its characteristics.",
      "intro": "ARID (Active Reviews for Intermediate Design): Evaluates a partial design early using active developer participation. Characteristics: low cost, conducted mid-design, combines Active Design Review (ADR) with ATAM scenarios, and focuses on interface usability."
    },
    {
      "id": "cs701-dec-2024-8",
      "category": "Dec 2024",
      "label": "DEC 2024 · 4(b)",
      "question": "Explain software architecture analysis methods in detail.",
      "points": [
        {
          "lead": "SAAM",
          "text": "Software Architecture Analysis Method — focuses on modifiability via scenarios."
        },
        {
          "lead": "ATAM",
          "text": "Evaluates quality tradeoffs, sensitivity points, and risks via Utility Trees."
        },
        {
          "lead": "CBAM",
          "text": "Adds economic cost/benefit & ROI analysis on top of ATAM."
        },
        {
          "lead": "ARID",
          "text": "Early review of partial/intermediate designs."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-9",
      "category": "Dec 2024",
      "label": "DEC 2024 · 5(a)",
      "question": "Define Refinement. Explain the principles of sound documentations.",
      "intro": "Refinement: Showing progressively finer internal detail of architectural elements across zoom levels while preserving external interfaces. 7 Principles: Write for the reader, avoid repetition, avoid ambiguity, standard organization, record rationale, keep current, review for fitness."
    },
    {
      "id": "cs701-dec-2024-10",
      "category": "Dec 2024",
      "label": "DEC 2024 · 5(b)",
      "question": "Describe seven-part template for documentation package.",
      "intro": "(1) Primary Presentation, (2) Element Catalog, (3) Context Diagram, (4) Variability Guide, (5) Architecture Background, (6) Glossary of Terms, (7) Other Information."
    },
    {
      "id": "cs701-dec-2024-11",
      "category": "Dec 2024",
      "label": "DEC 2024 · 6(a)",
      "question": "Compare RMI and RPC.",
      "points": [
        {
          "lead": "RPC (Remote Procedure Call)",
          "text": "Procedural (C-style functions), passes data structures by value, language-neutral (XDR)."
        },
        {
          "lead": "RMI (Remote Method Invocation)",
          "text": "Object-oriented (Java-only), invokes methods on remote objects, can pass objects and classes dynamically using Stub & Skeleton."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-12",
      "category": "Dec 2024",
      "label": "DEC 2024 · 6(b)",
      "question": "Describe seven categories of architectural design decisions.",
      "points": [
        {
          "lead": "Point",
          "text": "Allocation of responsibilities to modules."
        },
        {
          "lead": "Point",
          "text": "Coordination model (sync vs async, state)."
        },
        {
          "lead": "Point",
          "text": "Data model (storage, persistence, caching)."
        },
        {
          "lead": "Point",
          "text": "Management of resources (threads, memory, pools)."
        },
        {
          "lead": "Point",
          "text": "Mapping among architectural elements (processes to hardware)."
        },
        {
          "lead": "Point",
          "text": "Binding time decisions (compile-time vs runtime)."
        },
        {
          "lead": "Point",
          "text": "Choice of technology (frameworks, middleware, languages)."
        }
      ]
    },
    {
      "id": "cs701-dec-2024-13",
      "category": "Dec 2024",
      "label": "DEC 2024 · 7(a)",
      "question": "Describe how the layered pattern uses abstract common services, encapsulation, and an intermediary.",
      "intro": "The Layered pattern groups abstract common services (like logging, security, DB access) into lower layers, encapsulates internal implementation behind clean layer interfaces, and acts as an intermediary so upper layers never depend directly on hardware or storage details."
    },
    {
      "id": "cs701-dec-2024-14",
      "category": "Dec 2024",
      "label": "DEC 2024 · 7(b)",
      "question": "Describe the steps of Attribute-Driven Design (ADD) method.",
      "intro": "Recursive steps: (1) Confirm sufficient requirements, (2) Choose system element to decompose, (3) Identify candidate architectural drivers, (4) Choose design concepts (tactics/patterns) satisfying drivers, (5) Instantiate elements & allocate responsibilities, (6) Define interfaces, (7) Verify & repeat."
    },
    {
      "id": "cs701-jun-2025-1",
      "category": "Jun 2025",
      "label": "JUN 2025 · 1(a)",
      "question": "Describe the Architecture Business Cycle (ABC) with a suitable diagram.",
      "intro": "ABC models the bidirectional feedback loop: Stakeholders, Developing Organization, Architect's Experience, and Technical Environment drive the Architecture → System, which then reshapes organizational skills, business goals, and future architectures (draw the Unit 1 ABC loop)."
    },
    {
      "id": "cs701-jun-2025-2",
      "category": "Jun 2025",
      "label": "JUN 2025 · 1(b)",
      "question": "Compare different software development models and discuss their challenges.",
      "intro": "Compare Waterfall (rigid, late defect detection), Prototyping (scope creep, poor code quality), Spiral (complex risk analysis), and Agile (architecture drift without continuous refactoring)."
    },
    {
      "id": "cs701-jun-2025-3",
      "category": "Jun 2025",
      "label": "JUN 2025 · 2(a)",
      "question": "Propose an improved version of a reference model by integrating new architectural patterns.",
      "intro": "Take a classic E-Commerce Reference Model (Catalog, Cart, Checkout, Fulfillment) and integrate API Gateway + Microservices + Event-Driven (Kafka) patterns. Mapping the functional reference model onto these modern patterns yields a scalable Reference Architecture with independent deployment and fault isolation."
    },
    {
      "id": "cs701-jun-2025-4",
      "category": "Jun 2025",
      "label": "JUN 2025 · 2(b)",
      "question": "List and define any two software architecture styles with their characteristics.",
      "intro": "1. Layered Style: Hierarchical isolation; layer N calls only N-1; high maintainability. 2. Pipes & Filters: Unidirectional data stream through stateless filters; high reuse and parallelism."
    },
    {
      "id": "cs701-jun-2025-5",
      "category": "Jun 2025",
      "label": "JUN 2025 · 3(a)",
      "question": "Illustrate how Microservices architecture enhances software scalability.",
      "intro": "Unlike a monolith (where the entire app must be replicated), Microservices allow horizontal, per-service scaling (e.g., scaling only SearchService and CheckoutService during a flash sale), independent DB partitioning, and stateless container auto-scaling."
    },
    {
      "id": "cs701-jun-2025-6",
      "category": "Jun 2025",
      "label": "JUN 2025 · 3(b)",
      "question": "Critically evaluate the suitability of Agent-Based architecture for distributed systems.",
      "intro": "Strengths: Decentralized autonomy, fault resilience, and adaptive negotiation in dynamic environments (smart grids, IoT). Limitations: Emergent behavior is hard to predict/test, message-passing overhead, and security/trust verification across autonomous agents."
    },
    {
      "id": "cs701-jun-2025-7",
      "category": "Jun 2025",
      "label": "JUN 2025 · 4(a)",
      "question": "What is an Architecture Description Language (ADL)? Explain with examples.",
      "intro": "A formal specification language defining Components, Connectors, and Configurations. Examples: Acme (architecture interchange), Wright (CSP-based connector protocol checking), Rapide (executable event simulation)."
    },
    {
      "id": "cs701-jun-2025-8",
      "category": "Jun 2025",
      "label": "JUN 2025 · 4(b)",
      "question": "Demonstrate how Hibernate can be used for database interaction in a software system.",
      "intro": "Hibernate acts as an ORM layer: (1) Configure hibernate.cfg.xml, (2) Annotate Java POJOs with @Entity & @Table, (3) Build a SessionFactory, (4) Open a Session, begin a Transaction, call session.save() or run HQL queries, and commit."
    },
    {
      "id": "cs701-jun-2025-9",
      "category": "Jun 2025",
      "label": "JUN 2025 · 5(a)",
      "question": "Develop a simple architecture for an enterprise application using J2EE components.",
      "intro": "4-Tier J2EE Banking/ERP App: Client Tier (Browser) → Web Tier (JSP views + Servlet/Struts controllers) → Business Tier (Stateless Session EJBs + JMS for async alerts) → EIS Tier (Hibernate/JDBC + Oracle/PostgreSQL DB, located via JNDI)."
    },
    {
      "id": "cs701-jun-2025-10",
      "category": "Jun 2025",
      "label": "JUN 2025 · 5(b)",
      "question": "Explain ATAM with an example.",
      "intro": "ATAM evaluates quality tradeoffs across 4 phases using a Utility Tree. Example: In an online banking app, using 256-bit AES + multi-factor auth improves Security but increases Latency — making encryption a Tradeoff Point."
    },
    {
      "id": "cs701-jun-2025-11",
      "category": "Jun 2025",
      "label": "JUN 2025 · 6(a)",
      "question": "Illustrate the Attribute-Driven Design (ADD) method with a case study.",
      "intro": "Case Study (Garage Door Opener / Smart Home): (1) Select root system, (2) Identify drivers (obstacle detection"
    },
    {
      "id": "cs701-jun-2025-12",
      "category": "Jun 2025",
      "label": "JUN 2025 · 6(b)",
      "question": "Evaluate the advantages and challenges of Domain-Specific Software Architectures (DSSA).",
      "intro": "Advantages: Faster product-line delivery, proven quality, lower cost. Challenges: High upfront domain-engineering cost, difficulty anticipating future domain evolution, and organizational resistance to reuse."
    },
    {
      "id": "cs701-jun-2025-13",
      "category": "Jun 2025",
      "label": "JUN 2025 · 7(a)",
      "question": "Demonstrate how context diagrams help in refining architecture documentation.",
      "intro": "A Context Diagram defines the exact system boundary, external actors, and data flows entering/leaving the system. It prevents scope ambiguity before teams refine internal subsystems."
    },
    {
      "id": "cs701-jun-2025-14",
      "category": "Jun 2025",
      "label": "JUN 2025 · 7(b)",
      "question": "Analyze the role of variability in architecture documentation with an example.",
      "intro": "Variability documentation records variation points and variants (e.g., a Payment Gateway interface supporting Razorpay, Stripe, or PayPal variants) so developers know how to configure products without breaking core architecture."
    },
    {
      "id": "cs701-jun-2025-15",
      "category": "Jun 2025",
      "label": "JUN 2025 · 8(a)",
      "question": "Explain the software documentation package using a seven-part template.",
      "intro": "(1) Primary Presentation, (2) Element Catalog, (3) Context Diagram, (4) Variability Guide, (5) Architecture Background, (6) Glossary of Terms, (7) Other Information."
    },
    {
      "id": "cs701-jun-2025-16",
      "category": "Jun 2025",
      "label": "JUN 2025 · 8(b)",
      "question": "Short Notes (All 3 Solved)",
      "points": [
        {
          "lead": "(i) ADD",
          "text": "Recursive top-down design driven by quality attribute scenarios and tactics."
        },
        {
          "lead": "(ii) Struts & Hibernate",
          "text": "Struts handles Web MVC2 routing (ActionServlet); Hibernate handles ORM persistence (SessionFactory)."
        },
        {
          "lead": "(iii) Microservices",
          "text": "Small, independently deployable services with isolated databases communicating over REST/gRPC."
        }
      ]
    },
    {
      "id": "cs701-dec-2025-1",
      "category": "Dec 2025",
      "label": "DEC 2025 · 1(a)",
      "question": "What are software components and connectors? Give examples.",
      "intro": "Components are computational units and data stores (e.g., OrderService, PostgreSQL DB). Connectors mediate interaction and communication between components (e.g., HTTP/REST, JDBC pool, Kafka event bus, Unix pipes)."
    },
    {
      "id": "cs701-dec-2025-2",
      "category": "Dec 2025",
      "label": "DEC 2025 · 1(b)",
      "question": "What is a software quality model? Explain its importance in software development.",
      "intro": "A framework (e.g., ISO 9126, McCall's) defining measurable quality attributes (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability). It is important because it turns vague goals into testable architectural requirements and guides tradeoff decisions."
    },
    {
      "id": "cs701-dec-2025-3",
      "category": "Dec 2025",
      "label": "DEC 2025 · 2(a)",
      "question": "What is Microservices architecture and how is it different from Monolithic architecture?",
      "intro": "Microservices decompose an application into small, independently deployable services with separate databases; a Monolith packages all modules into a single deployable unit sharing one DB. Microservices offer independent scaling and fault isolation at the cost of distributed network complexity."
    },
    {
      "id": "cs701-dec-2025-4",
      "category": "Dec 2025",
      "label": "DEC 2025 · 2(b)",
      "question": "What is REST architecture? How is it used in web services?",
      "intro": "REST (Representational State Transfer) models resources via URIs and manipulates them over stateless HTTP verbs (GET, POST, PUT, DELETE) returning JSON/XML representations—making web services cacheable, scalable, and platform-independent."
    },
    {
      "id": "cs701-dec-2025-5",
      "category": "Dec 2025",
      "label": "DEC 2025 · 3(a)",
      "question": "How do Node.js and AngularJS help in building modern web applications?",
      "intro": "AngularJS powers the frontend SPA with two-way data binding and modular directives, while Node.js powers the backend with non-blocking, event-driven I/O—enabling full-stack JavaScript with JSON end-to-end."
    },
    {
      "id": "cs701-dec-2025-6",
      "category": "Dec 2025",
      "label": "DEC 2025 · 3(b)",
      "question": "Discuss the use of J2EE components like JSP, Servlets and EJBs in enterprise applications.",
      "intro": "JSP renders dynamic HTML views, Servlets act as HTTP request controllers, and EJBs encapsulate transactional business logic (Session Beans), persistence (Entity/JPA), and async messaging (Message-Driven Beans)."
    },
    {
      "id": "cs701-dec-2025-7",
      "category": "Dec 2025",
      "label": "DEC 2025 · 4(a)",
      "question": "Explain the life-cycle view of architecture design.",
      "intro": "Architecture evolves across the SDLC: Requirements & Quality Drivers → Design (ADD) → Early Review (ARID) → Implementation & Evaluation (ATAM) → Economic Evolution (CBAM) → Documentation & Maintenance."
    },
    {
      "id": "cs701-dec-2025-8",
      "category": "Dec 2025",
      "label": "DEC 2025 · 4(b)",
      "question": "Explain ARID and Attribute-Driven Design (ADD) methods.",
      "intro": "ARID validates partial designs early via developer coding exercises; ADD recursively decomposes architectural elements using quality attribute tactics and patterns."
    },
    {
      "id": "cs701-dec-2025-9",
      "category": "Dec 2025",
      "label": "DEC 2025 · 5(a)",
      "question": "How do you document software interfaces and the behaviour of software elements?",
      "intro": "Interfaces: Document identity, provided/required resources, data types, exceptions, and quality guarantees. Behavior: Document interaction order and state changes using Traces (Sequence diagrams) and State-based models (Statecharts)."
    },
    {
      "id": "cs701-dec-2025-10",
      "category": "Dec 2025",
      "label": "DEC 2025 · 5(b)",
      "question": "What are the principles of sound software architecture documentation?",
      "intro": "(1) Write for the reader, (2) Avoid repetition, (3) Avoid ambiguity, (4) Standard organization, (5) Record rationale, (6) Keep current, (7) Review for fitness."
    },
    {
      "id": "cs701-dec-2025-11",
      "category": "Dec 2025",
      "label": "DEC 2025 · 6(a)",
      "question": "What are the challenges faced by businesses while implementing e-commerce solutions?",
      "intro": "Key challenges: Payment security & fraud prevention, high-traffic scalability during sales, inventory synchronization across channels, regulatory compliance (GDPR/PCI-DSS), and customer trust/UX."
    },
    {
      "id": "cs701-dec-2025-12",
      "category": "Dec 2025",
      "label": "DEC 2025 · 6(b)",
      "question": "Compare Microsoft and Java technologies in terms of web application development.",
      "intro": "Java (J2EE/Spring): Cross-platform, open-source ecosystem, strong enterprise portability. Microsoft (.NET/ASP.NET): Tight Visual Studio/Azure integration, C# productivity, strong Windows enterprise tooling (now cross-platform via .NET Core)."
    },
    {
      "id": "cs701-dec-2025-13",
      "category": "Dec 2025",
      "label": "DEC 2025 · 7(a)",
      "question": "What is IP addressing and why is it important in networking?",
      "intro": "An IP address (IPv4 32-bit / IPv6 128-bit) uniquely identifies a host/interface on a network. It enables packet routing across networks, host-to-host delivery, and DNS name resolution."
    },
    {
      "id": "cs701-dec-2025-14",
      "category": "Dec 2025",
      "label": "DEC 2025 · 7(b)",
      "question": "How does Public-Private Partnership (PPP) help in e-governance?",
      "intro": "PPP combines government policy/reach with private-sector capital, technical expertise, and operational efficiency—accelerating citizen portals (e.g., Passport Seva, digital tax filing) with better uptime and scalability."
    }
  ]
};
