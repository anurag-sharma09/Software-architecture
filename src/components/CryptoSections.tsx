import type { ReadingMode } from '../data/syllabusData';
import {
  DesVsAesDiagram,
  ExtendedEuclidDiagram,
  FeistelNetworkDiagram,
  SecurityArchitectureDiagram,
} from './CryptoDiagrams';
import {
  ExamBlueprintAccordion,
  IntuitionCallout,
  TopicHeader,
} from './StudyPrimitives';
import { TopicDepthSlot } from './TopicDepthSlot';

interface CryptoSectionsProps {
  readingMode: ReadingMode;
  revisedTopics: Set<string>;
  onToggleRevise: (topicId: string) => void;
}

export function CryptoSections({
  readingMode,
  revisedTopics,
  onToggleRevise,
}: CryptoSectionsProps) {
  const isFull = readingMode === 'full';

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl flex flex-col gap-section">
      {/* Hero Intro */}
      <section className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Unit 1: Mathematical Foundations, Classical &amp; Symmetric Ciphers
        </h1>
        <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Exam-ready theory and worked formulas for RGPV CS703(A) Cryptography &amp; Information Security. Covers CIA &amp; OSI security architecture, modular inverses, classical ciphers, Feistel networks, DES, 3DES, and AES.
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
          kicker="TOPIC 1.1 · SECURITY FOUNDATIONS"
          title="Security Goals (CIA Triad) & OSI Security Architecture"
          isRevised={revisedTopics.has('1.1')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="X.800 (OSI Security Architecture) organizes cybersecurity into three clear pillars: Security Attacks (threats against the system), Security Mechanisms (tools like encryption/hashes), and Security Services (policies delivered to users)." />

        <SecurityArchitectureDiagram />

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              5 Core X.800 Security Services (Frequently Asked)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Authentication:</strong> Verifies communicating entity identity (Peer Entity &amp; Data Origin authentication).
              </li>
              <li>
                <strong>Access Control:</strong> Prevents unauthorized use of a resource (RBAC, ACLs).
              </li>
              <li>
                <strong>Data Confidentiality:</strong> Protects transmitted data from passive eavesdropping.
              </li>
              <li>
                <strong>Data Integrity:</strong> Assures received data is exact and unaltered (connection &amp; connectionless).
              </li>
              <li>
                <strong>Non-Repudiation:</strong> Prevents sender or receiver from denying a transmitted message (achieved via digital signatures).
              </li>
            </ul>
          </div>
        )}
        <TopicDepthSlot subjectId="cs703a" topicId="1.1" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.2 ==================== */}
      <section
        id="topic-1-2"
        data-topic-section="1.2"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.2"
          kicker="TOPIC 1.2 · MATHEMATICAL BACKGROUND"
          title="Number Theory, Modular Arithmetic & Euler's Totient"
          isRevised={revisedTopics.has('1.2')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Modular Arithmetic (ℤₙ)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Congruence:</strong> <code className="font-mono text-body-sm">a ≡ b (mod n)</code> if <code className="font-mono text-body-sm">n | (a − b)</code>.
              </li>
              <li>
                <strong>Closure Properties:</strong> Addition, subtraction, and multiplication wrap cleanly modulo <code className="font-mono text-body-sm">n</code>.
              </li>
              <li>
                <strong>Coprime Numbers:</strong> <code className="font-mono text-body-sm">gcd(a, n) = 1</code> is mandatory for <code className="font-mono text-body-sm">a⁻¹ mod n</code> to exist.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Fermat&apos;s &amp; Euler&apos;s Theorems
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Fermat&apos;s Little Theorem:</strong> If <code className="font-mono text-body-sm">p</code> is prime and <code className="font-mono text-body-sm">p ∤ a</code>, then <code className="font-mono text-body-sm">a^(p−1) ≡ 1 (mod p)</code>.
              </li>
              <li>
                <strong>Euler&apos;s Totient φ(n):</strong> Count of integers in <code className="font-mono text-body-sm">[1, n−1]</code> coprime to <code className="font-mono text-body-sm">n</code>. For <code className="font-mono text-body-sm">n = p·q</code>, <code className="font-mono text-body-sm">φ(n) = (p−1)(q−1)</code>.
              </li>
              {isFull && (
                <li>
                  <strong>Euler&apos;s Theorem:</strong> If <code className="font-mono text-body-sm">gcd(a, n) = 1</code>, then <code className="font-mono text-body-sm">a^φ(n) ≡ 1 (mod n)</code> (foundation of RSA).
                </li>
              )}
            </ul>
          </article>
        </div>
        <TopicDepthSlot subjectId="cs703a" topicId="1.2" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.3 ==================== */}
      <section
        id="topic-1-3"
        data-topic-section="1.3"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.3"
          kicker="TOPIC 1.3 · MATHEMATICAL BACKGROUND"
          title="Euclidean & Extended Euclidean Algorithm (Modular Inverse)"
          isRevised={revisedTopics.has('1.3')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="Euclid's algorithm repeatedly takes remainders until r = 0 to find gcd(m, a). Extended Euclid tracks coefficients t1 and t2 alongside each division so that when gcd(m, a) = 1, t1 gives the exact modular inverse a⁻¹ mod m." />

        <ExtendedEuclidDiagram />

        {isFull && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Exam Update Rules for Extended Euclid Table
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Initialize:</strong> <code className="font-mono text-body-sm">r₁ = m, r₂ = a, t₁ = 0, t₂ = 1</code>.
              </li>
              <li>
                <strong>Per Iteration (while r₂ &gt; 0):</strong> <code className="font-mono text-body-sm">q = ⌊r₁ / r₂⌋</code>, <code className="font-mono text-body-sm">r = r₁ − q·r₂</code>, <code className="font-mono text-body-sm">t = t₁ − q·t₂</code>, then shift <code className="font-mono text-body-sm">(r₁, r₂) ← (r₂, r)</code> and <code className="font-mono text-body-sm">(t₁, t₂) ← (t₂, t)</code>.
              </li>
              <li>
                <strong>Answer:</strong> When <code className="font-mono text-body-sm">r₂ = 0</code>, if <code className="font-mono text-body-sm">r₁ = 1</code>, then <code className="font-mono text-body-sm">a⁻¹ ≡ (t₁ mod m + m) mod m</code>.
              </li>
            </ul>
          </div>
        )}
        <TopicDepthSlot subjectId="cs703a" topicId="1.3" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.4 ==================== */}
      <section
        id="topic-1-4"
        data-topic-section="1.4"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.4"
          kicker="TOPIC 1.4 · CLASSICAL ENCRYPTION"
          title="Classical Substitution Ciphers (Caesar, Playfair, Hill, Vigenère)"
          isRevised={revisedTopics.has('1.4')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              1. Caesar &amp; Monoalphabetic Ciphers
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Caesar Cipher:</strong> <code className="font-mono text-body-sm">C = (P + k) mod 26</code> (only 25 non-trivial keys → trivial brute force).
              </li>
              <li>
                <strong>Monoalphabetic:</strong> Arbitrary permutation of 26 letters (<code className="font-mono text-body-sm">26!</code> keys), yet vulnerable to <strong>letter frequency analysis</strong> (E, T, A, O).
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-primary">
              2. Playfair Cipher (Digraph 5×5 Matrix)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Key Matrix:</strong> 5×5 grid (I/J combined) filled with keyword then remaining letters.
              </li>
              <li>
                <strong>3 Rules:</strong> Same row → shift right; same column → shift down; rectangle → swap column corners (filler <code className="font-mono text-body-sm">X</code> for duplicate pairs).
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              3. Hill Cipher (Polygraphic Matrix)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Encryption:</strong> <code className="font-mono text-body-sm">C = K · P mod 26</code> (multiplies <code className="font-mono text-body-sm">m×m</code> key matrix with letter vector).
              </li>
              <li>
                <strong>Decryption Condition:</strong> <code className="font-mono text-body-sm">K⁻¹ mod 26</code> exists iff <code className="font-mono text-body-sm">gcd(det(K), 26) = 1</code>. Weak against known-plaintext attacks.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              4. Vigenère Cipher (Polyalphabetic)
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Formula:</strong> <code className="font-mono text-body-sm">Cᵢ = (Pᵢ + Kᵢ mod m) mod 26</code> using a repeating keyword of length <code className="font-mono text-body-sm">m</code>.
              </li>
              <li>
                <strong>Advantage &amp; Flaw:</strong> Flattens single-letter frequencies, but key period <code className="font-mono text-body-sm">m</code> is leaked via Kasiski examination.
              </li>
            </ul>
          </article>
        </div>
        <TopicDepthSlot subjectId="cs703a" topicId="1.4" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.5 ==================== */}
      <section
        id="topic-1-5"
        data-topic-section="1.5"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.5"
          kicker="TOPIC 1.5 · TRANSPOSITION & STEGO"
          title="Transposition Ciphers, Rotor Machines & Steganography"
          isRevised={revisedTopics.has('1.5')}
          onToggleRevise={onToggleRevise}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Transposition Ciphers
            </h3>
            <p className="text-body-sm text-light-on-surface">
              Permutes letter positions without changing letter identities. Examples: <strong>Rail Fence</strong> (zigzag depth <code className="font-mono">d</code>) and <strong>Columnar Transposition</strong> (write row-wise, read columns in alphabetical key order).
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Vernam &amp; Rotor Machines
            </h3>
            <p className="text-body-sm text-light-on-surface">
              <strong>One-Time Pad (Vernam):</strong> <code className="font-mono">Cᵢ = Pᵢ ⊕ Kᵢ</code> with a truly random, non-reused key of plaintext length achieves <em>perfect secrecy</em>. <strong>Rotor machines</strong> (e.g., Enigma) chained rotating wiring cylinders to implement huge polyalphabetic periods.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Steganography vs Crypto
            </h3>
            <p className="text-body-sm text-light-on-surface">
              Cryptography <strong>scrambles</strong> the message so attackers cannot read it; Steganography <strong>hides the existence</strong> of the message inside cover media (e.g., LSB bits of a PNG/WAV file).
            </p>
          </article>
        </div>
        <TopicDepthSlot subjectId="cs703a" topicId="1.5" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.6 ==================== */}
      <section
        id="topic-1-6"
        data-topic-section="1.6"
        className="scroll-mt-24 flex flex-col gap-gutter-lg pb-section border-b border-light-outline-variant"
      >
        <TopicHeader
          topicId="1.6"
          kicker="TOPIC 1.6 · BLOCK CIPHERS"
          title="Symmetric Block Cipher Principles & Feistel Structure"
          isRevised={revisedTopics.has('1.6')}
          onToggleRevise={onToggleRevise}
        />

        <IntuitionCallout text="Claude Shannon proposed two properties for strong block ciphers: Confusion (hide the relationship between key and ciphertext using S-boxes) and Diffusion (spread every plaintext bit across many ciphertext bits using permutations/mixing)." />

        <FeistelNetworkDiagram />
        <TopicDepthSlot subjectId="cs703a" topicId="1.6" readingMode={readingMode} />
      </section>

      {/* ==================== TOPIC 1.7 ==================== */}
      <section
        id="topic-1-7"
        data-topic-section="1.7"
        className="scroll-mt-24 flex flex-col gap-gutter-lg"
      >
        <TopicHeader
          topicId="1.7"
          kicker="TOPIC 1.7 · DES, 3DES & AES"
          title="DES, Triple DES, AES & Differential/Linear Cryptanalysis"
          isRevised={revisedTopics.has('1.7')}
          onToggleRevise={onToggleRevise}
        />

        <DesVsAesDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Triple DES (3DES) &amp; Meet-in-the-Middle
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Why not 2DES?</strong> Double DES (<code className="font-mono text-body-sm">E(K₂, E(K₁, P))</code>) falls to a <strong>Meet-in-the-Middle attack</strong> in <code className="font-mono text-body-sm">2⁵⁷</code> steps instead of <code className="font-mono text-body-sm">2¹¹²</code>.
              </li>
              <li>
                <strong>3DES (EDE Mode):</strong> <code className="font-mono text-body-sm">C = E(K₃, D(K₂, E(K₁, P)))</code> yields 112-bit (2-key) or 168-bit (3-key) strength while keeping backward compatibility when <code className="font-mono text-body-sm">K₁=K₂=K₃</code>.
              </li>
            </ul>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-light-secondary">
              Differential vs. Linear Cryptanalysis
            </h3>
            <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
              <li>
                <strong>Differential (Biham &amp; Shamir):</strong> Chosen-plaintext attack tracking how high-probability input XOR differences (<code className="font-mono text-body-sm">ΔP</code>) propagate to <code className="font-mono text-body-sm">ΔC</code>.
              </li>
              <li>
                <strong>Linear (Matsui):</strong> Known-plaintext attack finding high-probability linear approximations linking plaintext, ciphertext, and key bits.
              </li>
            </ul>
          </article>
        </div>

        <TopicDepthSlot subjectId="cs703a" topicId="1.7" readingMode={readingMode} />

        <ExamBlueprintAccordion
          title="7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 1 Strategy"
          intro="Maximize full marks on numerical & theoretical Cryptography questions with these 4 steps:"
          steps={[
            {
              heading: 'State Theorem / Cipher Formula First',
              detail: 'Write C = (P + k) mod 26, Feistel equations, or Extended Euclid recurrence cleanly at the top.',
            },
            {
              heading: 'Draw the Block Diagram',
              detail: 'Sketch the Feistel round (with ⊕ and F), DES 16-round flow, or AES 4-stage state grid.',
            },
            {
              heading: 'Show Step-by-Step Numerical Table',
              detail: 'For Extended Euclid, Hill, or Playfair numericals, show every iteration row and verify a·a⁻¹ ≡ 1 (mod m).',
            },
            {
              heading: 'Highlight Security Strength & Attack Resistance',
              detail: 'Conclude with key length, confusion/diffusion role, or why AES replaced DES/2DES.',
            },
          ]}
        />
      </section>
    </div>
  );
}
