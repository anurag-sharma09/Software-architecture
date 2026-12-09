import type { PyqBank } from './syllabusData';

export const CRYPTO_PYQ: PyqBank = {
  subjectId: 'cs703a',
  title: 'CS703(A) Cryptography & Information Security — Complete PYQ Solutions',
  subtitle: 'All 30 RGPV previous-year questions & solved numericals arranged across Units I–V + Extra Questions.',
  examTip: 'Write the definition/theorem first, show step-by-step modular arithmetic working for numericals, and draw a clean diagram.',
  categories: ['Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V', 'Extra'],
  items: [
    // ==================== UNIT I ====================
    {
      id: 'cr-u1-q1',
      category: 'Unit I',
      label: 'UNIT I · Q1',
      question: "Describe Fermat's Little Theorem with an example.",
      intro:
        'Fermat’s Little Theorem states: if p is a prime number and a is an integer not divisible by p, then a^(p−1) ≡ 1 (mod p). Equivalently, a^p ≡ a (mod p).',
      code: `Example: Let a = 2 and p = 7 (7 is prime, 7 ∤ 2).
2^(7-1) = 2^6 = 64
64 mod 7 = 1   (since 64 = 9 × 7 + 1)
Hence 2^6 ≡ 1 (mod 7), satisfying the theorem.`,
      conclusion: 'Used in modular arithmetic, number theory, primality testing, and public-key cryptographic calculations.',
    },
    {
      id: 'cr-u1-q2',
      category: 'Unit I',
      label: 'UNIT I · Q2',
      question: 'Define cryptanalysis. Explain cryptanalysis on substitution cipher.',
      intro:
        'Cryptanalysis is the study of analysing encrypted information to recover the plaintext or secret key without being given the key. In a monoalphabetic substitution cipher, each plaintext letter is consistently replaced by another letter.',
      points: [
        { lead: '1. Count Ciphertext Frequencies', text: 'Tally how often each ciphertext letter occurs.' },
        { lead: '2. Match Language Frequencies', text: 'Compare top ciphertext letters with common English letter frequencies (E, T, A, O are most frequent).' },
        { lead: '3. Inspect Patterns & Digraphs', text: 'Examine repeated patterns, single-letter words (a, I), and common digraphs such as TH or HE.' },
        { lead: '4–5. Map, Test & Refine', text: 'Form a candidate substitution mapping, test against word patterns, and refine until readable plaintext emerges.' },
      ],
      conclusion: 'Simple substitution preserves letter-frequency statistics; modern ciphers use diffusion and multiple rounds to defeat frequency analysis.',
    },
    {
      id: 'cr-u1-q3',
      category: 'Unit I',
      label: 'UNIT I · Q3',
      question: 'Illustrate DES algorithm and explain importance of S-box.',
      intro:
        'DES (Data Encryption Standard) is a symmetric block cipher processing a 64-bit block using a 56-bit effective key in a 16-round Feistel structure.',
      points: [
        { lead: 'Working Steps', text: 'Apply Initial Permutation (IP) → split into 32-bit L0 and R0 halves → run 16 rounds (expand R from 32 to 48 bits, XOR with 48-bit round key, pass through eight 6→4-bit S-boxes, apply permutation P, XOR with L and swap halves) → apply Final Permutation IP⁻¹.' },
        { lead: 'Importance of S-Boxes', text: 'S-boxes provide non-linearity (confusion), compress 48 bits back to 32 bits, and make the relationship between key, plaintext, and ciphertext complex—preventing simple linear attacks.' },
      ],
      diagramHint: '64-bit input → IP → L0/R0 → 16 Feistel rounds with round keys K1..K16 → 32-bit swap → IP⁻¹ → 64-bit ciphertext',
    },
    {
      id: 'cr-u1-q4',
      category: 'Unit I',
      label: 'UNIT I · Q4',
      question: 'How does CFB mode convert a block cipher into a stream cipher?',
      intro:
        'Cipher Feedback (CFB) mode uses a block cipher to generate a keystream-like sequence and encrypt data in smaller segments (e.g., 8-bit or s-bit units).',
      points: [
        { lead: 'Encryption', text: 'The previous ciphertext (or the Initialisation Vector IV for the first segment) is encrypted; s bits of the output are XORed with the plaintext segment to produce ciphertext, which is fed back into the shift register.' },
        { lead: 'Decryption', text: 'Uses the block-cipher encryption function (not decryption) on the same feedback input to regenerate the keystream, then XORs with ciphertext.' },
      ],
      conclusion: 'CFB lets a block cipher encrypt arbitrary byte/bit streams without padding, given a unique IV.',
    },
    {
      id: 'cr-u1-q5',
      category: 'Unit I',
      label: 'UNIT I · Q5',
      question: 'Explain cryptanalysis and brute-force attack.',
      points: [
        { lead: 'Cryptanalysis', text: 'Attempts to recover plaintext or keys by exploiting mathematical, statistical, or implementation weaknesses in a cryptosystem.' },
        { lead: 'Brute-force attack', text: 'Systematically tries every possible key until a valid plaintext is found. Feasibility depends on key-space size (2ᵏ) and available compute.' },
        { lead: 'Defences', text: 'Modern peer-reviewed algorithms (e.g., AES-128/256), adequate key lengths, secure key management, and rate limiting.' },
      ],
    },
    {
      id: 'cr-u1-q6',
      category: 'Unit I',
      label: 'UNIT I · Q6',
      question: 'Explain steps for key generation of DES.',
      intro: 'The DES key schedule generates sixteen 48-bit round keys (K1…K16) from a 64-bit supplied key:',
      points: [
        { lead: '1. Strip Parity Bits', text: 'The 64-bit key includes 8 parity bits, leaving 56 effective key bits.' },
        { lead: '2. Permuted Choice 1 (PC-1)', text: 'Selects and reorders the 56 effective bits.' },
        { lead: '3. Split Halves', text: 'Divides into two 28-bit halves C0 and D0.' },
        { lead: '4. Circular Left Shifts', text: 'Each round shifts Ci−1 and Di−1 left by 1 bit (rounds 1, 2, 9, 16) or 2 bits (other rounds).' },
        { lead: '5–6. Permuted Choice 2 (PC-2)', text: 'Combines CiDi (56 bits) and selects 48 bits to form round key Ki for each of the 16 rounds.' },
      ],
    },

    // ==================== UNIT II ====================
    {
      id: 'cr-u2-q1',
      category: 'Unit II',
      label: 'UNIT II · Q1',
      question: 'Explain Diffie-Hellman key exchange.',
      intro:
        'Diffie-Hellman lets two parties establish a shared secret over a public channel using public prime p and generator g.',
      points: [
        { lead: 'Protocol Steps', text: 'Alice picks private a and sends A = g^a mod p; Bob picks private b and sends B = g^b mod p. Alice computes K = B^a mod p; Bob computes K = A^b mod p. Both obtain g^(ab) mod p.' },
        { lead: 'Security Warning', text: 'Unauthenticated Diffie-Hellman is vulnerable to Man-in-the-Middle (MITM) attacks; real systems authenticate DH values with certificates/signatures.' },
      ],
      code: `Classroom Illustration: p = 23, g = 5
Alice (a = 6): A = 5^6 mod 23 = 8
Bob   (b = 15): B = 5^15 mod 23 = 19
Alice computes K = 19^6 mod 23 = 2
Bob   computes K =  8^15 mod 23 = 2   (Shared Secret K = 2)`,
    },
    {
      id: 'cr-u2-q2',
      category: 'Unit II',
      label: 'UNIT II · Q2',
      question: 'Explain RSA algorithm with encryption and decryption example.',
      intro:
        'RSA is an asymmetric cryptosystem using a public key (e, n) for encryption/verification and a private key (d, n) for decryption/signing.',
      points: [
        { lead: 'Key Generation', text: 'Pick primes p, q; compute n = p·q and φ(n) = (p−1)(q−1); choose e coprime to φ(n); find d such that e·d ≡ 1 (mod φ(n)).' },
        { lead: 'Encryption & Decryption', text: 'Ciphertext C = M^e mod n; Plaintext M = C^d mod n.' },
      ],
      code: `Small Numerical Example: p = 3, q = 11
n = 3 × 11 = 33,   φ(n) = (3−1)(11−1) = 20
Choose e = 3  (gcd(3, 20) = 1)
Find d: 3 × d ≡ 1 (mod 20)  ⇒  d = 7  (3×7 = 21 ≡ 1 mod 20)
Public Key = (3, 33), Private Key = (7, 33)

Encrypt M = 4:  C = 4^3 mod 33 = 64 mod 33 = 31
Decrypt C = 31: M = 31^7 mod 33 = 4`,
      conclusion: 'Practical RSA uses large primes (≥ 2048-bit n) and OAEP padding.',
    },
    {
      id: 'cr-u2-q3',
      category: 'Unit II',
      label: 'UNIT II · Q3',
      question: 'Describe Schnorr Identification Scheme.',
      intro:
        'Schnorr Identification is a zero-knowledge identification protocol based on the discrete logarithm problem. Public parameters include generator g and public value y = g^x (mod p), where x is the prover’s private secret.',
      points: [
        { lead: '1. Commitment', text: 'Prover chooses random secret r and sends t = g^r (mod p).' },
        { lead: '2. Challenge', text: 'Verifier sends a random challenge c.' },
        { lead: '3. Response', text: 'Prover responds with s = r + c·x (mod q).' },
        { lead: '4. Verification', text: 'Verifier checks g^s ≡ t · y^c (mod p). If valid, prover proves knowledge of x without revealing x.' },
      ],
    },
    {
      id: 'cr-u2-q4',
      category: 'Unit II',
      label: 'UNIT II · Q4',
      question: 'Explain AES structure and encryption/decryption.',
      intro:
        'AES is a symmetric block cipher with a 128-bit block arranged as a 4×4 byte State matrix, supporting 128-, 192-, or 256-bit keys (10, 12, or 14 rounds).',
      points: [
        { lead: 'Encryption Rounds', text: 'Initial AddRoundKey → repeated rounds of (1) SubBytes (non-linear S-box substitution), (2) ShiftRows (row rotation), (3) MixColumns (column matrix mixing), (4) AddRoundKey. The final round omits MixColumns.' },
        { lead: 'Decryption Rounds', text: 'Applies inverse steps in reverse order: InvShiftRows, InvSubBytes, AddRoundKey, and InvMixColumns (adjusted at final round), driven by key expansion round keys.' },
      ],
    },
    {
      id: 'cr-u2-q5',
      category: 'Unit II',
      label: 'UNIT II · Q5',
      question: 'State Chinese Remainder Theorem and solve the given congruences.',
      intro:
        'Chinese Remainder Theorem (CRT): If moduli m1, m2, …, mk are pairwise coprime, then a system of congruences has a unique solution modulo their product N = m1 · m2 · … · mk.',
      code: `Given: x ≡ 1 (mod 5),  x ≡ 2 (mod 7),  x ≡ 3 (mod 9),  x ≡ 4 (mod 11)
Moduli 5, 7, 9, 11 are pairwise coprime ⇒ N = 5 × 7 × 9 × 11 = 3465

1. x ≡ 1 (mod 5) & x ≡ 2 (mod 7):
   Numbers ≡ 1 mod 5 are 1, 6, 11, 16… ⇒ x ≡ 16 (mod 35)
2. Put x = 16 + 35k into mod 9:
   16 + 35k ≡ 3 (mod 9) ⇒ 7 + 8k ≡ 3 ⇒ 8k ≡ 5 (mod 9)
   8⁻¹ mod 9 = 8 ⇒ k ≡ 40 ≡ 4 (mod 9) ⇒ x = 16 + 35(4) + 315t = 156 + 315t
3. Put x = 156 + 315t into mod 11:
   156 + 315t ≡ 4 (mod 11) ⇒ 2 + 7t ≡ 4 ⇒ 7t ≡ 2 (mod 11)
   7⁻¹ mod 11 = 8 ⇒ t ≡ 16 ≡ 5 (mod 11)
4. x = 156 + 315 × 5 = 1731 (mod 3465)

Smallest positive solution: x = 1731`,
    },

    // ==================== UNIT III ====================
    {
      id: 'cr-u3-q1',
      category: 'Unit III',
      label: 'UNIT III · Q1',
      question: 'What attacks are addressed by message authentication? Explain two levels of functionality.',
      intro:
        'Message authentication protects against masquerade (forged sender identity), content modification, sequence modification/reordering, timing modification, and repudiation disputes (when digital signatures are used).',
      points: [
        { lead: 'Level 1 — Authentication Function', text: 'Lower-level primitive (like MAC or hash) assuring the receiver that the message came from the claimed source and was unaltered.' },
        { lead: 'Level 2 — Digital Signature Functionality', text: 'Adds publicly verifiable origin authentication, integrity, and non-repudiation (which a shared-key MAC cannot provide publicly).' },
      ],
    },
    {
      id: 'cr-u3-q2',
      category: 'Unit III',
      label: 'UNIT III · Q2',
      question: 'Describe Digital Signature Standard (DSS).',
      intro:
        'DSS is the U.S. standard for digital signatures. Its traditional DSA form uses domain parameters (p, q, g), a private signing key x, and a public key y = g^x mod p.',
      points: [
        { lead: 'Signing & Verification', text: 'Computes message hash H(M) and pairs it with a unique random per-message secret k to output signature (r, s). Verification checks (r, s) with public key y and H(M).' },
        { lead: 'Security Rule', text: 'Provides integrity, origin authentication, and non-repudiation. Reusing or leaking per-message k exposes private key x!' },
      ],
    },
    {
      id: 'cr-u3-q3',
      category: 'Unit III',
      label: 'UNIT III · Q3',
      question: 'Explain methods of public-key distribution.',
      points: [
        { lead: '1. Public announcement', text: 'Users broadcast/publish public keys openly; simple but vulnerable to forgery/impersonation.' },
        { lead: '2. Publicly available directory', text: 'A trusted central directory maintains verified user-to-public-key entries.' },
        { lead: '3. Public-key authority', text: 'An online trusted authority supplies time-stamped, signed public keys on request.' },
        { lead: '4. Public-key certificates (X.509)', text: 'A Certificate Authority (CA) digitally signs a certificate binding identity to public key—standard across PKI and TLS.' },
      ],
    },
    {
      id: 'cr-u3-q4',
      category: 'Unit III',
      label: 'UNIT III · Q4',
      question: 'Diffie-Hellman numerical: a=5, q=11, XA=2, XB=3. Find YA, YB and K.',
      code: `Given: generator a = 5, prime q = 11, private keys XA = 2, XB = 3

1. Alice Public Key:  YA = a^XA mod q = 5^2 mod 11 = 25 mod 11 = 3
2. Bob Public Key:    YB = a^XB mod q = 5^3 mod 11 = 125 mod 11 = 4
3. Shared Key (Alice): K = YB^XA mod q = 4^2 mod 11 = 16 mod 11 = 5
4. Shared Key (Bob):   K = YA^XB mod q = 3^3 mod 11 = 27 mod 11 = 5

Result: YA = 3, YB = 4, Shared Secret Key K = 5`,
    },
    {
      id: 'cr-u3-q5',
      category: 'Unit III',
      label: 'UNIT III · Q5',
      question: 'What is MD5? Explain MD5 with diagram.',
      intro: 'MD5 (Message-Digest Algorithm 5) produces a fixed 128-bit digest from an input of arbitrary length.',
      points: [
        { lead: '1–2. Padding & Length', text: 'Append a 1 bit and zeros until length ≡ 448 (mod 512), then append original length as a 64-bit integer.' },
        { lead: '3–4. Blocks & Buffer', text: 'Split into 512-bit blocks; initialise four 32-bit state words A, B, C, D.' },
        { lead: '5–7. Compression & Output', text: 'Process each block across 4 rounds × 16 operations (non-linear F/G/H/I, mod addition, constants, left rotations), add to state, and emit 128-bit hash.' },
      ],
      diagramHint: 'Message → Padding + 64-bit length → 512-bit blocks → 4-round compression (A,B,C,D) → 128-bit hash',
      conclusion: 'Security note: MD5 has known collision attacks and is replaced by SHA-256 / SHA-3 in modern systems.',
    },
    {
      id: 'cr-u3-q6',
      category: 'Unit III',
      label: 'UNIT III · Q6',
      question: 'Explain SHA with merits and demerits.',
      intro:
        'SHA (Secure Hash Algorithm) is a family of hash functions converting arbitrary inputs into fixed-length digests: SHA-1 (160-bit, deprecated), SHA-2 (SHA-256 / SHA-512), and SHA-3 (Keccak sponge).',
      points: [
        { lead: 'Working Idea', text: 'Pad message → divide into blocks → initialise internal state → run compression/permutation rounds → output fixed digest.' },
        { lead: 'Merits', text: 'Detects any single-bit change, fixed-size output, enables digital signatures/certificates/integrity checks; SHA-2/SHA-3 are widely trusted.' },
        { lead: 'Demerits', text: 'Hash alone provides neither encryption nor authentication; SHA-1 lacks collision resistance; raw hashes are fast so passwords require slow salted KDFs (bcrypt/Argon2).' },
      ],
    },

    // ==================== UNIT IV ====================
    {
      id: 'cr-u4-q1',
      category: 'Unit IV',
      label: 'UNIT IV · Q1',
      question: 'What is a firewall? Explain types.',
      intro: 'A firewall is a hardware/software security barrier monitoring and filtering incoming/outgoing network traffic against security rules.',
      points: [
        { lead: '1. Packet-filtering firewall', text: 'Inspects packet headers (source/dest IP, port, protocol).' },
        { lead: '2. Stateful inspection firewall', text: 'Tracks active connection states and permits packets belonging to valid sessions.' },
        { lead: '3. Circuit-level gateway', text: 'Verifies TCP handshake/session establishment without inspecting payload contents.' },
        { lead: '4. Application / proxy firewall', text: 'Acts as an intermediary inspecting application-layer traffic (HTTP, FTP, DNS).' },
        { lead: '5. Next-generation firewall (NGFW)', text: 'Combines stateful filtering with deep packet inspection, IPS, and threat intelligence.' },
      ],
      conclusion: 'Limitations: firewalls alone cannot stop insider threats, encrypted malware bypassing rules, or direct physical access.',
    },
    {
      id: 'cr-u4-q2',
      category: 'Unit IV',
      label: 'UNIT IV · Q2',
      question: 'Explain use of session keys, public and private keys in PGP.',
      points: [
        { lead: 'One-Time Session Key (Symmetric)', text: 'Sender creates a random session key to encrypt the email body quickly with a symmetric cipher (AES/CAST-128).' },
        { lead: 'Recipient Public & Private Keys (Confidentiality)', text: 'The session key is encrypted with the recipient’s public key; only the recipient’s matching private key can unwrap it to decrypt the email.' },
        { lead: 'Sender Private & Public Keys (Signature)', text: 'Sender hashes the message and signs the digest with sender’s private key; receiver verifies authenticity using sender’s public key.' },
      ],
    },
    {
      id: 'cr-u4-q3',
      category: 'Unit IV',
      label: 'UNIT IV · Q3',
      question: 'Explain cryptographic algorithms used in S-MIME and certification processing.',
      points: [
        { lead: 'S/MIME Hybrid Cryptography', text: 'Uses symmetric AES/3DES content-encryption keys wrapped via RSA/ECDH, paired with SHA-256 digests and RSA/ECDSA digital signatures.' },
        { lead: 'X.509 Certificate Processing', text: 'Obtain sender/recipient certificates → validate CA signature and chain of trust → verify validity dates, identity, key usage, and CRL/OCSP revocation status → encrypt/verify accordingly.' },
      ],
    },
    {
      id: 'cr-u4-q4',
      category: 'Unit IV',
      label: 'UNIT IV · Q4',
      question: 'Discuss Encapsulating Security Payload (ESP).',
      intro:
        'ESP (Protocol 50) is an IPsec protocol providing confidentiality (encryption), data-origin authentication, connectionless integrity, and anti-replay protection.',
      points: [
        { lead: 'ESP Packet Fields', text: 'Security Parameters Index (SPI), Sequence Number, Payload Data, Padding, Pad Length, Next Header, and optional Integrity Check Value (ICV).' },
        { lead: 'Transport vs. Tunnel Mode', text: 'Transport mode protects the upper-layer IP payload; Tunnel mode encrypts the entire inner IP packet and prepends a new outer IP header (used in VPNs).' },
      ],
    },
    {
      id: 'cr-u4-q5',
      category: 'Unit IV',
      label: 'UNIT IV · Q5',
      question: 'Why does PGP compress the message? Why compress signature before encryption?',
      points: [
        { lead: 'Why Compress', text: 'Reduces message size, saves storage/bandwidth, and removes redundant plaintext patterns (strengthening resistance against cryptanalysis).' },
        { lead: 'Why Before Encryption', text: 'Encrypted output looks completely random and cannot be compressed effectively; compressing first shrinks payload size.' },
        { lead: 'Why Sign Before Compression', text: 'Attaching the signature first lets message + signature travel together inside one compressed, encrypted envelope and avoids storing/recomputing compressed representations during verification.' },
      ],
    },
    {
      id: 'cr-u4-q6',
      category: 'Unit IV',
      label: 'UNIT IV · Q6',
      question: 'What is a honeypot? Explain types.',
      intro: 'A honeypot is a deliberately monitored decoy system designed to attract unauthorised activity so defenders can observe attack behaviour.',
      points: [
        { lead: 'Low-interaction honeypot', text: 'Simulates limited services/ports; safer and easier to maintain but captures less detail.' },
        { lead: 'High-interaction honeypot', text: 'Provides a real OS/service environment collecting rich attacker telemetry, requiring strict network isolation.' },
        { lead: 'Production vs. Research honeypot', text: 'Production honeypots help organisations detect intrusions; research honeypots study emerging attacker tools and zero-day tactics.' },
      ],
    },

    // ==================== UNIT V ====================
    {
      id: 'cr-u5-q1',
      category: 'Unit V',
      label: 'UNIT V · Q1',
      question: 'Explain different types of DoS attacks and understanding tools.',
      points: [
        { lead: '1. Volumetric attacks', text: 'Consume network bandwidth with massive traffic floods (e.g., UDP/ICMP amplification).' },
        { lead: '2. Protocol attacks', text: 'Exhaust server/firewall state tables (e.g., SYN flood).' },
        { lead: '3. Application-layer attacks', text: 'Overload expensive HTTP/API endpoints with legitimate-looking requests.' },
        { lead: '4. Distributed DoS (DDoS)', text: 'Coordinated floods from botnets across many IP sources.' },
        { lead: 'Defensive Monitoring & Mitigation', text: 'NetFlow monitors, firewall/IDS/IPS dashboards, Wireshark packet analysers, rate limiting, traffic scrubbing, caching, and incident response.' },
      ],
    },
    {
      id: 'cr-u5-q2',
      category: 'Unit V',
      label: 'UNIT V · Q2',
      question: 'What is steganography? Explain different types.',
      intro:
        'Steganography hides the very existence of a secret message inside an ordinary cover carrier, whereas cryptography scrambles message meaning.',
      points: [
        { lead: 'Types', text: 'Image steganography (e.g., LSB pixel embedding), Audio steganography, Video steganography, Text steganography (whitespace/formatting), and Network/Protocol steganography (covert header fields).' },
        { lead: 'Stego-Key & Steganalysis', text: 'A stego-key controls embedding/extraction; detecting hidden payloads is called steganalysis. Used in digital watermarking and privacy research.' },
      ],
    },
    {
      id: 'cr-u5-q3',
      category: 'Unit V',
      label: 'UNIT V · Q3',
      question: 'Explain types of DoS attack understanding tools.',
      intro:
        'To recognise and defend against volumetric, protocol/state-exhaustion, and application-layer DoS/DDoS attacks, defenders rely on:',
      points: [
        { lead: 'Monitoring & Analysis Tools', text: 'Firewalls, IDS/IPS sensors, NetFlow/traffic analytics, Wireshark packet analysers, server health monitors, and upstream DDoS mitigation services.' },
        { lead: 'Mitigation Controls', text: 'Rate limiting, filtering, traffic scrubbing, auto-scaling/redundancy, and documented incident-response playbooks.' },
      ],
    },
    {
      id: 'cr-u5-q4',
      category: 'Unit V',
      label: 'UNIT V · Q4',
      question: 'Explain types of Trojan detection tools.',
      intro: 'A Trojan is malware disguised as legitimate software. Layered defensive detection and prevention include:',
      points: [
        { lead: 'Endpoint & File Tools', text: 'Updated Antivirus/Endpoint Protection, Endpoint Detection and Response (EDR), and File-Integrity Monitoring (FIM).' },
        { lead: 'Containment & Analysis', text: 'Application allowlisting, Host/Network IDS, and isolated sandbox analysis, alongside verifying digital signatures and patching systems.' },
      ],
    },

    // ==================== EXTRA QUESTIONS ====================
    {
      id: 'cr-extra-q1',
      category: 'Extra',
      label: 'EXTRA · Q1',
      question: 'Short notes: Block cipher, Hash function, TLS, Footprinting tools.',
      points: [
        { lead: 'Block cipher', text: 'Symmetric cipher encrypting fixed-size blocks with a secret key (e.g., AES-128); modes of operation (CBC, CTR, GCM) handle longer messages.' },
        { lead: 'Hash function', text: 'Maps arbitrary-length inputs to fixed-length digests with preimage, second-preimage, and collision resistance for integrity and signatures.' },
        { lead: 'Transport Layer Security (TLS)', text: 'Protects data in transit via authenticated key exchange and symmetric encryption, ensuring confidentiality, integrity, and server/client authentication.' },
        { lead: 'Footprinting tools', text: 'Utilities like WHOIS, nslookup, and dig gather publicly available domain/DNS records during authorised security assessments.' },
      ],
    },
    {
      id: 'cr-extra-q2',
      category: 'Extra',
      label: 'EXTRA · Q2',
      question: 'Explain SSL handshake steps for establishing a new session.',
      points: [
        { lead: '1. ClientHello', text: 'Client sends supported TLS versions, cipher suites, random nonce, and extensions.' },
        { lead: '2. ServerHello', text: 'Server selects parameters and sends its random nonce.' },
        { lead: '3. Certificate', text: 'Server sends its X.509 certificate chain so client can authenticate the server.' },
        { lead: '4. Key Exchange', text: 'Parties establish shared key material (e.g., ECDHE).' },
        { lead: '5–6. Finished & Encrypted Data', text: 'Both verify handshake transcripts, exchange Finished messages, and protect subsequent HTTP traffic with symmetric session keys.' },
      ],
      diagramHint: 'Client → ClientHello → Server → ServerHello + Certificate + KeyExchange → Client; Finished ↔ Finished; Encrypted Application Data',
    },
    {
      id: 'cr-extra-q3',
      category: 'Extra',
      label: 'EXTRA · Q3',
      question: 'Short notes: Firewall, DSS, Triple DES, Schnorr Identification.',
      points: [
        { lead: 'Firewall', text: 'Monitors and filters network traffic using rules (packet-filtering, stateful, proxy, and next-generation firewalls).' },
        { lead: 'DSS', text: 'Digital Signature Standard (DSA) using public domain parameters and a private signing key to create verifiable (r, s) signatures.' },
        { lead: 'Triple DES (3DES)', text: 'Applies DES three times in EDE mode (Encrypt–Decrypt–Encrypt) to boost security over 56-bit DES; now legacy in favour of AES.' },
        { lead: 'Schnorr Identification', text: 'Zero-knowledge protocol based on discrete logs using commitment t=g^r, challenge c, and response s=r+c·x without revealing secret x.' },
      ],
    },
  ],
};
