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


export function BlockCipherModesDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    ecb: {
      label: 'ECB (Electronic Codebook) — Avoid for Multi-Block Data',
      note: 'Exam point: Identical plaintext blocks produce identical ciphertext blocks (leaks patterns!). Supports parallel encryption/decryption.',
    },
    cbc: {
      label: 'CBC (Cipher Block Chaining) — Needs IV',
      note: 'Exam point: Cᵢ = E_K(Pᵢ ⊕ Cᵢ₋₁) with random IV (C₀). Hides patterns; encryption is sequential, decryption is parallel.',
    },
    ctr: {
      label: 'CTR (Counter Mode) — Turns Block Cipher into Stream Cipher',
      note: 'Exam point: Cᵢ = Pᵢ ⊕ E_K(Nonce || Counterᵢ). Fully parallel for both encryption and decryption, no padding required!',
    },
    cfbOfb: {
      label: 'CFB & OFB (Stream-Oriented Modes)',
      note: 'Exam point: CFB feeds ciphertext back into E_K (self-synchronizing); OFB feeds keystream output back (no error propagation across blocks).',
    },
  };

  const modes = [
    { key: 'ecb', x: 24, title: 'ECB', eq: 'Cᵢ = E_K(Pᵢ)', tag: 'Leaks patterns', fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' },
    { key: 'cbc', x: 204, title: 'CBC', eq: 'Cᵢ = E_K(Pᵢ ⊕ Cᵢ₋₁)', tag: 'Needs random IV', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'cfbOfb', x: 384, title: 'CFB / OFB', eq: 'Pᵢ ⊕ E_K(feedback)', tag: 'Stream / bit-level', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'ctr', x: 564, title: 'CTR', eq: 'Pᵢ ⊕ E_K(Ctrᵢ)', tag: 'Parallel + no pad', fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' },
  ];

  return (
    <DiagramFigure
      title="Diagram: Symmetric Block Cipher Modes of Operation (Click Any Mode)"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Block cipher modes comparison diagram">
        {modes.map((m) => {
          const isSelected = selectedKey === m.key;
          return (
            <g
              key={m.key}
              className="cursor-pointer"
              onClick={() => setSelectedKey((p) => (p === m.key ? null : m.key))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedKey((p) => (p === m.key ? null : m.key));
                }
              }}
            >
              <rect x={m.x} y="24" width="166" height="106" rx="8" fill={isSelected ? m.active : m.fill} stroke={m.stroke} strokeWidth={isSelected ? '2.5' : '1.5'} />
              <text x={m.x + 83} y="52" textAnchor="middle" fill={m.color} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
                {m.title}
              </text>
              <text x={m.x + 83} y="80" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="10.5">
                {m.eq}
              </text>
              <text x={m.x + 83} y="108" textAnchor="middle" fill={m.color} fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
                {m.tag}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

export function RsaFlowDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    keygen: {
      label: 'Step 1: Key Generation (p=11, q=13)',
      note: 'Exam point: n = p·q = 143; φ(n) = (p-1)(q-1) = 120. Pick e = 7 (gcd(7,120)=1). Find d = e⁻¹ mod 120 = 103 (since 7×103 = 721 = 6×120 + 1).',
    },
    encrypt: {
      label: 'Step 2: Encryption with Public Key (e=7, n=143)',
      note: 'Exam point: Given plaintext M = 9, compute C = Mᵉ mod n = 9⁷ mod 143 = 48 using modular exponentiation.',
    },
    decrypt: {
      label: 'Step 3: Decryption with Private Key (d=103, n=143)',
      note: 'Exam point: Compute M = Cᵈ mod n = 48¹⁰³ mod 143 = 9 (recovers original plaintext!).',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: RSA Key Generation, Encryption & Decryption (Worked p=11, q=13)"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="RSA algorithm pipeline diagram">
        <defs>
          <marker id="cr-rsa-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'keygen' ? null : 'keygen'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'keygen' ? null : 'keygen'));
            }
          }}
        >
          <rect x="24" y="24" width="230" height="114" rx="8" fill={selectedKey === 'keygen' ? '#E1E1EF' : '#F4F4F2'} stroke="#1E3A8A" strokeWidth={selectedKey === 'keygen' ? '2.5' : '1.5'} />
          <text x="139" y="50" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            1. Key Generation
          </text>
          <text x="139" y="74" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            p=11, q=13 ⇒ n=143, φ=120
          </text>
          <text x="139" y="96" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            PU=(7, 143), PR=(103, 143)
          </text>
          <text x="139" y="120" textAnchor="middle" fill="#00236F" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            e·d ≡ 1 (mod φ(n))
          </text>
        </g>

        <line x1="254" y1="81" x2="282" y2="81" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-rsa-arrow)" />

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'encrypt' ? null : 'encrypt'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'encrypt' ? null : 'encrypt'));
            }
          }}
        >
          <rect x="286" y="24" width="210" height="114" rx="8" fill={selectedKey === 'encrypt' ? '#FFDCC3' : '#FFEDE3'} stroke="#D97707" strokeWidth={selectedKey === 'encrypt' ? '2.5' : '1.5'} />
          <text x="391" y="50" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            2. Encrypt (Public e)
          </text>
          <text x="391" y="76" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11.5">
            C = Mᵉ mod n
          </text>
          <text x="391" y="100" textAnchor="middle" fill="#4D2600" fontFamily="Space Mono, monospace" fontSize="11">
            9⁷ mod 143 = 48
          </text>
          <text x="391" y="122" textAnchor="middle" fill="#904D00" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Ciphertext C = 48
          </text>
        </g>

        <line x1="496" y1="81" x2="524" y2="81" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-rsa-arrow)" />

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'decrypt' ? null : 'decrypt'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'decrypt' ? null : 'decrypt'));
            }
          }}
        >
          <rect x="528" y="24" width="208" height="114" rx="8" fill={selectedKey === 'decrypt' ? '#D1FAE5' : '#ECFDF5'} stroke="#15803D" strokeWidth={selectedKey === 'decrypt' ? '2.5' : '1.5'} />
          <text x="632" y="50" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            3. Decrypt (Private d)
          </text>
          <text x="632" y="76" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11.5">
            M = Cᵈ mod n
          </text>
          <text x="632" y="100" textAnchor="middle" fill="#14532D" fontFamily="Space Mono, monospace" fontSize="11">
            48¹⁰³ mod 143 = 9
          </text>
          <text x="632" y="122" textAnchor="middle" fill="#166534" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Plaintext M = 9
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

