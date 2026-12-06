import { useState } from 'react';

interface DiagramNote {
  label: string;
  note: string;
}

function DiagramInspectorStrip({
  selected,
  onClear,
}: {
  selected: DiagramNote | null;
  onClear: () => void;
}) {
  if (!selected) {
    return null;
  }

  return (
    <div className="flex items-start justify-between gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-md py-gutter-sm text-body-sm">
      <div className="flex flex-col gap-0.5">
        <span className="font-label text-label-md text-light-primary">{selected.label}</span>
        <span className="text-light-on-surface-variant">{selected.note}</span>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary shrink-0 cursor-pointer"
        aria-label="Clear diagram note"
      >
        Close
      </button>
    </div>
  );
}

export function SpiralModelDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    q1: {
      label: '1. Determine Objectives',
      note: 'Exam point: Define system goals, performance/cost constraints, and candidate architectural alternatives for this cycle.',
    },
    q2: {
      label: '2. Identify & Resolve Risks',
      note: 'Exam point: Boehm’s defining quadrant—evaluate technical/schedule risks and build throwaway prototypes before committing.',
    },
    q3: {
      label: '3. Develop & Test',
      note: 'Exam point: Choose Waterfall or Incremental build for the verified product slice, followed by integration and testing.',
    },
    q4: {
      label: '4. Plan Next Iteration',
      note: 'Exam point: Review results with stakeholders, partition the system for the next loop, and secure phase commitment.',
    },
  };

  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <figcaption className="font-headline text-headline-sm text-light-on-surface">
          Diagram: Boehm&apos;s Spiral Model (4-Quadrant Exam Flowchart)
        </figcaption>
        <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
          Redraw in Exam
        </span>
      </div>
      <svg
        viewBox="0 0 760 280"
        className="w-full h-auto"
        role="img"
        aria-label="Four-quadrant Spiral Model flowchart"
      >
        <defs>
          <marker
            id="arrow-blue-spiral"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>

        <line x1="380" y1="20" x2="380" y2="260" stroke="#C5C5D3" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="80" y1="140" x2="680" y2="140" stroke="#C5C5D3" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Quadrant 1 */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((prev) => (prev === 'q1' ? null : 'q1'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((prev) => (prev === 'q1' ? null : 'q1'));
            }
          }}
        >
          <rect
            x="90"
            y="34"
            width="250"
            height="84"
            rx="8"
            fill={selectedKey === 'q1' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'q1' ? '2.5' : '1.5'}
          />
          <text x="215" y="64" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            1. Determine Objectives
          </text>
          <text x="215" y="88" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Identify goals, alternatives &amp; constraints
          </text>
        </g>

        {/* Quadrant 2 */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((prev) => (prev === 'q2' ? null : 'q2'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((prev) => (prev === 'q2' ? null : 'q2'));
            }
          }}
        >
          <rect
            x="420"
            y="34"
            width="250"
            height="84"
            rx="8"
            fill={selectedKey === 'q2' ? '#FFDCC3' : '#FFEDE3'}
            stroke="#D97707"
            strokeWidth={selectedKey === 'q2' ? '2.5' : '1.5'}
          />
          <text x="545" y="64" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            2. Identify &amp; Resolve Risks
          </text>
          <text x="545" y="88" textAnchor="middle" fill="#4D2600" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Evaluate alternatives &amp; build prototypes
          </text>
        </g>

        {/* Quadrant 3 */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((prev) => (prev === 'q3' ? null : 'q3'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((prev) => (prev === 'q3' ? null : 'q3'));
            }
          }}
        >
          <rect
            x="420"
            y="162"
            width="250"
            height="84"
            rx="8"
            fill={selectedKey === 'q3' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'q3' ? '2.5' : '1.5'}
          />
          <text x="545" y="192" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            3. Develop &amp; Test
          </text>
          <text x="545" y="216" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Code, integrate &amp; verify next-level product
          </text>
        </g>

        {/* Quadrant 4 */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((prev) => (prev === 'q4' ? null : 'q4'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((prev) => (prev === 'q4' ? null : 'q4'));
            }
          }}
        >
          <rect
            x="90"
            y="162"
            width="250"
            height="84"
            rx="8"
            fill={selectedKey === 'q4' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'q4' ? '2.5' : '1.5'}
          />
          <text x="215" y="192" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            4. Plan Next Iteration
          </text>
          <text x="215" y="216" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Customer review &amp; commitment to next loop
          </text>
        </g>

        {/* Arrows */}
        <path d="M 340 76 L 412 76" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-spiral)" />
        <path d="M 545 118 L 545 154" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-spiral)" />
        <path d="M 420 204 L 348 204" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-spiral)" />
        <path d="M 215 162 L 215 126" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-spiral)" />
      </svg>
      <DiagramInspectorStrip
        selected={selectedKey ? notes[selectedKey] : null}
        onClear={() => setSelectedKey(null)}
      />
    </figure>
  );
}

