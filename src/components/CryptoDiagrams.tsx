import { useState } from 'react';
import { DiagramFigure, type DiagramNote } from './StudyPrimitives';

export function SecurityArchitectureDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    confidentiality: {
      label: 'Confidentiality (Secrecy)',
      note: 'Exam point: Prevents unauthorized reading of data (attacked by passive Interception / Traffic Analysis; protected by Encryption).',
    },
    integrity: {
      label: 'Integrity (Accuracy & Tamper-Proofing)',
      note: 'Exam point: Ensures data is not altered in transit (attacked by active Modification; protected by Hash Functions, MAC, Digital Signatures).',
    },
    availability: {
      label: 'Availability (Uptime & Access)',
      note: 'Exam point: Ensures authorized users can access resources when needed (attacked by Interruption / DoS & DDoS).',
    },
    passive: {
      label: 'Passive Attacks (Eavesdropping / Traffic Analysis)',
      note: 'Exam point: Attacker only observes messages without altering them. Hard to detect, so focus is on PREVENTION (encryption).',
    },
    active: {
      label: 'Active Attacks (Masquerade, Replay, Modification, DoS)',
      note: 'Exam point: Attacker alters data or disrupts service. Easy to detect, harder to prevent completely—handled by DETECTION & RECOVERY.',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: CIA Security Triad & Passive vs. Active Attacks"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg
        viewBox="0 0 760 250"
        className="w-full h-auto"
        role="img"
        aria-label="CIA Triad and Security Attacks diagram"
      >
        {/* Left: CIA Triad */}
        <text x="190" y="26" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
          Core Security Goals (CIA)
        </text>
        <line x1="190" y1="68" x2="100" y2="165" stroke="#757682" strokeWidth="1.5" />
        <line x1="190" y1="68" x2="280" y2="165" stroke="#757682" strokeWidth="1.5" />
        <line x1="100" y1="195" x2="280" y2="195" stroke="#757682" strokeWidth="1.5" />

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'confidentiality' ? null : 'confidentiality'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'confidentiality' ? null : 'confidentiality'));
            }
          }}
        >
          <rect
            x="110"
            y="42"
            width="160"
            height="54"
            rx="8"
            fill={selectedKey === 'confidentiality' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'confidentiality' ? '2.5' : '1.5'}
          />
          <text x="190" y="66" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Confidentiality
          </text>
          <text x="190" y="84" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Encryption / Access Ctrl
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'integrity' ? null : 'integrity'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'integrity' ? null : 'integrity'));
            }
          }}
        >
          <rect
            x="22"
            y="165"
            width="156"
            height="56"
            rx="8"
            fill={selectedKey === 'integrity' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'integrity' ? '2.5' : '1.5'}
          />
          <text x="100" y="190" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Integrity
          </text>
          <text x="100" y="208" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            SHA / MAC / Signatures
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'availability' ? null : 'availability'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'availability' ? null : 'availability'));
            }
          }}
        >
          <rect
            x="202"
            y="165"
            width="156"
            height="56"
            rx="8"
            fill={selectedKey === 'availability' ? '#D1FAE5' : '#ECFDF5'}
            stroke="#15803D"
            strokeWidth={selectedKey === 'availability' ? '2.5' : '1.5'}
          />
          <text x="280" y="190" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Availability
          </text>
          <text x="280" y="208" textAnchor="middle" fill="#166534" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Redundancy / Anti-DoS
          </text>
        </g>

        {/* Divider */}
        <line x1="388" y1="20" x2="388" y2="232" stroke="#C5C5D3" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Right: Attacks */}
        <text x="574" y="26" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
          X.800 Attack Classification
        </text>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'passive' ? null : 'passive'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'passive' ? null : 'passive'));
            }
          }}
        >
          <rect
            x="414"
            y="44"
            width="320"
            height="82"
            rx="8"
            fill={selectedKey === 'passive' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'passive' ? '2.5' : '1.5'}
          />
          <text x="574" y="70" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Passive Attacks (No Modification)
          </text>
          <text x="574" y="92" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Release of Message Contents · Traffic Analysis
          </text>
          <text x="574" y="112" textAnchor="middle" fill="#00236F" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
            Defense: Prevention via Encryption
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'active' ? null : 'active'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'active' ? null : 'active'));
            }
          }}
        >
          <rect
            x="414"
            y="144"
            width="320"
            height="84"
            rx="8"
            fill={selectedKey === 'active' ? '#FFDCC3' : '#FFEDE3'}
            stroke="#D97707"
            strokeWidth={selectedKey === 'active' ? '2.5' : '1.5'}
          />
          <text x="574" y="170" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Active Attacks (Alter Data / Stream)
          </text>
          <text x="574" y="192" textAnchor="middle" fill="#4D2600" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Masquerade · Replay · Modification · DoS
          </text>
          <text x="574" y="212" textAnchor="middle" fill="#904D00" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
            Defense: Detection + Recovery
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