export function HmacDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    inner: {
      label: 'Inner Hash Pass: H((K⁺ ⊕ ipad) || M)',
      note: 'Exam point: Secret key K is zero-padded to block size b bits (K⁺), XORed with ipad (0x36 repeated), concatenated with message M, and hashed.',
    },
    outer: {
      label: 'Outer Hash Pass: H((K⁺ ⊕ opad) || innerHash)',
      note: 'Exam point: Prevents length-extension attacks! K⁺ XORed with opad (0x5C repeated) is hashed together with the inner digest.',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: Double-Pass HMAC Construction (Prevents Length-Extension)"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="HMAC double hash construction diagram">
        <defs>
          <marker id="cr-hmac-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>

        <rect x="24" y="40" width="130" height="72" rx="8" fill="#F4F4F2" stroke="#1E3A8A" strokeWidth="1.5" />
        <text x="89" y="70" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
          Key K⁺ &amp; Msg M
        </text>
        <text x="89" y="92" textAnchor="middle" fill="#444651" fontFamily="Space Mono, monospace" fontSize="11">
          pad K → b bits
        </text>

        <line x1="154" y1="76" x2="188" y2="76" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-hmac-arrow)" />

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'inner' ? null : 'inner'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'inner' ? null : 'inner'));
            }
          }}
        >
          <rect x="192" y="28" width="236" height="96" rx="8" fill={selectedKey === 'inner' ? '#FFDCC3' : '#FFEDE3'} stroke="#D97707" strokeWidth={selectedKey === 'inner' ? '2.5' : '1.5'} />
          <text x="310" y="56" textAnchor="middle" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            1. Inner Pass (ipad = 0x36)
          </text>
          <text x="310" y="82" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            H( (K⁺ ⊕ ipad) || M )
          </text>
          <text x="310" y="106" textAnchor="middle" fill="#904D00" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Produces n-bit inner digest
          </text>
        </g>

        <line x1="428" y1="76" x2="462" y2="76" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-hmac-arrow)" />

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'outer' ? null : 'outer'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'outer' ? null : 'outer'));
            }
          }}
        >
          <rect x="466" y="28" width="270" height="96" rx="8" fill={selectedKey === 'outer' ? '#D1FAE5' : '#ECFDF5'} stroke="#15803D" strokeWidth={selectedKey === 'outer' ? '2.5' : '1.5'} />
          <text x="601" y="56" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            2. Outer Pass (opad = 0x5C)
          </text>
          <text x="601" y="82" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            H( (K⁺ ⊕ opad) || Inner )
          </text>
          <text x="601" y="106" textAnchor="middle" fill="#166534" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
            Final Authentication Tag (HMAC)
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