export function Iso9126Diagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const branches = [
    {
      key: 'functionality',
      x: 10,
      cx: 65,
      title: 'Functionality',
      subs: ['Suitability', 'Accuracy', 'Security'],
      note: 'Sub-characteristics: Suitability, Accuracy, Interoperability, Security, Compliance.',
    },
    {
      key: 'reliability',
      x: 136,
      cx: 191,
      title: 'Reliability',
      subs: ['Maturity', 'Fault Tolerance', 'Recoverability'],
      note: 'Measures how consistently software maintains performance under failure (MTBF, fault recovery).',
    },
    {
      key: 'usability',
      x: 262,
      cx: 317,
      title: 'Usability',
      subs: ['Understandability', 'Learnability', 'Operability'],
      note: 'Effort needed by end users to understand, learn, operate, and appreciate the interface.',
    },
    {
      key: 'efficiency',
      x: 388,
      cx: 443,
      title: 'Efficiency',
      subs: ['Time Behavior', 'Resource Use', 'Throughput'],
      note: 'Relationship between level of performance (latency, throughput) and system resources consumed.',
    },
    {
      key: 'maintainability',
      x: 514,
      cx: 569,
      title: 'Maintainability',
      subs: ['Analyzability', 'Changeability', 'Testability'],
      note: 'Includes Analyzability, Changeability, Stability, and Testability—directly driven by modularity.',
    },
    {
      key: 'portability',
      x: 640,
      cx: 695,
      title: 'Portability',
      subs: ['Adaptability', 'Installability', 'Replaceability'],
      note: 'Ability to transfer software across hardware/OS environments (plus Co-existence & Conformance).',
    },
  ];

  const activeBranch = branches.find((b) => b.key === selectedKey);

  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <figcaption className="font-headline text-headline-sm text-light-on-surface">
          Diagram: ISO 9126 Software Quality Model (6 Characteristics)
        </figcaption>
        <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
          High-Yield Exam Diagram
        </span>
      </div>
      <svg
        viewBox="0 0 760 220"
        className="w-full h-auto"
        role="img"
        aria-label="ISO 9126 6-branch quality model tree"
      >
        <rect x="260" y="14" width="240" height="44" rx="8" fill="#00236F" />
        <text x="380" y="41" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
          ISO 9126 Software Quality
        </text>
        <line x1="380" y1="58" x2="380" y2="86" stroke="#1E3A8A" strokeWidth="2" />
        <line x1="65" y1="86" x2="695" y2="86" stroke="#1E3A8A" strokeWidth="2" />
        {branches.map((b) => {
          const isSelected = selectedKey === b.key;
          return (
            <g
              key={b.key}
              className="cursor-pointer"
              onClick={() => setSelectedKey((prev) => (prev === b.key ? null : b.key))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedKey((prev) => (prev === b.key ? null : b.key));
                }
              }}
            >
              <line x1={b.cx} y1="86" x2={b.cx} y2="112" stroke="#1E3A8A" strokeWidth="1.5" />
              <rect
                x={b.x}
                y="112"
                width="110"
                height="90"
                rx="8"
                fill={isSelected ? '#FFEDE3' : '#F4F4F2'}
                stroke={isSelected ? '#D97707' : '#C5C5D3'}
                strokeWidth={isSelected ? '2' : '1'}
              />
              <text
                x={b.cx}
                y="138"
                textAnchor="middle"
                fill={isSelected ? '#4D2600' : '#00236F'}
                fontFamily="Space Grotesk, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                {b.title}
              </text>
              {b.subs.map((sub, idx) => (
                <text
                  key={sub}
                  x={b.cx}
                  y={158 + idx * 16}
                  textAnchor="middle"
                  fill="#444651"
                  fontFamily="Instrument Sans, sans-serif"
                  fontSize="11"
                >
                  {sub}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
      <DiagramInspectorStrip
        selected={activeBranch ? { label: `ISO 9126 · ${activeBranch.title}`, note: activeBranch.note } : null}
        onClear={() => setSelectedKey(null)}
      />
    </figure>
  );
}

export function EvolutionTimelineDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const eras = [
    {
      key: '1960s',
      cx: 80,
      era: '1960s',
      line1: 'Monolithic /',
      line2: 'Subroutines',
      highlight: false,
      note: 'Early procedural programs relied on unstructured control flow; Edsger Dijkstra introduced structured programming & layering (THE system, 1968).',
    },
    {
      key: '1970s',
      cx: 220,
      era: '1970s–80s',
      line1: 'Modular / OOP',
      line2: '& Client-Server',
      highlight: false,
      note: 'David Parnas introduced information hiding & modular decomposition; OOP and 2-tier Client-Server patterns emerged.',
    },
    {
      key: '1990s',
      cx: 380,
      era: '1990s',
      line1: 'Formal Discipline',
      line2: '(Shaw & Garlan)',
      highlight: true,
      note: 'Golden era of formalization: Mary Shaw & David Garlan coined architectural styles, ADLs, and Kruchten’s 4+1 View Model.',
    },
    {
      key: '2000s',
      cx: 530,
      era: '2000s',
      line1: 'SOA, Web Services',
      line2: '& Enterprise J2EE',
      highlight: false,
      note: 'Enterprise Service-Oriented Architecture (SOAP, XML, ESBs) and J2EE application servers standardized distributed enterprise systems.',
    },
    {
      key: '2010s',
      cx: 675,
      era: '2010s–Now',
      line1: 'Microservices,',
      line2: 'Cloud & Reactive',
      highlight: false,
      note: 'Containerized microservices, REST/gRPC APIs, event streaming (Kafka), and cloud-native serverless architectures.',
    },
  ];

  const activeEra = eras.find((e) => e.key === selectedKey);

  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <figcaption className="font-headline text-headline-sm text-light-on-surface">
        Diagram: Evolution of Software Architecture (1960s → Present)
      </figcaption>
      <svg
        viewBox="0 0 760 140"
        className="w-full h-auto"
        role="img"
        aria-label="Timeline of software architecture evolution"
      >
        <line x1="40" y1="68" x2="720" y2="68" stroke="#1E3A8A" strokeWidth="2.5" />
        {eras.map((item) => {
          const isSelected = selectedKey === item.key;
          const circleFill = isSelected || item.highlight ? '#D97707' : '#00236F';
          const textFill = isSelected || item.highlight ? '#904D00' : '#00236F';
          return (
            <g
              key={item.key}
              className="cursor-pointer"
              onClick={() => setSelectedKey((prev) => (prev === item.key ? null : item.key))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedKey((prev) => (prev === item.key ? null : item.key));
                }
              }}
            >
              <circle
                cx={item.cx}
                cy="68"
                r={isSelected ? '11' : '8'}
                fill={circleFill}
                stroke={isSelected ? '#FFEDE3' : 'none'}
                strokeWidth={isSelected ? '3' : '0'}
              />
              <text
                x={item.cx}
                y="42"
                textAnchor="middle"
                fill={textFill}
                fontFamily="Space Grotesk, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                {item.era}
              </text>
              <text x={item.cx} y="96" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="11">
                {item.line1}
              </text>
              <text x={item.cx} y="112" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
                {item.line2}
              </text>
            </g>
          );
        })}
      </svg>
      <DiagramInspectorStrip
        selected={activeEra ? { label: `${activeEra.era} · ${activeEra.line1} ${activeEra.line2}`, note: activeEra.note } : null}
        onClear={() => setSelectedKey(null)}
      />
    </figure>
  );
}