export function ExtendedEuclidDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    step1: {
      label: 'Step 1: Initialize (m = 43, a = 17)',
      note: 'Exam point: Set r1 = m = 43, r2 = a = 17, t1 = 0, t2 = 1. Quotient q = floor(43 / 17) = 2, remainder r = 9, t = 0 - 2(1) = -2.',
    },
    step2: {
      label: 'Step 2: Shift & Divide (17 / 9)',
      note: 'Exam point: Shift r1=17, r2=9, t1=1, t2=-2. q = floor(17 / 9) = 1, r = 8, t = 1 - 1(-2) = 3.',
    },
    step3: {
      label: 'Step 3: Remainder Reaches 1 (9 / 8)',
      note: 'Exam point: Shift r1=9, r2=8, t1=-2, t2=3. q = 1, r = 1, t = -2 - 1(3) = -5.',
    },
    step4: {
      label: 'Step 4: Final Check & Positive Mod',
      note: 'Exam point: Next q = 8, r = 0 -> gcd(43, 17) = 1 (coprime, inverse exists!). t1 = -5 mod 43 = 38. Check: 17 × 38 = 646 = 15×43 + 1.',
    },
  };

  const steps = [
    { key: 'step1', x: 24, title: 'Iter 1: 43 ÷ 17', body: 'q=2, r=9', sub: 't = -2', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'step2', x: 204, title: 'Iter 2: 17 ÷ 9', body: 'q=1, r=8', sub: 't = +3', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'step3', x: 384, title: 'Iter 3: 9 ÷ 8', body: 'q=1, r=1', sub: 't = -5', fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' },
    { key: 'step4', x: 564, title: 'Result (r=0)', body: 'gcd = 1, t1 = -5', sub: '17⁻¹ ≡ 38 (mod 43)', fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' },
  ];

  return (
    <DiagramFigure
      title="Diagram: Extended Euclid Flow for 17⁻¹ mod 43 (Click Steps)"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg
        viewBox="0 0 760 150"
        className="w-full h-auto"
        role="img"
        aria-label="Extended Euclidean algorithm step-by-step diagram"
      >
        <defs>
          <marker
            id="crypto-euclid-arrow"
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

        {steps.map((s, idx) => {
          const isSelected = selectedKey === s.key;
          return (
            <g key={s.key}>
              <g
                className="cursor-pointer"
                onClick={() => setSelectedKey((p) => (p === s.key ? null : s.key))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedKey((p) => (p === s.key ? null : s.key));
                  }
                }}
              >
                <rect
                  x={s.x}
                  y="24"
                  width="162"
                  height="100"
                  rx="8"
                  fill={isSelected ? s.active : s.fill}
                  stroke={s.stroke}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <text x={s.x + 81} y="52" textAnchor="middle" fill={s.color} fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
                  {s.title}
                </text>
                <text x={s.x + 81} y="76" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="12">
                  {s.body}
                </text>
                <text x={s.x + 81} y="102" textAnchor="middle" fill={s.color} fontFamily="Space Mono, monospace" fontSize="12" fontWeight="700">
                  {s.sub}
                </text>
              </g>
              {idx < steps.length - 1 && (
                <line
                  x1={s.x + 162}
                  y1="74"
                  x2={s.x + 180}
                  y2="74"
                  stroke="#00236F"
                  strokeWidth="2"
                  markerEnd="url(#crypto-euclid-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

export function FeistelNetworkDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    split: {
      label: 'Plaintext Split (L₀, R₀)',
      note: 'Exam point: Input block of 2w bits is split into equal Left (L₀) and Right (R₀) halves (in DES: 64 bits → 32-bit L₀ + 32-bit R₀).',
    },
    round: {
      label: 'Round Function F(Rᵢ₋₁, Kᵢ) & XOR',
      note: 'Exam point: Only the right half passes through non-linear F with round subkey Kᵢ, then XORs with Lᵢ₋₁: Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ).',
    },
    swap: {
      label: 'Cross Swap & Reversible Decryption',
      note: 'Exam point: Lᵢ = Rᵢ₋₁. Because XOR is self-inverting, decryption runs the EXACT same structure using subkeys in reverse order (Kₙ ... K₁)!',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: Classical Feistel Cipher Round Structure"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg
        viewBox="0 0 760 250"
        className="w-full h-auto"
        role="img"
        aria-label="Feistel network round structure diagram"
      >
        <defs>
          <marker
            id="feistel-arrow"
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

        {/* Top Input Halves */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'split' ? null : 'split'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'split' ? null : 'split'));
            }
          }}
        >
          <rect
            x="90"
            y="20"
            width="150"
            height="40"
            rx="6"
            fill={selectedKey === 'split' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'split' ? '2.5' : '1.5'}
          />
          <text x="165" y="45" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            Lᵢ₋₁ (Left Half)
          </text>

          <rect
            x="380"
            y="20"
            width="150"
            height="40"
            rx="6"
            fill={selectedKey === 'split' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'split' ? '2.5' : '1.5'}
          />
          <text x="455" y="45" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            Rᵢ₋₁ (Right Half)
          </text>
        </g>

        {/* Round F + Subkey + XOR */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'round' ? null : 'round'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'round' ? null : 'round'));
            }
          }}
        >
          <line x1="165" y1="60" x2="165" y2="95" stroke="#00236F" strokeWidth="2" markerEnd="url(#feistel-arrow)" />
          <line x1="455" y1="60" x2="455" y2="112" stroke="#00236F" strokeWidth="2" />
          <line x1="455" y1="112" x2="365" y2="112" stroke="#00236F" strokeWidth="2" markerEnd="url(#feistel-arrow)" />

          {/* Round Function F */}
          <rect
            x="255"
            y="90"
            width="106"
            height="44"
            rx="8"
            fill={selectedKey === 'round' ? '#FFDCC3' : '#FFEDE3'}
            stroke="#D97707"
            strokeWidth={selectedKey === 'round' ? '2.5' : '1.5'}
          />
          <text x="308" y="117" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            F(Rᵢ₋₁, Kᵢ)
          </text>

          {/* Subkey K_i */}
          <rect x="255" y="24" width="106" height="32" rx="6" fill="#FFFFFF" stroke="#D97707" strokeWidth="1.5" />
          <text x="308" y="45" textAnchor="middle" fill="#904D00" fontFamily="Space Mono, monospace" fontSize="12" fontWeight="700">
            Subkey Kᵢ
          </text>
          <line x1="308" y1="56" x2="308" y2="88" stroke="#D97707" strokeWidth="2" markerEnd="url(#feistel-arrow)" />

          {/* XOR circle */}
          <circle
            cx="165"
            cy="112"
            r="16"
            fill={selectedKey === 'round' ? '#E1E1EF' : '#FFFFFF'}
            stroke="#00236F"
            strokeWidth="2"
          />
          <text x="165" y="118" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="18" fontWeight="700">
            ⊕
          </text>
          <line x1="255" y1="112" x2="183" y2="112" stroke="#00236F" strokeWidth="2" markerEnd="url(#feistel-arrow)" />
        </g>

        {/* Cross Swap to Output */}
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'swap' ? null : 'swap'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'swap' ? null : 'swap'));
            }
          }}
        >
          <line x1="165" y1="128" x2="455" y2="184" stroke="#00236F" strokeWidth="2" markerEnd="url(#feistel-arrow)" />
          <line x1="455" y1="112" x2="165" y2="184" stroke="#904D00" strokeWidth="2" markerEnd="url(#feistel-arrow)" />

          <rect
            x="90"
            y="188"
            width="150"
            height="42"
            rx="6"
            fill={selectedKey === 'swap' ? '#D1FAE5' : '#ECFDF5'}
            stroke="#15803D"
            strokeWidth={selectedKey === 'swap' ? '2.5' : '1.5'}
          />
          <text x="165" y="214" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Lᵢ = Rᵢ₋₁
          </text>

          <rect
            x="380"
            y="188"
            width="150"
            height="42"
            rx="6"
            fill={selectedKey === 'swap' ? '#D1FAE5' : '#ECFDF5'}
            stroke="#15803D"
            strokeWidth={selectedKey === 'swap' ? '2.5' : '1.5'}
          />
          <text x="455" y="214" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            Rᵢ = Lᵢ₋₁ ⊕ F
          </text>
        </g>

        {/* Equations Callout */}
        <rect x="565" y="70" width="175" height="106" rx="8" fill="#F4F4F2" stroke="#C5C5D3" />
        <text x="652" y="96" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">
          Feistel Equations
        </text>
        <text x="652" y="120" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
          Lᵢ = Rᵢ₋₁
        </text>
        <text x="652" y="142" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
          Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁,Kᵢ)
        </text>
        <text x="652" y="164" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="10">
          Decrypt: reverse Kᵢ order
        </text>
      </svg>
    </DiagramFigure>
  );
}