export function KerberosDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    as: {
      label: 'Step 1–2: Authentication Server (AS) → TGT',
      note: 'Exam point: Client authenticates once with password-derived key and receives a Ticket-Granting Ticket (TGT) + session key K_c,tgs.',
    },
    tgs: {
      label: 'Step 3–4: Ticket-Granting Server (TGS) → Service Ticket',
      note: 'Exam point: Client sends TGT + Authenticator to TGS and gets a Service Ticket + session key K_c,v for Server V (no password re-entry!).',
    },
    server: {
      label: 'Step 5–6: Application Server (V) Mutual Auth',
      note: 'Exam point: Client presents Service Ticket + timestamp Authenticator to Server V to establish mutual authentication.',
    },
  };

  const boxes = [
    { key: 'as', x: 24, title: '1. AS (Login)', line1: 'Req → TGT + K_c,tgs', line2: 'Verify user once', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'tgs', x: 270, title: '2. TGS (Tickets)', line1: 'TGT → Service Ticket', line2: 'Single Sign-On step', fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' },
    { key: 'server', x: 516, title: '3. App Server V', line1: 'Ticket + Auth → OK', line2: 'Mutual authentication', fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' },
  ];

  return (
    <DiagramFigure
      title="Diagram: Kerberos 3-Step Ticket-Based Authentication Flow"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="Kerberos authentication flow diagram">
        <defs>
          <marker id="cr-kerb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>
        {boxes.map((b, i) => {
          const isSelected = selectedKey === b.key;
          return (
            <g key={b.key}>
              <g
                className="cursor-pointer"
                onClick={() => setSelectedKey((p) => (p === b.key ? null : b.key))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedKey((p) => (p === b.key ? null : b.key));
                  }
                }}
              >
                <rect x={b.x} y="24" width="220" height="100" rx="8" fill={isSelected ? b.active : b.fill} stroke={b.stroke} strokeWidth={isSelected ? '2.5' : '1.5'} />
                <text x={b.x + 110} y="52" textAnchor="middle" fill={b.color} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
                  {b.title}
                </text>
                <text x={b.x + 110} y="78" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
                  {b.line1}
                </text>
                <text x={b.x + 110} y="102" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
                  {b.line2}
                </text>
              </g>
              {i < boxes.length - 1 && (
                <line x1={b.x + 220} y1="74" x2={b.x + 244} y2="74" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-kerb-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

export function TlsHandshakeDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    hello: {
      label: 'Phase 1: ClientHello & ServerHello',
      note: 'Exam point: Negotiates TLS version, Cipher Suite (e.g., TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256), and exchanges random nonces.',
    },
    cert: {
      label: 'Phase 2: Server X.509 Certificate & Key Exchange',
      note: 'Exam point: Server sends CA-signed certificate; Client verifies domain & chain of trust, then exchanges ECDHE / Pre-Master Secret.',
    },
    session: {
      label: 'Phase 3: Finished & Encrypted Record Layer',
      note: 'Exam point: Both sides derive identical symmetric Master/Session keys, send ChangeCipherSpec + Finished, and encrypt HTTP traffic.',
    },
  };

  const phases = [
    { key: 'hello', x: 24, title: '1. Capabilities', msg: 'ClientHello ⇄ ServerHello', sub: 'Cipher suite + Nonces', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'cert', x: 270, title: '2. Auth & Key Exch', msg: 'Cert + KeyExchange', sub: 'Verify CA + Master Secret', fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' },
    { key: 'session', x: 516, title: '3. Record Layer', msg: 'Finished → HTTPS', sub: 'AES-GCM / ChaCha20', fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' },
  ];

  return (
    <DiagramFigure
      title="Diagram: SSL / TLS Handshake Phases Before Encrypted HTTPS"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="TLS handshake protocol diagram">
        <defs>
          <marker id="cr-tls-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>
        {phases.map((p, i) => {
          const isSelected = selectedKey === p.key;
          return (
            <g key={p.key}>
              <g
                className="cursor-pointer"
                onClick={() => setSelectedKey((prev) => (prev === p.key ? null : p.key))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedKey((prev) => (prev === p.key ? null : p.key));
                  }
                }}
              >
                <rect x={p.x} y="24" width="220" height="100" rx="8" fill={isSelected ? p.active : p.fill} stroke={p.stroke} strokeWidth={isSelected ? '2.5' : '1.5'} />
                <text x={p.x + 110} y="52" textAnchor="middle" fill={p.color} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
                  {p.title}
                </text>
                <text x={p.x + 110} y="78" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
                  {p.msg}
                </text>
                <text x={p.x + 110} y="102" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
                  {p.sub}
                </text>
              </g>
              {i < phases.length - 1 && (
                <line x1={p.x + 220} y1="74" x2={p.x + 244} y2="74" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-tls-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

export function Wpa2HandshakeDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    msg12: {
      label: 'Messages 1 & 2: ANonce & SNonce Exchange',
      note: 'Exam point: AP sends ANonce; STA computes Pairwise Transient Key (PTK = PRF(PMK, ANonce, SNonce, MACs)) and replies with SNonce + MIC.',
    },
    msg34: {
      label: 'Messages 3 & 4: GTK Delivery & Key Install',
      note: 'Exam point: AP sends encrypted Group Temporal Key (GTK) + MIC; STA confirms with Message 4, then AES-CCMP encrypts Wi-Fi frames.',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: IEEE 802.11i (WPA2) 4-Way Handshake"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="WPA2 4-way handshake diagram">
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'msg12' ? null : 'msg12'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'msg12' ? null : 'msg12'));
            }
          }}
        >
          <rect x="24" y="24" width="340" height="104" rx="8" fill={selectedKey === 'msg12' ? '#E1E1EF' : '#F4F4F2'} stroke="#1E3A8A" strokeWidth={selectedKey === 'msg12' ? '2.5' : '1.5'} />
          <text x="194" y="52" textAnchor="middle" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            Msgs 1–2: Derive PTK
          </text>
          <text x="194" y="78" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            AP → STA: ANonce | STA → AP: SNonce + MIC
          </text>
          <text x="194" y="104" textAnchor="middle" fill="#444651" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Both derive fresh Pairwise Transient Key (PTK)
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'msg34' ? null : 'msg34'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'msg34' ? null : 'msg34'));
            }
          }}
        >
          <rect x="396" y="24" width="340" height="104" rx="8" fill={selectedKey === 'msg34' ? '#D1FAE5' : '#ECFDF5'} stroke="#15803D" strokeWidth={selectedKey === 'msg34' ? '2.5' : '1.5'} />
          <text x="566" y="52" textAnchor="middle" fill="#14532D" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
            Msgs 3–4: Install &amp; AES-CCMP
          </text>
          <text x="566" y="78" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            AP → STA: GTK + MIC | STA → AP: ACK
          </text>
          <text x="566" y="104" textAnchor="middle" fill="#166534" fontFamily="Instrument Sans, sans-serif" fontSize="11">
            Install PTK/GTK → Encrypted 802.11i traffic
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

export function PgpPipelineDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    sign: {
      label: '1. Authentication (SHA Hash + Sender Private Key)',
      note: 'Exam point: Computes message digest, signs with Sender Private Key (RSA/DSS), and prepends signature before compression.',
    },
    zip: {
      label: '2. Compression (ZIP Algorithm)',
      note: 'Exam point: Compresses message + signature BEFORE encryption because encrypted ciphertext is random and incompressible!',
    },
    enc: {
      label: '3. Confidentiality (Random Session Key + Recipient Public Key)',
      note: 'Exam point: Generates one-time symmetric key K_s (AES/3DES/CAST-128) to encrypt data, then encrypts K_s with Recipient Public Key.',
    },
    radix: {
      label: '4. Radix-64 (Base64 ASCII Armor)',
      note: 'Exam point: Converts binary ciphertext into printable 7-bit ASCII characters so legacy SMTP email gateways do not corrupt bytes.',
    },
  };

  const stages = [
    { key: 'sign', x: 24, title: '1. Sign', sub: 'Hash + PR_sender', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'zip', x: 204, title: '2. ZIP', sub: 'Compress payload', fill: '#FFEDE3', active: '#FFDCC3', stroke: '#D97707', color: '#4D2600' },
    { key: 'enc', x: 384, title: '3. Encrypt', sub: 'K_s + PU_recip', fill: '#F4F4F2', active: '#E1E1EF', stroke: '#1E3A8A', color: '#00236F' },
    { key: 'radix', x: 564, title: '4. Radix-64', sub: 'ASCII for SMTP', fill: '#ECFDF5', active: '#D1FAE5', stroke: '#15803D', color: '#14532D' },
  ];

  return (
    <DiagramFigure
      title="Diagram: PGP Sending Pipeline (Sign → Compress → Encrypt → Radix-64)"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 140" className="w-full h-auto" role="img" aria-label="PGP email security pipeline diagram">
        <defs>
          <marker id="cr-pgp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00236F" />
          </marker>
        </defs>
        {stages.map((s, idx) => {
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
                <rect x={s.x} y="24" width="162" height="90" rx="8" fill={isSelected ? s.active : s.fill} stroke={s.stroke} strokeWidth={isSelected ? '2.5' : '1.5'} />
                <text x={s.x + 81} y="56" textAnchor="middle" fill={s.color} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">
                  {s.title}
                </text>
                <text x={s.x + 81} y="82" textAnchor="middle" fill="#444651" fontFamily="Space Mono, monospace" fontSize="11">
                  {s.sub}
                </text>
              </g>
              {idx < stages.length - 1 && (
                <line x1={s.x + 162} y1="69" x2={s.x + 180} y2="69" stroke="#00236F" strokeWidth="2" markerEnd="url(#cr-pgp-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

export function IpsecModesDiagram() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const notes: Record<string, DiagramNote> = {
    transport: {
      label: 'IPsec Transport Mode (Host-to-Host)',
      note: 'Exam point: Inserts AH/ESP header AFTER the original IP header; protects TCP/UDP payload only while leaving source/dest IPs visible for routing.',
    },
    tunnel: {
      label: 'IPsec Tunnel Mode (Gateway-to-Gateway VPN)',
      note: 'Exam point: Encapsulates and encrypts the ENTIRE original IP packet (including inner IP header) inside a NEW outer IP header!',
    },
  };

  return (
    <DiagramFigure
      title="Diagram: IPsec Transport Mode vs. Tunnel Mode Packet Layout"
      selected={selectedKey ? notes[selectedKey] : null}
      onClear={() => setSelectedKey(null)}
    >
      <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="IPsec Transport versus Tunnel mode packet layout">
        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'transport' ? null : 'transport'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'transport' ? null : 'transport'));
            }
          }}
        >
          <rect x="24" y="20" width="712" height="74" rx="8" fill={selectedKey === 'transport' ? '#E1E1EF' : '#F4F4F2'} stroke="#1E3A8A" strokeWidth={selectedKey === 'transport' ? '2.5' : '1.5'} />
          <text x="42" y="42" fill="#00236F" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            TRANSPORT MODE (End-to-End Hosts)
          </text>
          <rect x="42" y="52" width="150" height="30" rx="5" fill="#FFFFFF" stroke="#1E3A8A" />
          <text x="117" y="71" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            Orig IP Header
          </text>
          <rect x="200" y="52" width="160" height="30" rx="5" fill="#00236F" />
          <text x="280" y="71" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Mono, monospace" fontSize="11">
            ESP / AH Header
          </text>
          <rect x="368" y="52" width="344" height="30" rx="5" fill="#D1FAE5" stroke="#15803D" />
          <text x="540" y="71" textAnchor="middle" fill="#14532D" fontFamily="Space Mono, monospace" fontSize="11">
            Protected TCP/UDP Segment + ESP Trailer
          </text>
        </g>

        <g
          className="cursor-pointer"
          onClick={() => setSelectedKey((p) => (p === 'tunnel' ? null : 'tunnel'))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedKey((p) => (p === 'tunnel' ? null : 'tunnel'));
            }
          }}
        >
          <rect x="24" y="110" width="712" height="74" rx="8" fill={selectedKey === 'tunnel' ? '#FFDCC3' : '#FFEDE3'} stroke="#D97707" strokeWidth={selectedKey === 'tunnel' ? '2.5' : '1.5'} />
          <text x="42" y="132" fill="#4D2600" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
            TUNNEL MODE (Site-to-Site VPN Gateways)
          </text>
          <rect x="42" y="142" width="130" height="30" rx="5" fill="#FFFFFF" stroke="#D97707" />
          <text x="107" y="161" textAnchor="middle" fill="#1A1C1B" fontFamily="Space Mono, monospace" fontSize="11">
            New Outer IP
          </text>
          <rect x="180" y="142" width="135" height="30" rx="5" fill="#904D00" />
          <text x="247" y="161" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Mono, monospace" fontSize="11">
            ESP / AH Hdr
          </text>
          <rect x="323" y="142" width="389" height="30" rx="5" fill="#D1FAE5" stroke="#15803D" />
          <text x="517" y="161" textAnchor="middle" fill="#14532D" fontFamily="Space Mono, monospace" fontSize="11">
            Encrypted [ Orig IP + TCP/UDP + Payload ]
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}