export function ComponentConnectorDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    client: {
      label: 'Web Client [Component]',
      note: 'Initiates requests via an output Port. Encapsulates browser UI state and sends serialized order payloads.',
    },
    http: {
      label: 'HTTP/REST [Connector]',
      note: 'Mediates client-to-service communication using request/response roles, status codes, and stateless JSON contracts.',
    },
    service: {
      label: 'Order Service [Component]',
      note: 'Core computational unit enforcing business validation, pricing rules, and transaction boundaries.',
    },
    jdbc: {
      label: 'JDBC Pool [Connector]',
      note: 'Database protocol connector managing pooled TCP connections, query execution, and transaction roles.',
    },
    db: {
      label: 'Orders SQL DB [Data Store]',
      note: 'Persistent repository component providing ACID guarantees via its relational schema port.',
    },
  };

  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <figcaption className="font-headline text-headline-sm text-light-on-surface">
        Diagram: Component–Connector–Port–Role Topology (E-Commerce Example)
      </figcaption>
      <svg
        viewBox="0 0 760 130"
        className="w-full h-auto"
        role="img"
        aria-label="Component and connector diagram"
      >
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'client' ? null : 'client'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'client' ? null : 'client'));
            }
          }}
        >
          <rect
            x="20"
            y="30"
            width="150"
            height="64"
            rx="8"
            fill={selectedKey === 'client' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#00236F"
            strokeWidth={selectedKey === 'client' ? '3' : '2'}
          />
          <text x="95" y="58" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Web Client
          </text>
          <text x="95" y="78" textAnchor="middle" fill="#444651" fontFamily="Space Mono, monospace" fontSize="10">
            [Component]
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'http' ? null : 'http'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'http' ? null : 'http'));
            }
          }}
        >
          <line x1="170" y1="62" x2="290" y2="62" stroke="#D97707" strokeWidth="2.5" />
          <rect
            x="195"
            y="42"
            width="70"
            height="20"
            rx="4"
            fill={selectedKey === 'http' ? '#FFDCC3' : '#FFEDE3'}
            stroke={selectedKey === 'http' ? '#D97707' : 'none'}
            strokeWidth="1.5"
          />
          <text x="230" y="56" textAnchor="middle" fill="#4D2600" fontFamily="Space Mono, monospace" fontSize="10">
            HTTP/REST
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'service' ? null : 'service'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'service' ? null : 'service'));
            }
          }}
        >
          <rect
            x="290"
            y="30"
            width="170"
            height="64"
            rx="8"
            fill={selectedKey === 'service' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#00236F"
            strokeWidth={selectedKey === 'service' ? '3' : '2'}
          />
          <text x="375" y="58" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Order Service
          </text>
          <text x="375" y="78" textAnchor="middle" fill="#444651" fontFamily="Space Mono, monospace" fontSize="10">
            [Component]
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'jdbc' ? null : 'jdbc'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'jdbc' ? null : 'jdbc'));
            }
          }}
        >
          <line x1="460" y1="62" x2="580" y2="62" stroke="#D97707" strokeWidth="2.5" />
          <rect
            x="485"
            y="42"
            width="70"
            height="20"
            rx="4"
            fill={selectedKey === 'jdbc' ? '#FFDCC3' : '#FFEDE3'}
            stroke={selectedKey === 'jdbc' ? '#D97707' : 'none'}
            strokeWidth="1.5"
          />
          <text x="520" y="56" textAnchor="middle" fill="#4D2600" fontFamily="Space Mono, monospace" fontSize="10">
            JDBC Pool
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'db' ? null : 'db'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'db' ? null : 'db'));
            }
          }}
        >
          <rect
            x="580"
            y="30"
            width="160"
            height="64"
            rx="8"
            fill={selectedKey === 'db' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#00236F"
            strokeWidth={selectedKey === 'db' ? '3' : '2'}
          />
          <text x="660" y="58" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Orders SQL DB
          </text>
          <text x="660" y="78" textAnchor="middle" fill="#444651" fontFamily="Space Mono, monospace" fontSize="10">
            [Data Store]
          </text>
        </g>
      </svg>
      <DiagramInspectorStrip
        selected={selectedKey ? notes[selectedKey] : null}
        onClear={() => setSelectedKey(null)}
      />
    </figure>
  );
}