export function DesVsAesDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    des: {
      label: 'DES (Data Encryption Standard)',
      note: 'Exam point: 64-bit block, 56-bit effective key (8 parity bits dropped), 16 Feistel rounds with 8 S-boxes. Vulnerable to brute force today -> replaced by 3DES & AES.',
    },
    aes: {
      label: 'AES (Rijndael Substitution-Permutation Network)',
      note: 'Exam point: 128-bit block; keys of 128/192/256 bits -> 10/12/14 rounds. Each round applies SubBytes, ShiftRows, MixColumns (omitted in final round), AddRoundKey.',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: DES (Feistel) vs. AES (SPN) Round Comparison"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg
        viewBox="0 0 760 220"
        className="w-full h-auto"
        role="img"
        aria-label="DES versus AES architecture comparison diagram"
      >
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'des' ? null : 'des'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'des' ? null : 'des'));
            }
          }}
        >
          <rect
            x="24"
            y="22"
            width="340"
            height="176"
            rx="10"
            fill={selectedKey === 'des' ? '#FFDCC3' : '#FFEDE3'}
            stroke="#D97707"
            strokeWidth={selectedKey === 'des' ? '2.5' : '1.5'}
          />
          <text x="194" y="50" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">
            DES (Feistel Network)
          </text>
          <text x="194" y="72" textAnchor="middle" fill="#904D00" fontFamily="Space Mono, monospace" fontSize="11">
            64-bit Block · 56-bit Key · 16 Rounds
          </text>
          <rect x="46" y="90" width="296" height="28" rx="5" fill="#FFFFFF" stroke="#D97707" />
          <text x="194" y="108" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            Initial Permutation (IP) → Split L₀, R₀
          </text>
          <rect x="46" y="124" width="296" height="28" rx="5" fill="#FFFFFF" stroke="#D97707" />
          <text x="194" y="142" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            E-box (32→48) → XOR Kᵢ → 8 S-Boxes → P-Box
          </text>
          <rect x="46" y="158" width="296" height="28" rx="5" fill="#FFFFFF" stroke="#D97707" />
          <text x="194" y="176" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12">
            32-bit Swap + Final Permutation (IP⁻¹)
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'aes' ? null : 'aes'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'aes' ? null : 'aes'));
            }
          }}
        >
          <rect
            x="396"
            y="22"
            width="340"
            height="176"
            rx="10"
            fill={selectedKey === 'aes' ? '#E1E1EF' : '#F4F4F2'}
            stroke="#1E3A8A"
            strokeWidth={selectedKey === 'aes' ? '2.5' : '1.5'}
          />
          <text x="566" y="50" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">
            AES (Substitution-Permutation)
          </text>
          <text x="566" y="72" textAnchor="middle" fill="#00236F" fontFamily="Space Mono, monospace" fontSize="11">
            128-bit State · 128/192/256 Key · 10/12/14 Rds
          </text>
          <rect x="418" y="90" width="142" height="42" rx="5" fill="#FFFFFF" stroke="#1E3A8A" />
          <text x="489" y="115" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
            1. SubBytes (S-Box)
          </text>
          <rect x="572" y="90" width="142" height="42" rx="5" fill="#FFFFFF" stroke="#1E3A8A" />
          <text x="643" y="115" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
            2. ShiftRows
          </text>
          <rect x="418" y="142" width="142" height="42" rx="5" fill="#FFFFFF" stroke="#1E3A8A" />
          <text x="489" y="167" textAnchor="middle" fill="#1A1C1B" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
            3. MixColumns*
          </text>
          <rect x="572" y="142" width="142" height="42" rx="5" fill="#00236F" />
          <text x="643" y="167" textAnchor="middle" fill="#FFFFFF" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
            4. AddRoundKey
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}
