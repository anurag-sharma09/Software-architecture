import type { TopicDepthContent } from '../syllabusData';

export const CRYPTO_DEPTH_U1_U2: Record<string, TopicDepthContent> = {
  '1.1': {
    topicId: '1.1',
    introduction: {
      definition:
        'Information Security rests on the CIA Triad (Confidentiality, Integrity, Availability) extended by Authentication and Non-Repudiation, systematically structured by ITU-T X.800 (OSI Security Architecture) into Security Attacks, Mechanisms, and Services.',
      importance:
        'Before choosing ciphers or protocols, engineers must classify what threat they are defending against (passive eavesdropping vs. active tampering) and what security service is required.',
      relevance:
        'Forms the baseline vocabulary of cybersecurity audits, HTTPS/TLS, banking compliance, and RGPV Unit 1 exams.',
    },
    detailedSections: [
      {
        heading: 'Passive vs. Active Attacks & X.800 Pillar Mapping',
        paragraphs: [
          'Passive Attacks (Release of Message Contents, Traffic Analysis) only observe packets without modifying data. Because they leave no tampered trace, they are hard to detect—so the primary defense is Prevention via encryption.',
          'Active Attacks (Masquerade, Replay, Modification of Messages, Denial of Service) alter streams or disrupt availability. Complete prevention is difficult, so defenses combine Detection (MACs, sequence numbers, IDS) and Recovery (backups, failover).',
        ],
      },
    ],
    examples: {
      beginner: 'Reading someone’s postcard in transit is a Passive Confidentiality attack; altering the bank check amount is an Active Integrity attack.',
      technical: 'An unencrypted hotel Wi-Fi attacker sniffing session cookies performs a Passive attack; injecting malicious DNS replies performs an Active Masquerade/Modification attack.',
    },
    comparisonTable: {
      title: 'Passive Attacks vs. Active Attacks',
      headers: ['Dimension', 'Passive Attacks', 'Active Attacks'],
      rows: [
        ['Behavior', 'Observe/monitor traffic only', 'Modify, forge, replay, or block packets'],
        ['Subtypes', 'Eavesdropping, Traffic Analysis', 'Masquerade, Replay, Modification, DoS'],
        ['Detection', 'Very difficult (no trace left)', 'Detectable via MACs, hashes, IDS logs'],
        ['Primary Defense', 'Prevention (Symmetric/TLS Encryption)', 'Detection + Recovery + Authentication'],
      ],
    },
    applications: ['Enterprise threat modeling', 'ISO 27001 / NIST security architecture reviews'],
    examPrep: {
      keyDefinitions: [
        'CIA Triad: Confidentiality (secrecy), Integrity (unaltered accuracy), Availability (authorized uptime).',
        'Non-Repudiation: Prevents sender or receiver from falsely denying a transmitted message.',
      ],
      pointsToRemember: ['Always link Passive → Prevention (Encryption) and Active → Detection + Recovery.'],
      shortQuestions: [{ q: 'Name the 5 X.800 Security Services.', a: 'Authentication, Access Control, Data Confidentiality, Data Integrity, and Non-Repudiation.' }],
      longQuestions: [
        {
          q: 'Explain the CIA Triad and X.800 Security Attacks, Mechanisms, and Services.',
          outline: ['Define CIA + Non-Repudiation', 'Draw CIA Triad & Passive vs Active diagram', 'Contrast Passive vs Active attacks table', 'List 5 X.800 Security Services'],
        },
      ],
      diagramToPractice: 'CIA Triad + X.800 Passive vs. Active Attacks Diagram',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 MAC, HMAC & CMAC' },
      { unitCode: 'U5', topicId: '5.5', label: '5.5 Security Case Studies' },
    ],
  },

  '1.2': {
    topicId: '1.2',
    introduction: {
      definition:
        'Modular Arithmetic (ℤₙ) operates over remainders `{0, 1, …, n−1}`, supported by Number Theory foundations—Divisibility, Prime & Coprime integers, Fermat’s Little Theorem, and Euler’s Totient Function φ(n).',
      importance:
        'Every asymmetric algorithm (RSA, Diffie-Hellman, ElGamal, DSA) and AES finite field arithmetic (GF(2⁸)) relies directly on modular arithmetic.',
      relevance:
        'Directly tested in RGPV Unit I Q1 (Fermat’s Little Theorem) and Unit II Q5 (Chinese Remainder Theorem).',
    },
    formula: {
      title: "Fermat's Little Theorem & Euler's Theorem",
      expression: `Fermat's Little Theorem:  a^(p-1) ≡ 1 (mod p)     [p prime, p ∤ a]
Euler's Totient (n=p·q):  φ(n) = (p - 1)(q - 1)
Euler's Theorem:          a^φ(n) ≡ 1 (mod n)     [gcd(a, n) = 1]`,
      variables: [
        { symbol: 'a ≡ b (mod n)', meaning: 'n divides (a − b); a and b leave identical remainders modulo n.' },
        { symbol: 'p, q', meaning: 'Distinct prime numbers.' },
        { symbol: 'φ(n)', meaning: 'Count of integers in [1, n−1] coprime to n (gcd = 1).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Modular Congruence & Ring ℤₙ Properties',
        paragraphs: [
          'Addition, subtraction, and multiplication preserve congruence: `(a + b) mod n = ((a mod n) + (b mod n)) mod n`. However, division requires multiplying by the modular multiplicative inverse `b⁻¹ mod n`, which exists ONLY when `gcd(b, n) = 1`.',
        ],
      },
    ],
    examples: {
      beginner: 'On a 12-hour analog clock (mod 12), 10:00 + 5 hours wraps cleanly to 3:00 because `(10 + 5) mod 12 = 3`.',
      technical: 'Computing `3¹⁰⁰ mod 7`: by Fermat’s Little Theorem `3⁶ ≡ 1 (mod 7)`, so `3¹⁰⁰ = (3⁶)¹⁶ × 3⁴ ≡ 1¹⁶ × 81 ≡ 4 (mod 7)`.',
      numerical: {
        problem: "Verify Fermat's Little Theorem for a = 2, p = 7 and compute φ(33).",
        steps: [
          'Check p = 7 is prime and 7 does not divide 2.',
          'Compute 2^(7−1) = 2^6 = 64.',
          'Divide 64 by 7: 64 = 9 × 7 + 1 ⇒ 64 mod 7 = 1 ≡ 1 (mod 7).',
          'For φ(33): 33 = 3 × 11 (both prime) ⇒ φ(33) = (3−1)(11−1) = 2 × 10 = 20.',
        ],
        finalMeaning: 'There are 20 integers less than 33 coprime to 33, and 2⁶ ≡ 1 (mod 7) confirms Fermat’s theorem.',
      },
    },
    applications: ['RSA key generation (`φ(n)`)', 'Fast modular exponentiation & primality testing'],
    examPrep: {
      keyDefinitions: ["Euler's Totient φ(n): Number of positive integers ≤ n that are relatively prime to n."],
      pointsToRemember: ['Always state the precondition `gcd(a, n) = 1` (or `p ∤ a`) before applying Euler/Fermat!'],
      shortQuestions: [{ q: 'Compute φ(15) and φ(13).', a: 'φ(15) = φ(3×5) = 2×4 = 8; φ(13) = 13 − 1 = 12 (prime).' }],
      longQuestions: [
        {
          q: "Describe Fermat's Little Theorem and Euler's Totient Theorem with examples.",
          pyqRef: 'Unit I Q1',
          outline: ['State modular congruence definition', "Write Fermat's Little Theorem & verify a=2, p=7", "Define φ(n) & Euler's Theorem", 'Show fast exponentiation numerical'],
        },
      ],
      diagramToPractice: 'Modular Clock Ring ℤₙ Visualization',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.3', label: '1.3 Extended Euclid' },
      { unitCode: 'U2', topicId: '2.3', label: '2.3 RSA Algorithm' },
    ],
  },

  '1.3': {
    topicId: '1.3',
    introduction: {
      definition:
        'The Euclidean Algorithm finds `gcd(m, a)` via repeated division remainders, while the Extended Euclidean Algorithm simultaneously computes integers `(s, t)` satisfying Bézout’s Identity `s·m + t·a = gcd(m, a)`—yielding the modular inverse `a⁻¹ mod m` whenever `gcd(m, a) = 1`.',
      importance:
        'Essential in RSA to compute private exponent `d = e⁻¹ mod φ(n)`, in Hill Cipher to invert the key matrix, and in AES to invert bytes in GF(2⁸).',
      relevance:
        'One of the highest-scoring numerical algorithms in RGPV Cryptography exams.',
    },
    workingMechanism: {
      title: 'Extended Euclidean Tabular Algorithm (Find a⁻¹ mod m)',
      steps: [
        { step: '1. Initialize', detail: 'Set `r₁ = m`, `r₂ = a`, `t₁ = 0`, `t₂ = 1`.' },
        { step: '2. Loop While r₂ > 0', detail: 'Compute quotient `q = floor(r₁ / r₂)`, remainder `r = r₁ − q·r₂`, and `t = t₁ − q·t₂`.' },
        { step: '3. Shift Variables', detail: 'Update `(r₁, r₂) ← (r₂, r)` and `(t₁, t₂) ← (t₂, t)`.' },
        { step: '4. Conclude', detail: 'When `r₂ = 0`, `gcd = r₁`. If `r₁ = 1`, inverse is `t₁ mod m` (add `m` if negative).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Why Modular Inverse Existence Requires Coprimality',
        paragraphs: [
          'If `gcd(a, m) > 1`, every linear combination `t·a + s·m` is a multiple of that gcd and can never equal 1—meaning `a` has NO multiplicative inverse modulo `m` (e.g., 4 has no inverse mod 12 because `gcd(4, 12) = 4`).',
        ],
      },
    ],
    examples: {
      beginner: 'Solving `3 · d ≡ 1 (mod 10)` asks: "What multiple of 3 ends in 1?" Clearly `3 × 7 = 21 ≡ 1 (mod 10)`, so `3⁻¹ mod 10 = 7`.',
      technical: 'RSA key generation uses Extended Euclid on `φ(n) = 120` and `e = 7` to derive private key `d = 103` in just 4 divisions.',
      numerical: {
        problem: 'Find the multiplicative inverse of 17 modulo 43 using the Extended Euclidean Algorithm.',
        steps: [
          'Init: r1 = 43, r2 = 17, t1 = 0, t2 = 1',
          'Iter 1: q = floor(43/17) = 2, r = 43 − 2(17) = 9, t = 0 − 2(1) = −2',
          'Iter 2: q = floor(17/9) = 1, r = 17 − 1(9) = 8, t = 1 − 1(−2) = 3',
          'Iter 3: q = floor(9/8) = 1, r = 9 − 1(8) = 1, t = −2 − 1(3) = −5',
          'Iter 4: q = floor(8/1) = 8, r = 0, next r1 = 1, t1 = −5',
          'Wrap positive: (−5 + 43) mod 43 = 38. Verify: 17 × 38 = 646 = 15 × 43 + 1 ≡ 1 (mod 43).',
        ],
        finalMeaning: '17⁻¹ mod 43 = 38.',
      },
    },
    applications: ['Computing RSA private exponent `d`', 'Inverting Hill Cipher matrices mod 26'],
    examPrep: {
      keyDefinitions: ['Modular Multiplicative Inverse: Integer x such that a·x ≡ 1 (mod m), existing iff gcd(a, m) = 1.'],
      pointsToRemember: ['Always write the verification line `a × a⁻¹ mod m = 1` at the end of every numerical!'],
      shortQuestions: [{ q: 'Does `6⁻¹ mod 26` exist?', a: 'No, because `gcd(6, 26) = 2 ≠ 1`.' }],
      longQuestions: [
        {
          q: 'Write the Extended Euclidean Algorithm and find 17⁻¹ mod 43 step by step.',
          outline: ['State gcd condition & initialization', 'Draw tabular columns (q, r1, r2, r, t1, t2, t)', 'Show all 4 iterations & negative wrap-around', 'Verify 17 × 38 ≡ 1 (mod 43)'],
        },
      ],
      practiceProblem: 'Find 11⁻¹ mod 26 using Extended Euclid (Answer: 19).',
      diagramToPractice: 'Extended Euclid Iteration Flowchart (4 Boxes)',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.2', label: '1.2 Number Theory & Mod' },
      { unitCode: 'U2', topicId: '2.3', label: '2.3 RSA Algorithm' },
    ],
  },

  '1.4': {
    topicId: '1.4',
    introduction: {
      definition:
        'Classical Substitution Ciphers replace each plaintext letter or group of letters with other symbols while preserving position order—spanning Monoalphabetic (Caesar, General Substitution), Digraphic (Playfair), Polygraphic Matrix (Hill), and Polyalphabetic (Vigenère).',
      importance:
        'Reveals why naive substitution fails against statistical frequency analysis and introduces polygraphic/polyalphabetic diffusion concepts.',
      relevance:
        'Classic RGPV numericals and cryptanalysis questions (Unit I Q2).',
    },
    formula: {
      title: 'Caesar, Hill & Vigenère Equations (A=0 … Z=25)',
      expression: `Caesar:   C = (P + k) mod 26,          P = (C - k) mod 26
Hill:     C = K · P (mod 26),          P = K⁻¹ · C (mod 26)   [gcd(det(K), 26) = 1]
Vigenère: C_i = (P_i + K_{i mod m}) mod 26`,
      variables: [
        { symbol: 'P, C', meaning: 'Plaintext and ciphertext letter indices in [0..25].' },
        { symbol: 'K', meaning: 'Scalar shift k (Caesar), m×m matrix (Hill), or keyword array (Vigenère).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Frequency Analysis & Polyalphabetic Defense',
        paragraphs: [
          'Caesar (25 keys) falls to brute force in seconds; general monoalphabetic substitution (26! keys) still leaks English letter frequencies (E ~12.7%, T ~9%, A ~8%, O ~7.5%) and digraphs (TH, HE).',
          'Playfair encrypts pairs of letters on a 5×5 keyword matrix (combining I/J) to flatten single-letter statistics. Hill multiplies blocks by an invertible matrix mod 26 (mixing letters). Vigenère uses a repeating keyword so the same plaintext letter maps to multiple ciphertext letters.',
        ],
      },
    ],
    examples: {
      beginner: 'Caesar with key k = 3 turns `"CAT"` (2, 0, 19) into `"FDW"` (5, 3, 22).',
      technical: 'Hill Cipher with 2×2 key `[[3, 3], [2, 5]]` has determinant `15 − 6 = 9`; since `gcd(9, 26) = 1`, the matrix is invertible modulo 26.',
      numerical: {
        problem: 'Encrypt `"RGPV"` with Vigenère key `"KEY"` (K=10, E=4, Y=24).',
        steps: [
          'Map letters: R=17, G=6, P=15, V=21; Key repeats: K=10, E=4, Y=24, K=10',
          'C0 = (17 + 10) mod 26 = 27 mod 26 = 1 (B)',
          'C1 = (6 + 4) mod 26 = 10 (K)',
          'C2 = (15 + 24) mod 26 = 39 mod 26 = 13 (N)',
          'C3 = (21 + 10) mod 26 = 31 mod 26 = 5 (F)',
        ],
        finalMeaning: 'Ciphertext is "BKNF".',
      },
    },
    comparisonTable: {
      title: 'Classical Substitution Ciphers Compared',
      headers: ['Cipher', 'Type', 'Key', 'Primary Weakness'],
      rows: [
        ['Caesar', 'Monoalphabetic shift', 'k ∈ [1..25]', 'Only 25 keys (trivial brute force)'],
        ['Monoalphabetic', '1-to-1 permutation', '26! mappings', 'Single-letter frequency analysis'],
        ['Playfair', 'Digraph 5×5 grid', 'Keyword 5×5 table', 'Digraph frequency leakage'],
        ['Hill', 'Linear matrix block', 'm×m matrix mod 26', 'Known-plaintext linear algebra break'],
        ['Vigenère', 'Polyalphabetic shift', 'Keyword length m', 'Kasiski / Index of Coincidence finds m'],
      ],
    },
    applications: ['Teaching cryptanalysis & confusion principles', 'Historical military communications'],
    examPrep: {
      keyDefinitions: ['Cryptanalysis: Study of breaking ciphers to recover plaintext or keys without possessing the secret key.'],
      pointsToRemember: ['Walk through all 5 frequency-analysis steps on monoalphabetic substitution (Unit I Q2).'],
      shortQuestions: [{ q: 'What are the 3 Playfair encryption rules?', a: 'Same row → shift right; same column → shift down; rectangle → swap column corners (insert X between duplicate letters).' }],
      longQuestions: [
        {
          q: 'Define cryptanalysis and explain frequency-analysis cryptanalysis on substitution ciphers.',
          pyqRef: 'Unit I Q2',
          outline: ['Define cryptanalysis vs cryptography', 'List 5 steps of frequency analysis (count, match E/T/A/O, digraphs TH/HE, map, refine)', 'Explain Playfair/Hill/Vigenère improvements'],
        },
      ],
      diagramToPractice: 'Playfair 5×5 Keyword Grid + Rectangle Corner Swap',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.5', label: '1.5 Transposition & Stego' },
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Block Ciphers & Feistel' },
    ],
  },

  '1.5': {
    topicId: '1.5',
    introduction: {
      definition:
        'Transposition ciphers permute plaintext character positions without altering symbols (Rail Fence, Columnar), Vernam/One-Time Pad achieves unbreakable secrecy via random single-use keys, Rotor Machines chain rotating substitution disks, and Steganography hides the very existence of a secret message.',
      importance:
        'Separates permutation (diffusion) from substitution (confusion) and clarifies Cryptography vs. Steganography.',
      relevance:
        'Tested in RGPV Unit I and Unit V Q2 ("What is steganography? Explain different types").',
    },
    detailedSections: [
      {
        heading: 'Vernam One-Time Pad vs. Steganography',
        paragraphs: [
          'In the Vernam Cipher / One-Time Pad (OTP), `Cᵢ = Pᵢ ⊕ Kᵢ`. Claude Shannon proved OTP achieves Perfect Secrecy if and only if the key is truly random, at least as long as the plaintext, and NEVER reused.',
          'Steganography embeds secret payloads inside harmless cover carriers—Image (Least Significant Bit pixel tweaking), Audio, Video, Text, and Network Protocol headers—without arousing suspicion. Detecting hidden payloads is called Steganalysis.',
        ],
      },
    ],
    examples: {
      beginner: 'Rail Fence depth 2 on `"HELLO"` writes `H L O` on top rail and `E L` on bottom rail → `"HLOEL"`.',
      technical: 'LSB Image Steganography replaces the 8th bit of RGB pixel bytes in a 24-bit PNG (`11010110 → 11010111`), invisible to human eyes.',
    },
    comparisonTable: {
      title: 'Cryptography vs. Steganography',
      headers: ['Dimension', 'Cryptography', 'Steganography'],
      rows: [
        ['Core Goal', 'Hide message MEANING (scrambles content)', 'Hide message EXISTENCE inside cover media'],
        ['Visibility', 'Ciphertext looks visibly encrypted', 'Cover image/audio looks totally normal'],
        ['Detection/Break', 'Cryptanalysis', 'Steganalysis'],
        ['Best Practice', 'Combine both (encrypt first, then embed)', 'Never rely on steganography alone'],
      ],
    },
    applications: ['Digital copyright watermarking (Steganography)', 'Diplomatic One-Time Pad channels'],
    examPrep: {
      keyDefinitions: ['Steganography: Art and science of concealing the existence of a secret message inside an ordinary cover carrier.'],
      pointsToRemember: ['Name all 5 steganography types: Image, Audio, Video, Text, Network/Protocol.'],
      shortQuestions: [{ q: 'Why does reusing a One-Time Pad break security?', a: 'XORing two ciphertexts `C1 ⊕ C2 = P1 ⊕ P2` cancels the key completely, enabling crib-dragging.' }],
      longQuestions: [
        {
          q: 'What is steganography? Explain its types and contrast it with cryptography.',
          pyqRef: 'Unit V Q2',
          outline: ['Define Steganography & Stego-key', 'List 5 types (Image, Audio, Video, Text, Protocol)', 'Explain LSB embedding intuition & Steganalysis', 'Include Cryptography vs Steganography table'],
        },
      ],
      diagramToPractice: 'Secret Message + Cover Image + Stego-Key → Stego-Image',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.4', label: '1.4 Substitution Ciphers' },
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Block Ciphers & Feistel' },
    ],
  },

  '1.6': {
    topicId: '1.6',
    introduction: {
      definition:
        'Symmetric Block Ciphers encrypt fixed-size plaintext blocks (e.g., 64 or 128 bits) via repeated Confusion and Diffusion rounds; the Feistel Structure achieves invertible encryption using ANY round function F by XORing only half the block per round.',
      importance:
        'Allows encryption and decryption to share the exact same hardware/software circuit simply by reversing round subkey order!',
      relevance:
        'Forms the structural blueprint of DES, 3DES, Blowfish, and CAST-128.',
    },
    formula: {
      title: 'Feistel Encryption & Decryption Equations',
      expression: `Encryption Round i:   L_i = R_{i-1},    R_i = L_{i-1} ⊕ F(R_{i-1}, K_i)
Decryption Inverse:   R_{i-1} = L_i,    L_{i-1} = R_i ⊕ F(L_i, K_i)`,
      variables: [
        { symbol: 'L_i, R_i', meaning: 'Left and Right w-bit halves after round i.' },
        { symbol: 'F(R, K_i)', meaning: 'Non-linear round function (need NOT be invertible!).' },
        { symbol: 'K_i', meaning: 'Round subkey derived from master key schedule (reversed during decryption).' },
      ],
    },
    detailedSections: [
      {
        heading: "Shannon's Confusion & Diffusion + Feistel Design Parameters",
        paragraphs: [
          'Claude Shannon defined Confusion (making relationship between key and ciphertext as complex as possible via non-linear S-boxes) and Diffusion (spreading every plaintext bit across many ciphertext bits via permutations).',
          'Feistel security depends on Block Size (larger resists dictionary attacks), Key Size (larger resists brute force), Number of Rounds (more rounds defeat differential/linear attacks), Subkey Generation complexity, and Round Function F non-linearity.',
        ],
      },
    ],
    examples: {
      beginner: 'Even if `F(R, K)` is a one-way blender you cannot reverse, XOR cancels itself (`A ⊕ B ⊕ B = A`) so keeping `R` untouched as `L_next` lets the receiver compute the exact same `F` and recover `L`!',
      technical: 'Suppose `L0 = 1010`, `R0 = 1100`, and `F(1100, K1) = 0111`. Encryption gives `L1 = 1100`, `R1 = 1010 ⊕ 0111 = 1101`. Decryption computes `L0 = 1101 ⊕ F(1100, K1) = 1101 ⊕ 0111 = 1010`!',
    },
    applications: ['DES & Triple DES hardware cores', 'Blowfish & Twofish symmetric ciphers'],
    examPrep: {
      keyDefinitions: [
        'Confusion: Obscuring statistical link between secret key and ciphertext.',
        'Diffusion: Dissipating plaintext redundancy across the entire ciphertext block.',
      ],
      pointsToRemember: ['Explicitly note that round function F in a Feistel network does NOT need to be invertible!'],
      shortQuestions: [{ q: 'Why does Feistel decryption reverse round keys `K_n … K_1`?', a: 'Because each round modifies only one half via self-inverting XOR with `F(otherHalf, K_i)`.' }],
      longQuestions: [
        {
          q: 'Explain Shannon’s Confusion/Diffusion and the Feistel Cipher structure with equations.',
          outline: ['Define Block Cipher vs Stream Cipher', 'Explain Confusion & Diffusion', 'Draw Feistel round diagram with L, R, F, K_i, XOR & swap', 'Prove why decryption works with reversed keys'],
        },
      ],
      diagramToPractice: 'Feistel Cipher Round Diagram (L, R, F(R, Kᵢ), ⊕, Cross-Swap)',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.7', label: '1.7 DES, 3DES & AES' },
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Block Cipher Modes' },
    ],
  },

  '1.7': {
    topicId: '1.7',
    introduction: {
      definition:
        'DES (64-bit block, 56-bit key, 16 Feistel rounds) and Triple DES (3DES) were foundational symmetric standards replaced by AES (Rijndael SPN: 128-bit block, 128/192/256-bit keys, 10/12/14 rounds) to defeat brute force, Meet-in-the-Middle, Differential, and Linear cryptanalysis.',
      importance:
        'Heavily tested across RGPV Unit I Q3 & Q6 (DES & S-box, DES Key Schedule), Unit II Q4 (AES structure), and Extra Q3 (3DES).',
      relevance:
        'AES-128 and AES-256 power TLS 1.3, WPA2 Wi-Fi, disk encryption, and government/banking data.',
    },
    detailedSections: [
      {
        heading: 'DES Internals, Key Schedule & S-Box Role',
        paragraphs: [
          'DES applies Initial Permutation (IP), splits into 32-bit `L0, R0`, runs 16 rounds (`E-box 32→48 bits`, XOR with 48-bit `Ki`, 8 non-linear S-boxes `48→32 bits`, P-box permutation, XOR with `Li-1`, swap), and finishes with `IP⁻¹`. S-boxes provide the ONLY non-linear confusion in DES—without them, DES would collapse to a trivial linear system.',
          'DES Key Generation drops 8 parity bits from the 64-bit key via PC-1 (leaving 56 bits in `C0, D0`), applies 1- or 2-bit circular left shifts per round, and compresses to 48 bits via PC-2.',
        ],
      },
      {
        heading: 'AES 4-Stage Rounds & Cryptanalysis Defenses',
        paragraphs: [
          'Unlike Feistel DES, AES operates on the entire 4×4 byte State matrix per round using Substitution-Permutation Network (SPN) layers: (1) SubBytes (non-linear GF(2⁸) S-box), (2) ShiftRows (cyclic row shifts), (3) MixColumns (matrix mixing—omitted in final round), and (4) AddRoundKey. Why not 2DES? Meet-in-the-Middle attacks break 2DES in `2⁵⁷` work instead of `2¹¹²`, so 3DES uses EDE (`E(K3, D(K2, E(K1, P)))`).',
        ],
      },
    ],
    examples: {
      beginner: 'DES processes half a block per round (16 rounds); AES transforms all 16 state bytes simultaneously in 10–14 ultra-fast rounds.',
      technical: 'AES-128 executes: Initial AddRoundKey → 9 full rounds (SubBytes, ShiftRows, MixColumns, AddRoundKey) → 1 final round without MixColumns.',
    },
    comparisonTable: {
      title: 'DES vs. Triple DES (3DES) vs. AES',
      headers: ['Property', 'DES', '3DES (EDE)', 'AES (Rijndael)'],
      rows: [
        ['Structure', 'Feistel Network', 'Feistel (3× DES)', 'Substitution-Permutation (SPN)'],
        ['Block Size', '64 bits', '64 bits', '128 bits (4×4 bytes)'],
        ['Key Size', '56 bits (+8 parity)', '112 or 168 bits', '128 / 192 / 256 bits'],
        ['Rounds', '16', '48', '10 / 12 / 14'],
        ['Status', 'Broken (brute force)', 'Legacy / deprecated', 'Global modern standard'],
      ],
    },
    applications: ['HTTPS/TLS 1.3 bulk encryption (AES-GCM)', 'Full-disk encryption (BitLocker / FileVault) & WPA2'],
    examPrep: {
      keyDefinitions: [
        'S-Box in DES: Non-linear lookup table compressing 6 bits to 4 bits to provide confusion against linear cryptanalysis.',
        'Meet-in-the-Middle Attack: Chosen/known-plaintext attack breaking Double DES in O(2⁵⁷) instead of O(2¹¹²).',
      ],
      pointsToRemember: ['Know all 6 steps of DES Key Generation (PC-1 → C0/D0 → Left Shifts → PC-2).', 'Remember AES final round omits MixColumns!'],
      shortQuestions: [{ q: 'Explain Differential vs. Linear Cryptanalysis.', a: 'Differential (Biham & Shamir) tracks XOR input differences `ΔP → ΔC` (chosen-plaintext); Linear (Matsui) finds linear bit approximations (known-plaintext).' }],
      longQuestions: [
        {
          q: 'Illustrate DES algorithm, S-box importance, DES key generation, and AES structure.',
          pyqRef: 'Unit I Q3, Q6 · Unit II Q4 · Extra Q3',
          outline: ['Draw DES 16-round flow & explain IP/E/S-box/P/IP⁻¹', 'Explain why S-boxes prevent linear break', 'List 6-step DES PC-1/PC-2 key schedule', 'Explain AES 4×4 state & 4 round steps'],
        },
      ],
      diagramToPractice: 'DES 16-Round Flow & AES 4-Stage Round Diagram',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.6', label: '1.6 Block Ciphers & Feistel' },
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Block Cipher Modes' },
    ],
  },

  '2.1': {
    topicId: '2.1',
    introduction: {
      definition:
        'Block Cipher Modes of Operation—ECB, CBC, CFB, OFB, and CTR—define how a fixed-block cipher like AES securely encrypts arbitrary-length messages.',
      importance:
        'Using raw ECB leaks visual/structural patterns in multi-block data; proper chaining or counter modes guarantee semantic security.',
      relevance:
        'Directly tested in RGPV Unit I Q4 (CFB stream conversion) and essential to TLS/VPN cipher suites.',
    },
    detailedSections: [
      {
        heading: 'How Each Mode Operates & Propagates Errors',
        paragraphs: [
          'ECB encrypts each block independently (`Cᵢ = E_K(Pᵢ)`), leaking identical blocks. CBC XORs plaintext with the previous ciphertext block (`Cᵢ = E_K(Pᵢ ⊕ Cᵢ₋₁)`, using random `IV` as `C₀`), hiding patterns cleanly.',
          'CFB and OFB turn a block cipher into a stream cipher: CFB encrypts previous ciphertext (or IV) and XORs s bits with plaintext; OFB feeds the cipher output directly back so bit errors never propagate across blocks. CTR encrypts `Nonce || Counterᵢ` and XORs with `Pᵢ`, allowing 100% parallel encryption & decryption with zero padding.',
        ],
      },
    ],
    examples: {
      beginner: 'Encrypting the famous Linux Tux penguin BMP image in ECB mode still leaves the penguin silhouette visible; CBC/CTR turns it into unrecognizable static noise.',
      technical: 'Modern TLS 1.3 and IPsec use AES-CTR combined with Galois authentication (AES-GCM) for multi-Gbps hardware parallelization.',
    },
    comparisonTable: {
      title: 'Block Cipher Modes Comparison',
      headers: ['Mode', 'Needs IV/Nonce?', 'Parallel Encrypt?', 'Parallel Decrypt?', 'Stream Capable?'],
      rows: [
        ['ECB', 'No', 'Yes', 'Yes', 'No (leaks patterns!)'],
        ['CBC', 'Yes (Random IV)', 'No (sequential)', 'Yes', 'No (needs padding)'],
        ['CFB', 'Yes (IV)', 'No', 'Yes', 'Yes (s-bit segments)'],
        ['OFB', 'Yes (IV)', 'No', 'No (keystream precomputable)', 'Yes (no bit error spread)'],
        ['CTR', 'Yes (Unique Nonce)', 'Yes', 'Yes', 'Yes (random access)'],
      ],
    },
    applications: ['AES-GCM (CTR-based) in HTTPS/TLS', 'Disk sector encryption (XTS/CBC)'],
    examPrep: {
      keyDefinitions: ['IV (Initialisation Vector): Non-secret random starting block ensuring identical plaintexts encrypt to different ciphertexts.'],
      pointsToRemember: ['Note that in CFB, OFB, and CTR, BOTH encryption AND decryption invoke the block-cipher ENCRYPT function `E_K`!'],
      shortQuestions: [{ q: 'How does CFB convert a block cipher into a stream cipher?', a: 'It encrypts the previous ciphertext/IV with `E_K` to produce a keystream segment XORed with plaintext segments (Unit I Q4).' }],
      longQuestions: [
        {
          q: 'Explain ECB, CBC, CFB, OFB, and CTR block cipher modes with diagrams and comparisons.',
          pyqRef: 'Unit I Q4',
          outline: ['Define why modes are needed', 'Write equations for all 5 modes', 'Draw CBC & CTR block diagrams', 'Include 5-mode comparison table'],
        },
      ],
      diagramToPractice: 'CBC Chaining vs. CTR Counter Mode Block Diagrams',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.7', label: '1.7 DES, 3DES & AES' },
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
    ],
  },

  '2.2': {
    topicId: '2.2',
    introduction: {
      definition:
        'Public-Key (Asymmetric) Cryptography uses mathematically linked key pairs—a freely shared Public Key `PU` and a secret Private Key `PR`—built on Trapdoor One-Way Functions.',
      importance:
        'Eliminates the quadratic key-distribution problem of symmetric cryptography (n(n−1)/2 keys) and makes public Digital Signatures possible.',
      relevance:
        'Underpins HTTPS certificates, SSH keys, software code signing, and cryptocurrencies.',
    },
    detailedSections: [
      {
        heading: 'Confidentiality Mode vs. Authentication/Signature Mode',
        paragraphs: [
          'For Confidentiality: Alice encrypts with Bob’s Public Key `PU_B`; only Bob holds `PR_B` to decrypt. For Authentication & Integrity: Alice encrypts/signs with her own Private Key `PR_A`; anyone can verify using `PU_A` that only Alice could have produced it.',
          'Both modes can be combined (`E(PU_B, E(PR_A, M))`), though in practice hybrid encryption uses RSA/ECDH to wrap a fast AES session key.',
        ],
      },
    ],
    examples: {
      beginner: 'A public mailbox slot lets anyone drop letters inside (Public Key), while only the owner holding the mailbox key (Private Key) can unlock and read them.',
      technical: 'With 1,000 users, symmetric crypto requires 499,500 pairwise keys, whereas public-key crypto needs just 1,000 key pairs.',
    },
    comparisonTable: {
      title: 'Symmetric vs. Asymmetric (Public-Key) Cryptography',
      headers: ['Dimension', 'Symmetric (AES / DES)', 'Asymmetric (RSA / ECC)'],
      rows: [
        ['Keys Used', 'Same shared secret key K', 'Public Key PU + Private Key PR'],
        ['Speed', 'Very fast (~1000× faster)', 'Slow (modular exponentiation / curve math)'],
        ['Key Distribution', 'Hard (needs secure channel)', 'Easy (PU is public; verified by CA)'],
        ['Non-Repudiation', 'No (both share K)', 'Yes (only owner holds PR)'],
      ],
    },
    applications: ['HTTPS key establishment', 'Git SSH commits & software package signing'],
    examPrep: {
      keyDefinitions: ['Trapdoor One-Way Function: Function easy to compute forward, infeasible to invert unless a secret trapdoor (private key) is known.'],
      pointsToRemember: ['State clearly how Confidentiality (`PU_B → PR_B`) differs from Authentication (`PR_A → PU_A`).'],
      shortQuestions: [{ q: 'Why don’t we encrypt large files directly with RSA?', a: 'RSA is ~1,000× slower than AES and limited by modulus block size; instead, RSA wraps a random AES session key.' }],
      longQuestions: [
        {
          q: 'Explain principles of public-key cryptosystems and compare them with symmetric cryptography.',
          outline: ['Define Public/Private keys & Trapdoor functions', 'Illustrate Confidentiality vs Authentication diagrams', 'Include Symmetric vs Asymmetric comparison table'],
        },
      ],
      diagramToPractice: 'Public-Key Confidentiality vs. Authentication Block Flow',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.3', label: '2.3 RSA Algorithm' },
      { unitCode: 'U3', topicId: '3.3', label: '3.3 Public-Key Distribution' },
    ],
  },

  '2.3': {
    topicId: '2.3',
    introduction: {
      definition:
        'RSA (Rivest–Shamir–Adleman, 1977) is the most widely studied public-key algorithm for encryption and digital signatures, resting on the computational hardness of factoring large semiprimes `n = p · q`.',
      importance:
        'Guaranteed RGPV numerical + theory question in Unit II (Q2).',
      relevance:
        'Used in X.509 SSL/TLS certificates, PGP email wrapping, JWT signing (`RS256`), and SSH keys.',
    },
    detailedSections: [
      {
        heading: 'Mathematical Proof via Euler’s Totient Theorem',
        paragraphs: [
          'RSA security separates modulus generation (easy multiplication `n = p · q`) from private-key recovery (hard integer factorization of `n`). Without knowing `p` and `q`, computing `φ(n) = (p − 1)(q − 1)` and hence `d = e⁻¹ mod φ(n)` is infeasible for 2048-bit keys.',
          'Correctness follows from Euler’s theorem: because `e·d ≡ 1 (mod φ(n))`, we can write `e·d = 1 + k·φ(n)`, so `(Mᵉ)ᵈ ≡ M^(1 + k·φ(n)) ≡ M · (M^φ(n))^k ≡ M · 1^k ≡ M (mod n)` whenever `gcd(M, n) = 1` (and by CRT for all `0 ≤ M < n`).',
        ],
        bullets: [
          { lead: 'Trapdoor Function', text: 'Modular exponentiation `Mᵉ mod n` is fast via square-and-multiply, while extracting the e-th root mod `n` requires factoring `n`.' },
          { lead: 'Digital Signatures vs Encryption', text: 'Encryption uses recipient public key `(e, n)`; signing uses sender private key `(d, n)`.' },
          { lead: 'Padding Requirement', text: 'Real-world RSA must use OAEP for encryption and PSS for signatures to achieve IND-CCA2 security.' },
        ],
      },
    ],
    workingMechanism: {
      title: 'RSA Key Generation, Encryption & Decryption',
      steps: [
        { step: '1. Select Primes & Modulus', detail: 'Pick two large primes `p, q`; compute `n = p·q` and `φ(n) = (p−1)(q−1)`.' },
        { step: '2. Choose Public Exponent e', detail: 'Select `1 < e < φ(n)` such that `gcd(e, φ(n)) = 1`.' },
        { step: '3. Compute Private Exponent d', detail: 'Find `d = e⁻¹ mod φ(n)` via Extended Euclid so `e·d ≡ 1 (mod φ(n))`.' },
        { step: '4. Encrypt & Decrypt', detail: 'Publish `PU = (e, n)`, keep `PR = (d, n)` secret. Encrypt `C = Mᵉ mod n`; Decrypt `M = Cᵈ mod n`.' },
      ],
    },
    examples: {
      beginner: 'Multiply two giant primes `p·q` in a microsecond (`n`), publish `e` & `n`, and let Euler’s Theorem guarantee only `d` reverses `Mᵉ mod n`.',
      technical: 'Production RSA uses 2048-bit or 4096-bit `n` with OAEP randomized padding (preventing deterministic textbook RSA attacks).',
      numerical: {
        problem: 'Solve RSA for p = 3, q = 11, e = 3, Plaintext M = 4 (RGPV PYQ Unit II Q2).',
        steps: [
          'n = p × q = 3 × 11 = 33; φ(n) = (3−1)(11−1) = 2 × 10 = 20',
          'Check gcd(e=3, 20) = 1. Solve 3·d ≡ 1 (mod 20) ⇒ d = 7 (since 3×7 = 21 ≡ 1 mod 20)',
          'Public Key = (3, 33), Private Key = (7, 33)',
          'Encrypt: C = 4³ mod 33 = 64 mod 33 = 31',
          'Decrypt: M = 31⁷ mod 33 = (−2)⁷ mod 33 = −128 mod 33 = 4',
        ],
        finalMeaning: 'Ciphertext C = 31 and decryption recovers exact plaintext M = 4.',
      },
    },
    applications: ['X.509 SSL/TLS server signatures', 'PGP & S/MIME session-key encryption'],
    examPrep: {
      keyDefinitions: ['RSA: Asymmetric cryptosystem whose security relies on the integer factorization problem for `n = p·q`.'],
      pointsToRemember: ['Show every step: p, q, n, φ(n), e, d, C, and M verification.'],
      shortQuestions: [{ q: 'Why does `(Mᵉ)ᵈ ≡ M (mod n)` hold in RSA?', a: 'Because `e·d = 1 + k·φ(n)`, and by Euler’s Theorem `M^(k·φ(n)+1) ≡ M (mod n)`.' }],
      longQuestions: [
        {
          q: 'Explain RSA algorithm with key generation, encryption, and decryption example.',
          pyqRef: 'Unit II Q2',
          outline: ['Write 4-step RSA Key Generation', 'Write C=Mᵉ mod n and M=Cᵈ mod n', 'Draw KeyGen→Encrypt→Decrypt diagram', 'Solve worked example (p=3,q=11 or p=11,q=13)'],
        },
      ],
      practiceProblem: 'Perform RSA with p = 7, q = 11, e = 17, M = 8 (Answer: n=77, φ=60, d=53, C=57).',
      diagramToPractice: 'RSA KeyGen → Public Encrypt → Private Decrypt Pipeline',
    },
    relatedTopics: [
      { unitCode: 'U1', topicId: '1.3', label: '1.3 Extended Euclid' },
      { unitCode: 'U2', topicId: '2.4', label: '2.4 Diffie-Hellman & MITM' },
    ],
  },

  '2.4': {
    topicId: '2.4',
    introduction: {
      definition:
        'Diffie-Hellman Key Exchange (1976) enables two parties with no prior shared secret to agree on an identical symmetric key over an insecure public channel, relying on the hardness of the Discrete Logarithm Problem.',
      importance:
        'Tested in BOTH Unit II Q1 AND Unit III Q4 of the RGPV PYQ paper—with worked numericals!',
      relevance:
        'Modern authenticated Ephemeral Diffie-Hellman (ECDHE) gives TLS 1.3 Perfect Forward Secrecy.',
    },
    formula: {
      title: 'Diffie-Hellman Public & Shared Key Equations',
      expression: `Alice sends: Y_A = g^a mod p        Bob sends: Y_B = g^b mod p
Shared Key:  K = (Y_B)^a mod p = (Y_A)^b mod p = g^(ab) mod p`,
      variables: [
        { symbol: 'p, g', meaning: 'Publicly shared large prime p and primitive root generator g.' },
        { symbol: 'a, b', meaning: 'Secret private random integers chosen by Alice and Bob.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Man-in-the-Middle (MITM) Attack on Unauthenticated DH',
        paragraphs: [
          'Because plain Diffie-Hellman does not authenticate `Y_A` or `Y_B`, an active attacker Darth sitting between Alice and Bob intercepts `Y_A`, sends his own `Y_D` to Bob and Alice, and establishes two separate keys: `K1` with Alice and `K2` with Bob—decrypting, reading, and re-encrypting all traffic silently. Authentication via X.509/Digital Signatures prevents MITM.',
        ],
      },
    ],
    examples: {
      beginner: 'Color-mixing analogy: both mix public yellow paint with secret colors, swap mixtures publicly, and add their own secret color again to get the exact same final shade.',
      technical: 'TLS 1.3 uses ECDHE signed by the server’s RSA/ECDSA certificate so MITM attackers cannot forge public parameters.',
      numerical: {
        problem: 'Given a = 5, q = 11, XA = 2, XB = 3, find YA, YB and shared key K (RGPV PYQ Unit III Q4).',
        steps: [
          'YA = 5^2 mod 11 = 25 mod 11 = 3',
          'YB = 5^3 mod 11 = 125 mod 11 = 4',
          'Shared Key (Alice) = YB^XA mod 11 = 4^2 mod 11 = 16 mod 11 = 5',
          'Check (Bob) = YA^XB mod 11 = 3^3 mod 11 = 27 mod 11 = 5',
        ],
        finalMeaning: 'Alice sends YA = 3, Bob sends YB = 4, and both derive identical shared secret K = 5.',
      },
    },
    applications: ['HTTPS TLS 1.3 ECDHE key agreement', 'SSH & IPsec IKE session establishment'],
    examPrep: {
      keyDefinitions: ['Discrete Logarithm Problem: Given g, p, and g^x mod p, finding secret exponent x is computationally infeasible for large primes.'],
      pointsToRemember: ['Always verify K from BOTH Alice and Bob sides in numericals, and explicitly mention MITM vulnerability!'],
      shortQuestions: [{ q: 'How do you stop MITM on Diffie-Hellman?', a: 'Authenticate public values Y_A and Y_B using digital signatures or X.509 certificates.' }],
      longQuestions: [
        {
          q: 'Explain Diffie-Hellman key exchange with numerical example and Man-in-the-Middle attack.',
          pyqRef: 'Unit II Q1 · Unit III Q4',
          outline: ['Write DH equations', 'Draw Alice ↔ Bob exchange + Darth MITM diagram', 'Solve numerical (p=23,g=5 or q=11,a=5)', 'Explain signature-based MITM defense'],
        },
      ],
      diagramToPractice: 'Alice ↔ Darth (MITM) ↔ Bob Key Interception Diagram',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.3', label: '2.3 RSA Algorithm' },
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
    ],
  },

  '2.5': {
    topicId: '2.5',
    introduction: {
      definition:
        'The ElGamal Cryptosystem (1985) is a public-key encryption and signature scheme whose security derives from the Discrete Logarithm Problem, producing randomized ciphertexts `(C₁, C₂)` for every encryption.',
      importance:
        'Unlike textbook RSA, encrypting the exact same message twice with ElGamal yields completely different ciphertexts thanks to a fresh ephemeral secret `k`.',
      relevance:
        'Forms the basis of the Digital Signature Algorithm (DSA/DSS) and GNU Privacy Guard (GPG) ElGamal keys.',
    },
    formula: {
      title: 'ElGamal Encryption & Decryption Equations',
      expression: `Public Key: (q, α, Y_A) where Y_A = α^{X_A} mod q,   Private Key: X_A
Encrypt M:  Pick random k ∈ [1..q-1] → C_1 = α^k mod q,  K = (Y_A)^k mod q,  C_2 = (K · M) mod q
Decrypt:    K = (C_1)^{X_A} mod q,     M = (C_2 · K⁻¹) mod q`,
      variables: [
        { symbol: 'q, α', meaning: 'Large prime q and primitive root α.' },
        { symbol: 'k', meaning: 'Fresh per-message secret random integer (NEVER reuse k!).' },
        { symbol: '(C₁, C₂)', meaning: 'Ciphertext pair (2× message expansion).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Probabilistic Encryption & Ciphertext Expansion',
        paragraphs: [
          'ElGamal embeds Diffie-Hellman directly into encryption: `C₁` is the sender’s ephemeral DH half, and `K = (Y_A)^k` masks plaintext `M` modulo `q`. Because each encryption picks a fresh random `k`, ElGamal achieves semantic security (IND-CPA)—at the cost of doubling ciphertext size `(C₁, C₂)`.',
        ],
      },
    ],
    examples: {
      beginner: 'Even if an attacker watches you encrypt `"YES"` twice, the fresh random `k` turns them into totally unrelated numbers.',
      technical: 'With `q=19, α=10, X_A=5` (`Y_A = 10⁵ mod 19 = 3`), encrypting `M=17` using `k=6`: `C1 = 10⁶ mod 19 = 11`, `K = 3⁶ mod 19 = 7`, `C2 = (7×17) mod 19 = 5`. Decrypt: `K = 11⁵ mod 19 = 7`, `7⁻¹ mod 19 = 11`, `M = (5×11) mod 19 = 17`.',
    },
    prosCons: {
      advantages: ['Randomized ciphertext defeats chosen-plaintext dictionary matching', 'Direct mathematical basis for DSA signatures'],
      disadvantages: ['2× ciphertext expansion `(C1, C2)`', 'Reusing ephemeral `k` leaks plaintext ratio immediately'],
    },
    applications: ['GnuPG / OpenPGP encryption keys', 'Electronic voting homomorphic tallies (exponential ElGamal)'],
    examPrep: {
      keyDefinitions: ['ElGamal Cryptosystem: Probabilistic asymmetric scheme based on Discrete Logarithms producing ciphertext pairs `(C₁, C₂)`.'],
      pointsToRemember: ['State both ciphertext expansion (2×) and never reusing random `k`.'],
      shortQuestions: [{ q: 'Why does ElGamal produce different ciphertexts for the same plaintext?', a: 'Because each encryption selects a new random ephemeral integer `k`.' }],
      longQuestions: [
        {
          q: 'Explain ElGamal Public-Key Cryptosystem with key generation, encryption, and decryption.',
          outline: ['Write key setup equations', 'Show encryption (C1, C2) and decryption recovery', 'Work through numerical example', 'Discuss 2× expansion & k reuse risk'],
        },
      ],
      diagramToPractice: 'ElGamal Ephemeral k → (C₁, C₂) → Receiver K⁻¹ Recovery',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.4', label: '2.4 Diffie-Hellman' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Digital Signatures' },
    ],
  },

  '2.6': {
    topicId: '2.6',
    introduction: {
      definition:
        'Elliptic Curve Cryptography (ECC) implements public-key encryption, key exchange (ECDH), and signatures (ECDSA/EdDSA) using points on an elliptic curve over finite fields, achieving equivalent security to RSA at a fraction of the key size.',
      importance:
        'ECC is the dominant modern asymmetric standard on mobile, IoT, TLS 1.3, and blockchain networks because smaller keys slash CPU, memory, and battery cost.',
      relevance:
        'Powers HTTPS TLS certificates, Bitcoin/Ethereum (`secp256k1`), Apple Secure Enclave, and SSH (`Ed25519`).',
    },
    formula: {
      title: 'Elliptic Curve over Prime Field F_p',
      expression: `y² ≡ x³ + ax + b (mod p)     where 4a³ + 27b² ≢ 0 (mod p)
Public Key: Q = k · G   (scalar point multiplication)`,
      variables: [
        { symbol: 'G', meaning: 'Publicly agreed base generator point on the curve.' },
        { symbol: 'k', meaning: 'Secret scalar private key.' },
        { symbol: 'Q', meaning: 'Public key point (finding k from Q & G is the hard ECDLP).' },
      ],
    },
    detailedSections: [
      {
        heading: 'Why 256-Bit ECC Equals 3072-Bit RSA',
        paragraphs: [
          'Index-calculus algorithms speed up integer factorization (RSA) and finite-field discrete logs (DH), forcing 2048–3072-bit keys. No sub-exponential attack exists against general elliptic curves (ECDLP), so the best attack takes `O(√p)` (Pollard’s Rho)—making a compact 256-bit ECC key as strong as 3072-bit RSA.',
        ],
      },
    ],
    examples: {
      beginner: 'ECC achieves the same lock strength as a giant 3072-digit RSA padlock using a compact 256-digit key that mobile chips verify 10× faster.',
      technical: 'A TLS 1.3 server uses ECDHE (`X25519`) to negotiate a 256-bit session secret in a single network round-trip.',
    },
    comparisonTable: {
      title: 'Comparable Security Key Sizes (NIST)',
      headers: ['Symmetric Key (AES)', 'RSA / DH Key Bits', 'ECC Key Bits'],
      rows: [
        ['80 bits (legacy)', '1024 bits', '160 bits'],
        ['112 bits', '2048 bits', '224 bits'],
        ['128 bits (standard)', '3072 bits', '256 bits'],
        ['256 bits (high security)', '15360 bits', '512 bits'],
      ],
    },
    applications: ['TLS 1.3 ECDHE & ECDSA certificates', 'Smartcards, IoT sensors & crypto wallets'],
    examPrep: {
      keyDefinitions: ['ECDLP: Elliptic Curve Discrete Logarithm Problem—infeasibility of finding scalar k given points G and Q = k·G.'],
      pointsToRemember: ['Always quote the NIST equivalence: 256-bit ECC ≈ 3072-bit RSA (128-bit security).'],
      shortQuestions: [{ q: 'What is the non-singularity condition for `y² = x³ + ax + b`?', a: '`4a³ + 27b² ≢ 0 (mod p)` ensures the curve has no cusps or self-intersections.' }],
      longQuestions: [
        {
          q: 'Explain Elliptic Curve Cryptography (ECC) and why it outperforms RSA on constrained devices.',
          outline: ['Write Weierstrass equation & non-singularity rule', 'Explain Point Addition / Scalar Multiplication (Q=kG)', 'Include NIST RSA vs ECC key-size table', 'Cite ECDH & ECDSA applications'],
        },
      ],
      diagramToPractice: 'Elliptic Curve Point Addition (P + Q = R) & Key-Size Table',
    },
    relatedTopics: [
      { unitCode: 'U2', topicId: '2.3', label: '2.3 RSA Algorithm' },
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
    ],
  },
};