export function AbcFlowchartDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    stakeholders: {
      label: 'Stakeholders & End Users',
      note: 'Customers, managers, and maintainers impose conflicting quality goals (e.g., low cost vs. 99.99% availability).',
    },
    org: {
      label: 'Developing Organization',
      note: 'Conway’s Law & organizational structure: existing team silos, schedule deadlines, and reusable assets constrain design.',
    },
    background: {
      label: "Architect's Background",
      note: 'Prior successful/failed projects, educational training, and familiarity with architectural patterns guide choices.',
    },
    tech: {
      label: 'Technical Environment',
      note: 'Standard industry practices, frameworks, cloud platforms, and middleware available when the system is built.',
    },
    architect: {
      label: 'Architect',
      note: 'Synthesizes all four upstream technical, business, and social influences into concrete structural decisions.',
    },
    architecture: {
      label: 'Architecture',
      note: 'Captures the software structures, interfaces, and quality attribute trade-offs before implementation begins.',
    },
    system: {
      label: 'System & Feedback Loop',
      note: 'Once deployed, the system builds organizational expertise, alters market position, and feeds back into future projects.',
    },
  };

  const leftInputs = [
    { key: 'stakeholders', y: 20, ty: 45, label: 'Stakeholders & Users' },
    { key: 'org', y: 72, ty: 97, label: 'Developing Organization' },
    { key: 'background', y: 124, ty: 149, label: "Architect's Background" },
    { key: 'tech', y: 176, ty: 201, label: 'Technical Environment' },
  ];

  return (
    <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <figcaption className="font-headline text-headline-sm text-light-on-surface">
          Flowchart: The Architecture Business Cycle (ABC)
        </figcaption>
        <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
          Must-Draw Exam Diagram
        </span>
      </div>
      <svg
        viewBox="0 0 760 240"
        className="w-full h-auto"
        role="img"
        aria-label="Architecture Business Cycle feedback loop diagram"
      >
        <defs>
          <marker
            id="arrow-blue-abc"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>

        {leftInputs.map((item) => {
          const isSelected = selectedKey === item.key;
          return (
            <g
              key={item.key}
              className="cursor-pointer"
              onClick={() => setSelectedKey((p) => (p === item.key ? null : item.key))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedKey((p) => (p === item.key ? null : item.key));
                }
              }}
            >
              <rect
                x="20"
                y={item.y}
                width="180"
                height="40"
                rx="6"
                fill={isSelected ? '#E1E1EF' : '#F4F4F2'}
                stroke={isSelected ? '#00236F' : '#C5C5D3'}
                strokeWidth={isSelected ? '2' : '1'}
              />
              <text
                x="110"
                y={item.ty}
                textAnchor="middle"
                fill="#1A1C1B"
                fontFamily="Instrument Sans, sans-serif"
                fontSize="12"
                fontWeight="600"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* Arrows to Architect */}
        <line x1="200" y1="40" x2="275" y2="110" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="200" y1="92" x2="275" y2="114" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="200" y1="144" x2="275" y2="122" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="200" y1="196" x2="275" y2="128" stroke="#1E3A8A" strokeWidth="1.5" />

        {/* Architect */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'architect' ? null : 'architect'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'architect' ? null : 'architect'));
            }
          }}
        >
          <rect
            x="280"
            y="90"
            width="120"
            height="56"
            rx="8"
            fill={selectedKey === 'architect' ? '#1E3A8A' : '#00236F'}
          />
          <text x="340" y="123" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Architect
          </text>
        </g>

        <line x1="400" y1="118" x2="448" y2="118" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-abc)" />

        {/* Architecture */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'architecture' ? null : 'architecture'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'architecture' ? null : 'architecture'));
            }
          }}
        >
          <rect
            x="454"
            y="90"
            width="130"
            height="56"
            rx="8"
            fill={selectedKey === 'architecture' ? '#FFDCC3' : '#FFEDE3'}
            stroke="#D97707"
            strokeWidth={selectedKey === 'architecture' ? '3' : '2'}
          />
          <text x="519" y="123" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Architecture
          </text>
        </g>

        <line x1="584" y1="118" x2="626" y2="118" stroke="#00236F" strokeWidth="2" markerEnd="url(#arrow-blue-abc)" />

        {/* System */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'system' ? null : 'system'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'system' ? null : 'system'));
            }
          }}
        >
          <rect
            x="632"
            y="90"
            width="110"
            height="56"
            rx="8"
            fill={selectedKey === 'system' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#00236F"
            strokeWidth={selectedKey === 'system' ? '3' : '2'}
          />
          <text x="687" y="123" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            System
          </text>
        </g>

        {/* Feedback Loop */}
        <path d="M 687 146 L 687 224 L 110 224 L 110 218" fill="none" stroke="#D97707" strokeWidth="2" strokeDasharray="5 3" />
        <text x="415" y="216" textAnchor="middle" fill="#904D00" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
          Feedback: System reshapes Organization, Business &amp; Architect Experience
        </text>
      </svg>
      <DiagramInspectorStrip
        selected={selectedKey ? notes[selectedKey] : null}
        onClear={() => setSelectedKey(null)}
      />
    </figure>
  );
}
