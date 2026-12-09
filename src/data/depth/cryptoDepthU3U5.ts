import type { TopicDepthContent } from '../syllabusData';

export const CRYPTO_DEPTH_U3_U5: Record<string, TopicDepthContent> = {
  '3.1': {
    topicId: '3.1',
    introduction: {
      definition:
        'Message Authentication verifies that a received message genuinely came from the claimed sender and was unaltered—implemented via symmetric Message Authentication Codes (MAC, HMAC, CMAC) or asymmetric Digital Signatures.',
      importance:
        'Encryption alone provides confidentiality without integrity (an attacker can flip bits in CBC/CTR ciphertext unless authenticated with a MAC!).',
      relevance:
        'Tested in RGPV Unit III Q1 ("What attacks are addressed by message authentication? Explain two levels of functionality").',
    },
    formula: {
      title: 'HMAC Double-Pass Equation',
      expression: `HMAC(K, M) = H( (K⁺ ⊕ opad) || H( (K⁺ ⊕ ipad) || M ) )`,
      variables: [
        { symbol: 'K⁺', meaning: 'Secret key K zero-padded to hash block size b bits.' },
        { symbol: 'ipad / opad', meaning: 'Inner pad 0x36 repeated b/8 times; Outer pad 0x5C repeated b/8 times.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Attacks Addressed & Two Levels of Functionality',
        paragraphs: [
          'Message authentication protects against Masquerade, Content Modification, Sequence Modification (reordering/insertion/deletion), Timing Modification (replay/delay), and Repudiation (when paired with digital signatures).',
          'At Level 1 (Authentication Function), a MAC uses a shared secret key `K` to verify origin and integrity between two parties (cannot prove identity to a third-party judge). At Level 2 (Digital Signature), private-key signing provides publicly verifiable Non-Repudiation.',
        ],
      },
    ],
    examples: {
      beginner: 'A wax seal with a shared stamp is a MAC (only sender & receiver can make/check it); a notarized handwritten signature is Level 2 Digital Signature.',
      technical: 'API webhooks (GitHub, Stripe, Razorpay) attach an `X-Hub-Signature-256` HMAC-SHA256 header so receivers verify payload authenticity without public-key overhead.',
    },
    comparisonTable: {
      title: 'MAC vs. HMAC vs. CMAC',
      headers: ['Mechanism', 'Underlying Primitive', 'Key Advantage'],
      rows: [
        ['CBC-MAC', 'Block cipher (AES-CBC last block)', 'Simple; unsafe for variable-length messages without fix'],
        ['CMAC', 'AES-CBC + derived subkeys K1, K2', 'Fixes CBC-MAC length-extension vulnerability'],
        ['HMAC', 'Cryptographic Hash (SHA-256)', 'Fast in software; double pass blocks length-extension'],
      ],
    },
    applications: ['Signed API webhooks & JWT (`HS256`)', 'TLS Record integrity & IPSec ESP authentication'],
    examPrep: {
      keyDefinitions: ['MAC: Small fixed-length cryptographic tag computed from message and shared secret key to ensure integrity and origin authentication.'],
      pointsToRemember: ['Always explain why MAC lacks public Non-Repudiation (both parties share K).'],
      shortQuestions: [{ q: 'Why does HMAC hash twice using `ipad` and `opad`?', a: 'To prevent Merkle–Damgård length-extension attacks where an attacker appends blocks to `H(K||M)`.' }],
      longQuestions: [
        {
          q: 'What attacks are addressed by message authentication? Explain two levels of functionality & HMAC.',
          pyqRef: 'Unit III Q1',
          outline: ['List 5 message authentication attacks', 'Contrast Level 1 (MAC) vs Level 2 (Digital Signature)', 'Draw double-pass HMAC diagram & write equation'],
        },
      ],
      diagramToPractice: 'HMAC Double-Pass Diagram (K⁺ ⊕ ipad → Hash → K⁺ ⊕ opad → Hash)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.2', label: '3.2 MD5 & SHA Hash' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Digital Signatures' },
    ],
  },

  '3.2': {
    topicId: '3.2',
    introduction: {
      definition:
        'A Cryptographic Hash Function maps an arbitrary-length input message `M` to a fixed-length digest `h = H(M)` satisfying Preimage Resistance, Second-Preimage Resistance, and Collision Resistance.',
      importance:
        'Hashes make digital signatures practical (signing a 256-bit digest instead of a 10 MB file), detect file tampering, and store password verifiers.',
      relevance:
        'Tested directly in RGPV Unit III Q5 (MD5 with diagram) & Q6 (SHA merits & demerits) + Extra Q1.',
    },
    detailedSections: [
      {
        heading: 'MD5 Structure vs. SHA Family (SHA-1, SHA-256, SHA-3)',
        paragraphs: [
          'MD5 pads the message (`1` bit + zeros to `448 mod 512` + 64-bit length), splits into 512-bit blocks, initializes four 32-bit state words `(A, B, C, D)`, runs 4 rounds × 16 operations, and outputs a 128-bit digest. SHA-1 produces 160 bits; SHA-2 (SHA-256/SHA-512) uses 64/80 compression rounds; SHA-3 (Keccak) uses a completely different Sponge construction.',
          'Both MD5 and SHA-1 are broken for collision resistance and MUST NOT be used for certificates or signatures; SHA-256 and SHA-3 are modern standards.',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: MD5 / SHA Iterative Compression Pipeline',
      nodes: [
        { title: 'Pad + 64-bit Len', subtitle: '448 mod 512', note: 'Appends 1 bit, zero padding, and original message bit length.', tone: 'primary' },
        { title: '512-bit Blocks', subtitle: 'M₁, M₂, …, Mₙ', note: 'Slices padded stream into fixed 512-bit message chunks.', tone: 'secondary' },
        { title: 'Compression Rounds', subtitle: 'State A, B, C, D', note: 'MD5 runs 4×16 rounds; SHA-256 runs 64 rounds over 8 words.', tone: 'primary' },
        { title: 'Fixed Digest', subtitle: '128 / 256 bits', note: 'Final chained state yields fixed-length fingerprint.', tone: 'success' },
      ],
      explanation: 'Merkle–Damgård hashing pads input to 512-bit blocks and chains compression outputs into a fixed digest.',
    },
    examples: {
      beginner: 'Changing even 1 comma in a 500-page PDF completely scrambles ~50% of bits in its SHA-256 checksum (Avalanche Effect).',
      technical: 'Linux ISOs publish a 64-hex-char SHA-256 checksum so users verify zero download corruption or tampering.',
    },
    comparisonTable: {
      title: 'MD5 vs. SHA-1 vs. SHA-256 vs. SHA-3',
      headers: ['Algorithm', 'Digest Size', 'Block / Construction', 'Security Status'],
      rows: [
        ['MD5', '128 bits', '512-bit Merkle–Damgård (4×16)', 'Broken (collisions in seconds)'],
        ['SHA-1', '160 bits', '512-bit Merkle–Damgård (80 steps)', 'Deprecated (SHAttered collision)'],
        ['SHA-256', '256 bits', '512-bit Merkle–Damgård (64 steps)', 'Secure modern standard'],
        ['SHA-3', '224–512 bits', 'Keccak Sponge construction', 'Secure modern alternative'],
      ],
    },
    applications: ['Git commit hashes & software checksums', 'Digital signatures & Bitcoin proof-of-work (SHA-256)'],
    examPrep: {
      keyDefinitions: ['Collision Resistance: Computational infeasibility of finding any two distinct messages x ≠ y such that H(x) = H(y).'],
      pointsToRemember: ['State all 3 hash security properties + MD5 7-step outline + SHA merits & demerits (Unit III Q5, Q6).'],
      shortQuestions: [{ q: 'Why shouldn’t passwords be hashed with raw SHA-256 alone?', a: 'SHA-256 is optimized for speed (billions of GPU hashes/sec); passwords need slow salted memory-hard KDFs like bcrypt or Argon2.' }],
      longQuestions: [
        {
          q: 'What is MD5? Explain MD5 with diagram, and explain SHA with merits and demerits.',
          pyqRef: 'Unit III Q5, Q6 · Extra Q1',
          outline: ['Define 3 properties of cryptographic hash', 'Explain MD5 7-step outline + diagram', 'Explain SHA-1/SHA-2/SHA-3 & merits/demerits', 'Include MD5 vs SHA table'],
        },
      ],
      diagramToPractice: 'Message → Pad+Length → 512-bit Blocks → Compression Rounds → Digest',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.3', label: '3.3 Birthday Attack' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Digital Signatures' },
    ],
  },

  '3.3': {
    topicId: '3.3',
    introduction: {
      definition:
        'The Birthday Attack exploits the Birthday Paradox of probability to find a hash collision (`H(x₁) = H(x₂)`) in roughly `2^(n/2)` evaluations rather than `2ⁿ` brute-force steps.',
      importance:
        'Dictates why cryptographic hashes must be at least 256 bits long (`2¹²⁸` collision work) rather than 128 bits (`2⁶⁴` work).',
      relevance:
        'Core theoretical justification behind retiring 128-bit MD5 and 160-bit SHA-1.',
    },
    formula: {
      title: 'Birthday Attack Collision Complexity',
      expression: `Collision Search Effort ≈ √(π/2 · 2ⁿ) ≈ 1.25 · 2^(n/2)
Preimage Search Effort = 2ⁿ`,
      variables: [
        { symbol: 'n', meaning: 'Hash digest output length in bits (e.g., 128 for MD5, 256 for SHA-256).' },
        { symbol: '2^(n/2)', meaning: 'Expected hash evaluations for >50% chance of finding two colliding inputs.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Why Collisions Are Quadratically Easier Than Preimages',
        paragraphs: [
          'In a Preimage attack, you have one fixed target hash `h` and need `2ⁿ` trials on average. In a Birthday collision attack, you generate two pools of messages (e.g., `2^(n/2)` innocent contracts and `2^(n/2)` altered contracts) and check for ANY matching hash pair—giving `(2^(n/2))² = 2ⁿ` pairwise comparisons!',
        ],
      },
    ],
    examples: {
      beginner: 'In a room of just 23 people, there are `23×22/2 = 253` pairs—giving a >50% chance two people share a birthday even though there are 365 days.',
      technical: 'A 64-bit hash sounds huge (`1.8×10¹⁹`), yet a Birthday Attack breaks it in only `2³² ≈ 4.3 billion` hashes—taking seconds on a laptop!',
      numerical: {
        problem: 'Compare Birthday Attack vs Preimage Attack complexity for 128-bit MD5 and 256-bit SHA-256.',
        steps: [
          'MD5 (n = 128): Preimage work = 2¹²⁸, Birthday collision work = 2^(128/2) = 2⁶⁴ operations.',
          'SHA-256 (n = 256): Preimage work = 2²⁵⁶, Birthday collision work = 2^(256/2) = 2¹²⁸ operations.',
        ],
        finalMeaning: '2⁶⁴ is reachable by cluster hardware, whereas 2¹²⁸ remains infeasible—making SHA-256 safe.',
      },
    },
    applications: ['Selecting minimum digest lengths in PKI & blockchain standards', 'Designing collision-resistant signing workflows'],
    examPrep: {
      keyDefinitions: ['Birthday Attack: Collision-finding attack using pair-matching probability to break an n-bit hash in O(2^(n/2)) steps.'],
      pointsToRemember: ['Always contrast `2ⁿ` (Preimage) vs `2^(n/2)` (Collision) explicitly!'],
      shortQuestions: [{ q: 'How many bits must a hash have for 128-bit collision security?', a: 'At least 256 bits (`256 / 2 = 128`).' }],
      longQuestions: [
        {
          q: 'Explain Birthday Attack on cryptographic hash functions and its impact on MD5 vs SHA-256.',
          outline: ['Explain Birthday Paradox intuition (23 people)', 'Show two-pool contract forgery scenario', 'Derive 2^(n/2) bound', 'Compare MD5 (2⁶⁴) vs SHA-256 (2¹²⁸)'],
        },
      ],
      diagramToPractice: '2^(n/2) Honest Variants vs. 2^(n/2) Fraud Variants Matching Diagram',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.2', label: '3.2 MD5 & SHA Hash' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Digital Signatures' },
    ],
  },

  '3.4': {
    topicId: '3.4',
    introduction: {
      definition:
        'A Digital Signature binds a sender’s identity to a message hash using the sender’s Private Key so anyone holding the Public Key can verify integrity, origin authentication, and Non-Repudiation—standardized in DSS / DSA and ElGamal/RSA/ECDSA schemes.',
      importance:
        'Directly tested in RGPV Unit III Q2 ("Describe Digital Signature Standard (DSS)") and Extra Q3.',
      relevance:
        'Powers HTTPS server authentication, OS software updates, Git commit verification, and e-contracts.',
    },
    formula: {
      title: 'DSA (FIPS 186) Signing & Verification Equations',
      expression: `Public Params: (p, q, g),  Private Key: x,  Public Key: y = g^x mod p
Sign M (fresh random k):
  r = (g^k mod p) mod q
  s = k⁻¹ · (H(M) + x·r) mod q
Verify (r, s):
  w = s⁻¹ mod q,  u1 = H(M)·w mod q,  u2 = r·w mod q
  v = ((g^u1 · y^u2) mod p) mod q   ⇒   Valid iff v == r`,
      variables: [
        { symbol: 'H(M)', meaning: 'Cryptographic hash digest of message M (e.g., SHA-256).' },
        { symbol: 'k', meaning: 'Secret per-message random nonce (REUSING k REVEALS PRIVATE KEY x!).' },
        { symbol: '(r, s)', meaning: 'Two-part DSA signature pair.' },
      ],
    },
    detailedSections: [
      {
        heading: 'Why Digital Signatures Hash First & Nonce-Reuse Hazard',
        paragraphs: [
          'Signing raw large files with modular exponentiation is slow; instead, we compute `H(M)` first and sign the compact digest. Crucially, in DSA/ElGamal/ECDSA, if the same random `k` is ever reused for two different messages `M1, M2`, an attacker sees identical `r` and solves two linear equations to recover private key `x` immediately (famous Sony PS3 ECDSA hack).',
        ],
      },
    ],
    examples: {
      beginner: 'Hashing + signing is like writing a fingerprint summary of a 100-page contract and sealing that summary with your unique private wax stamp.',
      technical: 'Every HTTPS website sends a TLS CertificateVerify signature proving it actually owns the private key matching its X.509 certificate.',
    },
    comparisonTable: {
      title: 'MAC vs. Digital Signature',
      headers: ['Property', 'Symmetric MAC / HMAC', 'Digital Signature (DSA / RSA)'],
      rows: [
        ['Key Used', 'Shared secret K', 'Private key PR (sign) / Public key PU (verify)'],
        ['Integrity & Origin Auth', 'Yes (between secret holders)', 'Yes (publicly verifiable by anyone)'],
        ['Non-Repudiation', 'No (receiver also holds K)', 'Yes (only sender holds PR)'],
      ],
    },
    applications: ['Code signing & OS package verification', 'TLS certificates & Aadhaar/e-Sign PDFs'],
    examPrep: {
      keyDefinitions: ['DSS (Digital Signature Standard): U.S. federal standard defining DSA, RSA, and ECDSA digital-signature generation and verification.'],
      pointsToRemember: ['Warn explicitly about never reusing per-message secret `k` in DSA!'],
      shortQuestions: [{ q: 'Why does a Digital Signature provide Non-Repudiation while HMAC does not?', a: 'Only the signer owns the private key; in HMAC both sender and receiver share the same secret key.' }],
      longQuestions: [
        {
          q: 'Describe Digital Signature Standard (DSS / DSA) signing and verification with properties.',
          pyqRef: 'Unit III Q2 · Extra Q3',
          outline: ['Define Digital Signatures & 3 security guarantees', 'Draw Hash → Sign(PR) / Verify(PU) diagram', 'Explain DSA parameters (p,q,g,x,y) & (r,s) steps', 'Warn about k-reuse pitfall'],
        },
      ],
      diagramToPractice: 'Message → Hash → Sign(PR_A) → (M, Sig) → Verify(PU_A)',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.1', label: '3.1 MAC, HMAC & CMAC' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 X.509 & PKI' },
    ],
  },

  '3.5': {
    topicId: '3.5',
    introduction: {
      definition:
        'Kerberos is a trusted third-party network authentication protocol using symmetric-key encryption and time-stamped tickets—Authentication Server (AS), Ticket-Granting Server (TGS), and Application Server (V)—to deliver Single Sign-On over insecure networks.',
      importance:
        'Eliminates sending plaintext passwords repeatedly across campus or enterprise networks.',
      relevance:
        'Powers Microsoft Active Directory, enterprise Windows/Linux logins, and Hadoop cluster security.',
    },
    detailedSections: [
      {
        heading: 'Key Distribution Center (KDC) Roles & Anti-Replay Design',
        paragraphs: [
          'The centralized Key Distribution Center consists of two logical services sharing a secret database: the Authentication Server (AS), which verifies initial user identity once at login to issue a Ticket-Granting Ticket (`TGT`), and the Ticket-Granting Server (TGS), which exchanges that `TGT` for short-lived service tickets (`T_v`).',
          'Because a stolen ticket copied off the wire could otherwise be replayed, Kerberos requires every ticket presentation to be accompanied by a fresh client-encrypted `Authenticator` containing the client ID and an NTP-synchronized timestamp.',
        ],
        bullets: [
          { lead: 'Realm Isolation', text: 'Supports cross-realm trust keys so a user authenticated in Realm A can securely access services in Realm B.' },
          { lead: 'Forwardable / Renewable Tickets', text: 'Long-running batch jobs (like Spark on YARN) renew tickets cleanly without user intervention.' },
        ],
      },
    ],
    workingMechanism: {
      title: '6-Message Kerberos v5 Ticket Exchange',
      steps: [
        { step: '1–2. AS Exchange (Login Once)', detail: 'Client requests AS; AS replies with session key `K_{c,tgs}` (encrypted with user password key `K_c`) and Ticket-Granting Ticket `TGT` (encrypted with `K_tgs`).' },
        { step: '3–4. TGS Exchange (Per-Service)', detail: 'Client sends `TGT` + fresh timestamp Authenticator to TGS; TGS returns Service Ticket `T_v` + session key `K_{c,v}`.' },
        { step: '5–6. Server V Exchange (Mutual Auth)', detail: 'Client presents `T_v` + Authenticator to Server V; V verifies timestamp (preventing replay) and optionally replies proving mutual identity.' },
      ],
    },
    examples: {
      beginner: 'At an amusement park, you show ID once at the entrance booth (AS) to buy a wristband (TGT), trade tickets at the kiosk (TGS) for ride passes, and hand passes to ride operators (V).',
      technical: 'A secured Hadoop cluster issues Kerberos TGTs via `kinit` so Spark, Hive, and HDFS daemons authenticate users automatically without re-entering passwords.',
    },
    prosCons: {
      advantages: ['Passwords never cross the network', 'True Single Sign-On + mutual authentication'],
      disadvantages: ['Requires synchronized clocks (NTP) to prevent replay attacks', 'KDC (AS + TGS) is a critical single point of failure unless replicated'],
    },
    applications: ['Microsoft Active Directory enterprise SSO', 'Secured Hadoop/Spark/Kafka cluster authentication'],
    examPrep: {
      keyDefinitions: ['TGT (Ticket-Granting Ticket): Encrypted credential issued by AS allowing a client to request multiple service tickets from TGS without re-typing passwords.'],
      pointsToRemember: ['Mention synchronized timestamps (Authenticators) as the anti-replay mechanism!'],
      shortQuestions: [{ q: 'Why does Kerberos need synchronized clocks?', a: 'Tickets and Authenticators include lifetimes and timestamps; clock skew breaks replay protection.' }],
      longQuestions: [
        {
          q: 'Explain Kerberos Authentication Protocol (AS, TGS, TGT, and Server V exchange).',
          outline: ['Define Kerberos & KDC components', 'Draw Client ↔ AS ↔ TGS ↔ Server V 6-step diagram', 'Trace ticket & session key contents', 'Note clock-sync & KDC availability considerations'],
        },
      ],
      diagramToPractice: 'Client → AS (TGT) → TGS (Service Ticket) → App Server V',
    },
    relatedTopics: [
      { unitCode: 'U3', topicId: '3.6', label: '3.6 X.509 & PKI' },
      { unitCode: 'U5', topicId: '5.6', label: '5.6 SSO & Security Cases' },
    ],
  },

  '3.6': {
    topicId: '3.6',
    introduction: {
      definition:
        'Public Key Infrastructure (PKI) binds real-world identities to public keys using CA-signed X.509 Digital Certificates, solving the trust problem across four public-key distribution methods.',
      importance:
        'Directly tested in RGPV Unit III Q3 ("Explain methods of public-key distribution") and Unit IV Q3 (X.509 certification processing).',
      relevance:
        'Every padlock icon in Chrome/Edge/Safari relies on X.509 certificate chains and CRL/OCSP revocation.',
    },
    detailedSections: [
      {
        heading: '4 Public-Key Distribution Methods & X.509 Chain',
        paragraphs: [
          '1. Public Announcement (broadcast openly—vulnerable to forgery). 2. Publicly Available Directory (trusted directory, bottleneck/tamper target). 3. Public-Key Authority (online authority signs real-time requests—high latency). 4. Public-Key Certificates (X.509): offline/root Certificate Authority signs `(Subject, PublicKey, Validity)` once so anyone verifies it locally without contacting the CA per connection!',
          'If a private key leaks before expiry, CAs publish serial numbers on a Certificate Revocation List (CRL) or answer real-time OCSP queries.',
        ],
      },
    ],
    examples: {
      beginner: 'An X.509 certificate is like a government passport: it binds your photo (Public Key) and name (Domain) via an official unforgeable stamp (CA Signature) with an expiry date.',
      technical: 'Browser verifies `software-architecture-two.vercel.app` cert → Intermediate CA cert → built-in Root CA store + checks OCSP status.',
    },
    comparisonTable: {
      title: 'Public-Key Distribution Methods',
      headers: ['Method', 'Online Lookup Needed?', 'Forgery Resistance'],
      rows: [
        ['Public Announcement', 'No', 'None (vulnerable to MITM)'],
        ['Public Directory', 'Yes (every lookup)', 'Depends on directory security'],
        ['Public-Key Authority', 'Yes (every session)', 'High (signed responses)'],
        ['X.509 Certificates (PKI)', 'No (offline CA verify)', 'High (CA signature + CRL/OCSP)'],
      ],
    },
    applications: ['HTTPS TLS web certificates (Let’s Encrypt, DigiCert)', 'S/MIME corporate email & code signing'],
    examPrep: {
      keyDefinitions: ['X.509 Certificate: Standardized digital document signed by a Certificate Authority binding an identity to a public key.'],
      pointsToRemember: ['List all 4 public-key distribution methods (Unit III Q3) + CRL vs OCSP revocation.'],
      shortQuestions: [{ q: 'Compare CRL and OCSP.', a: 'CRL downloads a periodic batch list of revoked serial numbers; OCSP queries real-time status for one specific certificate.' }],
      longQuestions: [
        {
          q: 'Explain the four methods of public-key distribution and X.509 PKI certificate validation.',
          pyqRef: 'Unit III Q3 · Unit IV Q3',
          outline: ['Contrast all 4 distribution methods in table', 'List X.509 certificate fields', 'Explain Root→Intermediate→Leaf CA chain validation', 'Explain CRL & OCSP revocation'],
        },
      ],
      diagramToPractice: 'Root CA → Intermediate CA → Server X.509 Cert Verification Chain',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
      { unitCode: 'U5', topicId: '5.2', label: '5.2 S/MIME Security' },
    ],
  },

  '4.1': {
    topicId: '4.1',
    introduction: {
      definition:
        'Web Security protects HTTP web applications and transport channels against eavesdropping, session hijacking, DNS/ARP spoofing, and network tampering using HTTPS (HTTP over TLS), HSTS, and network perimeter Firewalls.',
      importance:
        'Tested in RGPV Unit IV Q1 ("What is a firewall? Explain types") and Extra Q1 ("Footprinting tools").',
      relevance:
        'Every modern login, banking session, and REST API requires HTTPS plus layered firewall/WAF filtering.',
    },
    detailedSections: [
      {
        heading: 'HTTPS Architecture & Firewall Taxonomy',
        paragraphs: [
          'HTTPS wraps standard HTTP inside a TLS tunnel on TCP port 443, authenticating the server via X.509 certificates and encrypting URLs, headers, cookies, and payloads. HSTS (`Strict-Transport-Security`) prevents SSL-stripping downgrades.',
          'Network Firewalls enforce traffic rules across 5 evolutionary types: Packet-Filtering (stateless IP/port headers), Stateful Inspection (tracks valid TCP/UDP connection tables), Circuit-Level Gateway (SOCKS session checks), Application/Proxy Firewall (inspects HTTP/DNS payloads), and Next-Generation Firewall (NGFW combining stateful + DPI + IPS).',
        ],
      },
    ],
    examples: {
      beginner: 'Packet filtering is a guard checking ID badges at the door; Stateful inspection remembers who walked out so replies match open requests; Application proxy inspects the contents of the briefcase.',
      technical: 'Authorized defenders run `whois`, `nslookup`, and `dig` (footprinting tools) to audit exposed public DNS records before attackers exploit misconfigured subdomains.',
    },
    comparisonTable: {
      title: 'Firewall Types Compared',
      headers: ['Firewall Type', 'OSI Layer', 'What It Inspects'],
      rows: [
        ['Packet-Filtering', 'Network / Transport (3–4)', 'Stateless IP, port & protocol headers'],
        ['Stateful Inspection', 'Network / Transport (3–4)', 'Active connection state table + headers'],
        ['Circuit-Level Gateway', 'Session / Transport', 'TCP handshake & session validity'],
        ['Application / Proxy', 'Application (Layer 7)', 'Full HTTP/SMTP/FTP commands & payloads'],
        ['NGFW', 'Layers 3–7', 'Stateful + DPI + IPS + Threat Intel'],
      ],
    },
    applications: ['Web Application Firewalls (WAF) & Cloud Security Groups', 'HTTPS enforcement via HSTS'],
    examPrep: {
      keyDefinitions: ['Stateful Firewall: Network firewall tracking active connection state tables rather than evaluating each packet in isolation.'],
      pointsToRemember: ['Name all 5 firewall types + limitations (cannot stop insider leaks or uninspected encrypted malware).'],
      shortQuestions: [{ q: 'What are Footprinting tools?', a: 'Authorized recon utilities like WHOIS, nslookup, and dig used to inspect public domain and DNS records (Extra Q1).' }],
      longQuestions: [
        {
          q: 'What is a firewall? Explain its five types and limitations.',
          pyqRef: 'Unit IV Q1 · Extra Q3',
          outline: ['Define Firewall & web threats', 'Explain all 5 firewall types with OSI layers', 'Include comparison table', 'State firewall limitations (defense-in-depth)'],
        },
      ],
      diagramToPractice: 'Internet → Packet/Stateful/NGFW Firewall → DMZ / Web Server',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
      { unitCode: 'U5', topicId: '5.6', label: '5.6 XSS & Web Defense' },
    ],
  },

  '4.2': {
    topicId: '4.2',
    introduction: {
      definition:
        'SSL/TLS (Transport Layer Security) sits between TCP and Application protocols (HTTP/SMTP) to deliver server/client authentication, confidentiality, and integrity via two sub-protocols: the Handshake Protocol and the Record Protocol.',
      importance:
        'Tested directly in RGPV Extra Q2 ("Explain SSL handshake steps for establishing a new session") and Extra Q1.',
      relevance:
        'Secures 95%+ of global internet web traffic (TLS 1.2 & TLS 1.3).',
    },
    detailedSections: [
      {
        heading: 'SSL/TLS Handshake vs. TLS Record Protocol',
        paragraphs: [
          'The Handshake Protocol establishes trust and symmetric keys: (1) `ClientHello` (versions, cipher suites, random nonce), (2) `ServerHello` (chosen suite + server nonce), (3) `Certificate` (server X.509 chain), (4) `Key Exchange` (ECDHE/RSA shared secret), (5) `Finished` (authenticated transcript check), and (6) Encrypted Application Data.',
          'Once established, the Record Protocol fragments messages into ≤ 16 KB blocks, attaches an AEAD/HMAC integrity tag, encrypts with AES-GCM/ChaCha20, and prepends a 5-byte record header. Note: Legacy SSLv2/v3 are obsolete; modern systems enforce TLS 1.2/1.3 (TLS 1.3 cuts handshake to 1-RTT!).',
        ],
      },
    ],
    examples: {
      beginner: 'Handshake = two spies agreeing on a language and verifying IDs at the start; Record Protocol = speaking in that secret code for the rest of the meeting.',
      technical: 'Cipher suite `TLS_AES_128_GCM_SHA256` uses ECDHE for forward-secret key agreement, AES-128-GCM for authenticated encryption, and SHA-256 for key derivation.',
    },
    applications: ['HTTPS (Port 443)', 'SMTPS / IMAPS email transport & FTPS'],
    examPrep: {
      keyDefinitions: ['TLS Record Protocol: Lower TLS layer providing fragmentation, MAC/AEAD integrity, and symmetric encryption for application traffic.'],
      pointsToRemember: ['Draw the 6-step Client ↔ Server handshake diagram cleanly!'],
      shortQuestions: [{ q: 'How is TLS 1.3 faster than TLS 1.2?', a: 'TLS 1.3 removes legacy RSA key transport & static ciphers, completing key exchange in 1 round-trip (1-RTT).' }],
      longQuestions: [
        {
          q: 'Explain SSL/TLS handshake steps for establishing a new session and the TLS Record Protocol.',
          pyqRef: 'Extra Q1, Q2',
          outline: ['Define TLS placement over TCP', 'Draw 6-step ClientHello → ServerHello → Cert → KeyExch → Finished diagram', 'Explain Record Protocol steps', 'Note SSL deprecation vs TLS 1.2/1.3'],
        },
      ],
      diagramToPractice: 'ClientHello / ServerHello / Certificate / KeyExchange / Finished Sequence',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 Web Threats & HTTPS' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 X.509 & PKI' },
    ],
  },

  '4.3': {
    topicId: '4.3',
    introduction: {
      definition:
        'SSH (Secure Shell) is a cryptographic network protocol replacing insecure Telnet/rlogin/FTP with an encrypted, mutually authenticated remote login and file-transfer channel over TCP port 22.',
      importance:
        'Separates server authentication, user authentication, and channel multiplexing into three clean protocol layers.',
      relevance:
        'Used daily by every software engineer and DevOps team to administer Linux servers, Git repositories, and secure tunnels.',
    },
    detailedSections: [
      {
        heading: 'Three Layers of the SSH Architecture',
        paragraphs: [
          '1. SSH Transport Layer Protocol (`SSH-TRANS`): runs atop TCP port 22, verifies server host key (TOFU / known_hosts), negotiates Diffie-Hellman/ECDH session key, and provides AES/ChaCha20 encryption + HMAC.',
          '2. SSH User Authentication Protocol (`SSH-USERAUTH`): runs inside the encrypted transport tunnel to authenticate the client via `publickey` (RSA/Ed25519 signature), `password`, or `keyboard-interactive`.',
          '3. SSH Connection Protocol (`SSH-CONNECT`): multiplexes multiple bi-directional logical channels over a single TCP connection—interactive terminals, `SFTP`/`SCP` file transfers, and local/remote TCP port forwarding (`ssh -L`).',
        ],
      },
    ],
    diagram: {
      title: 'Diagram: Three-Layer SSH Protocol Stack',
      nodes: [
        { title: 'TCP Port 22', subtitle: 'Transport Base', note: 'Reliable byte stream across the network.', tone: 'primary' },
        { title: '1. SSH-TRANS', subtitle: 'Server Auth + DH', note: 'Verifies host key & establishes symmetric encrypted tunnel.', tone: 'secondary' },
        { title: '2. SSH-USERAUTH', subtitle: 'Client Auth', note: 'PublicKey (Ed25519/RSA) or password inside encrypted tunnel.', tone: 'primary' },
        { title: '3. SSH-CONNECT', subtitle: 'Multiplex Channels', note: 'Shell, SFTP file transfer & port forwarding over 1 connection.', tone: 'success' },
      ],
      explanation: 'SSH layers Transport security, User authentication, and Connection channel multiplexing cleanly over TCP port 22.',
    },
    examples: {
      beginner: 'Telnet sends your admin password in plain readable text; SSH locks the entire terminal session inside an encrypted pipe first before sending credentials.',
      technical: '`ssh -L 5432:db.internal:5432 bastion@prod` creates an encrypted port-forwarded tunnel across `SSH-CONNECT` to access an internal PostgreSQL instance safely.',
    },
    comparisonTable: {
      title: 'Telnet vs. SSH vs. TLS',
      headers: ['Protocol', 'Port', 'Encryption & Auth', 'Primary Use'],
      rows: [
        ['Telnet', '23', 'None (cleartext)', 'Obsolete legacy testing only'],
        ['SSH', '22', 'Host key + User PublicKey + DH/AES', 'Remote shell, Git, SFTP, port tunnels'],
        ['TLS', '443 (HTTPS)', 'X.509 CA Certs + ECDHE/AES-GCM', 'Web, APIs & email transport'],
      ],
    },
    applications: ['Cloud server administration (AWS EC2/Linux)', 'Git-over-SSH & SFTP automated transfers'],
    examPrep: {
      keyDefinitions: ['SSH Connection Layer: Top SSH layer multiplexing interactive shells, SFTP, and port-forwarding channels over one encrypted session.'],
      pointsToRemember: ['Name all 3 SSH layers in exact bottom-up order: Transport → User Authentication → Connection.'],
      shortQuestions: [{ q: 'How does SSH prevent password sniffing unlike Telnet?', a: 'SSH-TRANS encrypts the channel via Diffie-Hellman BEFORE SSH-USERAUTH transmits any login credentials.' }],
      longQuestions: [
        {
          q: 'Explain SSH architecture and the role of Transport, User Authentication, and Connection layers.',
          outline: ['Define SSH & contrast with Telnet', 'Draw 3-layer stack diagram', 'Detail SSH-TRANS, SSH-USERAUTH & SSH-CONNECT', 'Mention SFTP & port forwarding'],
        },
      ],
      diagramToPractice: 'SSH Stack (TCP → Transport → UserAuth → Connection Channels)',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.2', label: '4.2 SSL / TLS Protocol' },
      { unitCode: 'U5', topicId: '5.3', label: '5.3 IPsec Modes' },
    ],
  },

  '4.4': {
    topicId: '4.4',
    introduction: {
      definition:
        'Wireless LANs face unique broadcast-medium security threats—passive sniffing, Rogue Access Points, Evil Twins, and Deauthentication floods—which completely broke the legacy WEP (Wired Equivalent Privacy) protocol.',
      importance:
        'Understanding exactly why WEP failed explains every design choice in modern WPA2/WPA3 Wi-Fi security.',
      relevance:
        'Essential wireless networking & cybersecurity exam topic.',
    },
    detailedSections: [
      {
        heading: 'Four Fatal Flaws of WEP (802.11 Legacy)',
        paragraphs: [
          '1. Short 24-bit Initialization Vector (IV): Only `16.7 million` IVs exist—on a busy Wi-Fi network, IVs repeat within hours (50% collision after ~5,000 packets!), letting attackers XOR two ciphertexts to cancel the RC4 keystream.',
          '2. Weak RC4 Key Scheduling (FMS/PTW Attack): Prepending the 24-bit IV directly to the static shared key leaks key bytes statistically in under 60 seconds.',
          '3. Non-Cryptographic CRC-32 Integrity (ICV): CRC-32 is linear, allowing attackers to flip bits in ciphertext and adjust CRC deterministically.',
          '4. Static Shared Keys: No per-user session keys or automated re-keying.',
        ],
      },
    ],
    examples: {
      beginner: 'An Evil Twin broadcasts the same Wi-Fi name ("Airport_Free_WiFi") with a stronger signal so phones auto-connect to the attacker’s laptop.',
      technical: 'Capturing ~40,000 WEP ARP packets lets tools like `aircrack-ng` recover the full WEP key mathematically in under a minute.',
    },
    comparisonTable: {
      title: 'WEP vs. WPA (TKIP) vs. WPA2 (IEEE 802.11i / CCMP)',
      headers: ['Feature', 'WEP (Broken)', 'WPA (Transitional)', 'WPA2 / 802.11i (Standard)'],
      rows: [
        ['Cipher', 'RC4 (40/104-bit)', 'RC4 + Per-packet key mixing', 'AES-128 (CCMP)'],
        ['IV / Packet Number', '24-bit IV (collides fast)', '48-bit IV', '48-bit Packet Number (PN)'],
        ['Integrity Check', 'Linear CRC-32 (weak)', 'Michael MIC (64-bit)', 'AES CBC-MAC (cryptographic)'],
        ['Key Management', 'Static shared key', '4-Way Handshake (PSK/802.1X)', '4-Way Handshake (PMK → PTK/GTK)'],
      ],
    },
    applications: ['Auditing & decommissioning legacy WEP devices', 'Protecting corporate Wi-Fi against Evil Twin APs'],
    examPrep: {
      keyDefinitions: ['Evil Twin Attack: Rogue wireless access point spoofing a legitimate SSID to intercept user traffic.'],
      pointsToRemember: ['Cite all 4 WEP flaws: 24-bit IV collision, RC4 key concatenation, linear CRC-32, and static keys.'],
      shortQuestions: [{ q: 'Why did WEP’s CRC-32 fail as an integrity check?', a: 'CRC-32 is linear rather than cryptographic, so flipping bits in encrypted traffic can be compensated without knowing the key.' }],
      longQuestions: [
        {
          q: 'Discuss wireless network security threats and explain why WEP failed.',
          outline: ['Explain wireless broadcast threats (Sniffing, Rogue AP, Evil Twin, Deauth)', 'Detail all 4 WEP cryptographic flaws', 'Include WEP vs WPA vs WPA2 table'],
        },
      ],
      diagramToPractice: 'WEP 24-bit IV || Key → RC4 vs. Plaintext ⊕ CRC-32 Flaw',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.5', label: '4.5 IEEE 802.11i (WPA2)' },
      { unitCode: 'U5', topicId: '5.1', label: '5.1 Honeypots & Defense' },
    ],
  },

  '4.5': {
    topicId: '4.5',
    introduction: {
      definition:
        'IEEE 802.11i (Robust Security Network / WPA2) secures wireless LANs using AES-CCMP authenticated encryption, 802.1X/EAP authentication (Enterprise) or Pre-Shared Key (Personal), and a fresh 4-Way Handshake deriving per-session keys.',
      importance:
        'Fixed every cryptographic flaw of WEP by replacing RC4/CRC-32 with 128-bit AES-CTR + CBC-MAC (CCMP) and per-session key hierarchies.',
      relevance:
        'Secures virtually all university, corporate, and home Wi-Fi routers globally (extended by WPA3 SAE).',
    },
    detailedSections: [
      {
        heading: 'IEEE 802.11i Five Phases & CCMP Frame Security',
        paragraphs: [
          'An IEEE 802.11i association progresses through five structured phases: Discovery (beacon/probe capabilities), Authentication (IEEE 802.1X/EAP or PSK), Key Generation & Distribution (the 4-Way Handshake deriving PTK and GTK), Protected Data Transfer (AES-CCMP), and Connection Termination.',
          'AES-CCMP combines Counter mode (CTR) for confidentiality with CBC-MAC for origin authentication and integrity over both the MPDU payload and immutable MAC header fields, guarded against replay by a 48-bit incrementing Packet Number (PN).',
        ],
        bullets: [
          { lead: 'PMK to PTK Separation', text: 'Separates long-lived authentication credentials (PMK) from ephemeral per-session encryption/MIC keys (PTK).' },
          { lead: 'Enterprise vs Personal', text: 'Enterprise mode uses RADIUS + EAP-TLS/PEAP for per-user certificates; Personal uses a shared passphrase.' },
        ],
      },
    ],
    workingMechanism: {
      title: 'IEEE 802.11i Key Hierarchy & 4-Way Handshake',
      steps: [
        { step: '0. Establish PMK', detail: 'Derive Pairwise Master Key from PSK (Personal) or RADIUS 802.1X EAP server (Enterprise).' },
        { step: '1. Message 1 (AP → STA)', detail: 'AP sends random `ANonce` to Client Station (STA).' },
        { step: '2. Message 2 (STA → AP)', detail: 'STA generates `SNonce`, derives fresh Pairwise Transient Key `PTK = PRF(PMK, ANonce, SNonce, MAC_AP, MAC_STA)`, and replies with `SNonce` + MIC.' },
        { step: '3. Message 3 (AP → STA)', detail: 'AP derives identical `PTK`, verifies MIC, and sends encrypted Group Temporal Key `GTK` (for broadcast/multicast).' },
        { step: '4. Message 4 (STA → AP)', detail: 'STA acknowledges and both install `PTK` & `GTK` for AES-CCMP frame encryption.' },
      ],
    },
    examples: {
      beginner: 'Even if 100 students know the same campus Wi-Fi password (PMK), the 4-Way Handshake mixes unique random ANonce/SNonce values so every laptop gets its own private encryption key (`PTK`).',
      technical: 'CCMP encrypts 802.11 payloads with AES-128-CTR and authenticates both header and payload via AES-CBC-MAC using a 48-bit monotonic Packet Number preventing replay.',
    },
    applications: ['Campus & Enterprise 802.1X RADIUS Wi-Fi', 'Home WPA2/WPA3 routers'],
    examPrep: {
      keyDefinitions: ['CCMP: Counter Mode with CBC-MAC Protocol—AES-based authenticated encryption standard mandatory in IEEE 802.11i (WPA2).'],
      pointsToRemember: ['Know the exact 4-Way Handshake messages: ANonce → SNonce+MIC → GTK+MIC → ACK.'],
      shortQuestions: [{ q: 'Difference between PTK and GTK in 802.11i?', a: 'PTK encrypts unicast traffic between AP and one client; GTK encrypts broadcast/multicast traffic shared across associated clients.' }],
      longQuestions: [
        {
          q: 'Explain IEEE 802.11i (RSN/WPA2) architecture, CCMP, and the 4-Way Handshake.',
          outline: ['Define 802.11i RSN & Personal vs Enterprise modes', 'Explain AES-CCMP (CTR + CBC-MAC)', 'Draw 4-Way Handshake diagram (ANonce, SNonce, PTK, GTK)', 'Contrast TKIP vs CCMP'],
        },
      ],
      diagramToPractice: 'AP ↔ STA 4-Way Handshake (ANonce / SNonce+MIC / GTK+MIC / ACK)',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.4', label: '4.4 Wireless & WEP Flaws' },
      { unitCode: 'U2', topicId: '2.1', label: '2.1 Block Cipher Modes' },
    ],
  },

  '5.1': {
    topicId: '5.1',
    introduction: {
      definition:
        'PGP (Pretty Good Privacy), created by Phil Zimmermann, secures email and files end-to-end across five services—Authentication, Confidentiality, Compression (ZIP), Email Compatibility (Radix-64), and Segmentation—using a decentralized Web of Trust.',
      importance:
        'Heavily tested in RGPV Unit IV Q2 (Session/Public/Private keys in PGP) and Unit IV Q5 (Why PGP compresses & why before encryption).',
      relevance:
        'Standard in OpenPGP/GPG for encrypted email, signed Git commits, and Linux package verification.',
    },
    detailedSections: [
      {
        heading: 'Why Sign First, Then Compress (ZIP), Then Encrypt, Then Radix-64',
        paragraphs: [
          '1. Sender hashes plaintext (`SHA`) and signs digest with Sender’s Private Key (`PR_A`). 2. Sender compresses `(Message || Signature)` with ZIP BEFORE encryption because encrypted output looks random and cannot be compressed—and compressing after signing keeps message + signature bundled together.',
          '3. Sender generates a one-time random symmetric Session Key (`K_s`) to encrypt the compressed bundle via AES/CAST-128, then encrypts `K_s` with Recipient’s Public Key (`PU_B`). 4. Radix-64 (Base64) turns binary ciphertext into printable 7-bit ASCII so legacy SMTP relays don’t corrupt bytes.',
        ],
      },
    ],
    examples: {
      beginner: 'Signing first = putting your signature on the paper; ZIP = folding the paper small; Session Key + PU_B = locking it inside a fast steel box and putting the box key in a padlock only Bob opens.',
      technical: 'Instead of relying on commercial CAs, PGP uses a decentralized Web of Trust where developers sign each other’s keys at key-signing parties.',
    },
    applications: ['GnuPG signed Debian/Ubuntu `.deb` packages', 'End-to-end encrypted whistleblower & developer emails'],
    examPrep: {
      keyDefinitions: ['Web of Trust: Decentralized trust model in PGP where users validate and sign each other’s public keys directly without a central CA.'],
      pointsToRemember: ['Explain clearly WHY ZIP runs AFTER signing and BEFORE encryption (Unit IV Q5)!'],
      shortQuestions: [{ q: 'Why does PGP use a one-time symmetric Session Key instead of encrypting the whole email with RSA?', a: 'Symmetric ciphers (AES/CAST-128) are ~1000× faster than RSA on large email bodies and attachments.' }],
      longQuestions: [
        {
          q: 'Explain session/public/private keys in PGP and why PGP compresses signature & message before encryption.',
          pyqRef: 'Unit IV Q2, Q5',
          outline: ['List 5 PGP services', 'Draw Sign → ZIP → Encrypt (K_s + PU_B) → Radix-64 pipeline', 'Explain role of Session Key vs Public/Private keys', 'Explain ZIP ordering & Web of Trust'],
        },
      ],
      diagramToPractice: 'PGP Sender Pipeline (Sign → ZIP → Symmetric Encrypt + RSA Wrap → Radix-64)',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.2', label: '5.2 S/MIME Security' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 X.509 & PKI' },
    ],
  },

  '5.2': {
    topicId: '5.2',
    introduction: {
      definition:
        'S/MIME (Secure/Multipurpose Internet Mail Extensions) extends standard MIME email with cryptographic Authentication, Integrity, Non-Repudiation, and Confidentiality using `SignedData` and `EnvelopedData` anchored by hierarchical X.509 PKI certificates.',
      importance:
        'Directly tested in RGPV Unit IV Q3 ("Explain cryptographic algorithms used in S-MIME and certification processing").',
      relevance:
        'Native enterprise email security standard built into Microsoft Outlook, Apple Mail, and government messaging systems.',
    },
    detailedSections: [
      {
        heading: 'S/MIME Algorithms & X.509 Certification Processing',
        paragraphs: [
          'Like PGP, S/MIME uses hybrid cryptography: symmetric content-encryption keys (AES / 3DES) encrypt the MIME payload, wrapped per recipient via RSA or ECDH public-key encryption, alongside SHA-256 digests and RSA/ECDSA signatures.',
          'Certificate Processing pipeline: obtain sender/recipient X.509 certificates → validate CA signature & chain up to trusted Root CA → check validity dates, email SubjectAltName, KeyUsage, and CRL/OCSP revocation → encrypt content key or verify sender signature.',
        ],
      },
    ],
    examples: {
      beginner: 'S/MIME is corporate email security backed by your company/government IT Certificate Authority, whereas PGP is community-signed peer trust.',
      technical: 'Outlook signs a quarterly financial PDF attachment using `application/pkcs7-signature` (`SignedData`) verified automatically via the corporate Active Directory CA.',
    },
    comparisonTable: {
      title: 'PGP vs. S/MIME',
      headers: ['Dimension', 'PGP / OpenPGP', 'S/MIME'],
      rows: [
        ['Trust Model', 'Decentralized Web of Trust', 'Hierarchical X.509 Certificate Authorities (PKI)'],
        ['Email Format', 'Radix-64 / PGP MIME', 'Native MIME (`SignedData`, `EnvelopedData`)'],
        ['Algorithms', 'RSA/EdDSA + AES/CAST-128 + SHA', 'RSA/ECDSA + AES/3DES + SHA-256'],
        ['Primary Adoption', 'Individuals, developers, open-source', 'Enterprises, Outlook, Exchange, governments'],
      ],
    },
    applications: ['Corporate & government signed/encrypted email', 'Automated EDI/B2B MIME payload security'],
    examPrep: {
      keyDefinitions: ['S/MIME: IETF standard adding PKI-based cryptographic signatures and encryption directly to MIME email types.'],
      pointsToRemember: ['Detail the 4-step X.509 Certificate Processing flow + PGP vs S/MIME comparison table!'],
      shortQuestions: [{ q: 'What are `SignedData` and `EnvelopedData` in S/MIME?', a: '`SignedData` wraps message + digest + signature + certs; `EnvelopedData` wraps encrypted content + encrypted per-recipient session keys.' }],
      longQuestions: [
        {
          q: 'Explain cryptographic algorithms used in S/MIME, its certificate processing, and compare it with PGP.',
          pyqRef: 'Unit IV Q3',
          outline: ['Define S/MIME & MIME integration', 'List symmetric, hash & asymmetric algorithms used', 'Detail 4-step X.509 certificate processing', 'Include PGP vs S/MIME table'],
        },
      ],
      diagramToPractice: 'S/MIME X.509 Chain Check → EnvelopedData / SignedData Flow',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.1', label: '5.1 PGP & Web of Trust' },
      { unitCode: 'U3', topicId: '3.6', label: '3.6 X.509 & PKI' },
    ],
  },

  '5.3': {
    topicId: '5.3',
    introduction: {
      definition:
        'IPsec (Internet Protocol Security) operates at the Network Layer (Layer 3) to secure all IP packets transparently to upper-layer apps, operating in either Transport Mode (host-to-host) or Tunnel Mode (site-to-site VPN gateways) governed by Security Associations (SAs).',
      importance:
        'Secures every TCP/UDP protocol simultaneously without modifying individual applications.',
      relevance:
        'Backbone of corporate site-to-site VPNs, cloud VPC interconnects, and 5G core backhaul.',
    },
    detailedSections: [
      {
        heading: 'Security Associations (SA), SPD & SAD + Transport vs. Tunnel',
        paragraphs: [
          'A Security Association (SA) is a simplex (one-way) logical connection uniquely identified by `(SPI, Dest IP, Security Protocol AH/ESP)`. Policies in the Security Policy Database (SPD) decide whether packets are bypassed, discarded, or protected using entries in the Security Association Database (SAD).',
          'In Transport Mode, the IPsec header sits AFTER the original IP header (leaving real source/dest IPs exposed). In Tunnel Mode, the ENTIRE original IP packet is encapsulated and encrypted inside a NEW outer IP header routing between VPN gateways.',
        ],
      },
    ],
    examples: {
      beginner: 'Transport Mode is sealing a letter inside a transparent outer envelope (anyone sees sender/receiver street addresses); Tunnel Mode puts the entire addressed letter inside a locked armored truck traveling between two branch offices.',
      technical: 'Connecting Bhopal branch (`10.1.0.0/16`) to Indore HQ (`10.2.0.0/16`) over the public internet uses IPsec ESP Tunnel Mode between the two edge routers.',
    },
    comparisonTable: {
      title: 'IPsec Transport Mode vs. Tunnel Mode',
      headers: ['Dimension', 'Transport Mode', 'Tunnel Mode'],
      rows: [
        ['Endpoints', 'End-host to end-host', 'VPN Gateway to VPN Gateway (or host-to-gateway)'],
        ['Original IP Header', 'Preserved & exposed for routing', 'Encrypted inside new outer IP header (ESP)'],
        ['Traffic-Analysis Defense', 'Leaks internal source/dest IPs', 'Hides internal private LAN IP addresses'],
        ['Overhead', 'Lower (single IP header)', 'Higher (+20-byte outer IPv4 header)'],
      ],
    },
    applications: ['Site-to-site corporate & cloud VPNs (AWS Site-to-Site)', 'IPv6 mandatory network-layer security'],
    examPrep: {
      keyDefinitions: ['Security Association (SA): Unidirectional IPsec agreement uniquely identified by (SPI, Destination IP, Protocol AH/ESP).'],
      pointsToRemember: ['Draw BOTH Transport Mode and Tunnel Mode packet diagrams side-by-side!'],
      shortQuestions: [{ q: 'Why does a site-to-site VPN require Tunnel Mode?', a: 'Private internal LAN IPs (`10.x.x.x`) are non-routable over the public internet and must be wrapped inside a public outer IP header.' }],
      longQuestions: [
        {
          q: 'Explain IPsec architecture, SPD/SAD/SA, and compare Transport Mode vs Tunnel Mode.',
          outline: ['Define IPsec at Layer 3', 'Explain SA, SPI, SPD & SAD', 'Draw Transport vs Tunnel packet diagrams', 'Include comparison table'],
        },
      ],
      diagramToPractice: 'IPsec Transport Mode vs. Tunnel Mode Packet Headers',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.4', label: '5.4 AH, ESP & IKE' },
      { unitCode: 'U4', topicId: '4.3', label: '4.3 SSH Architecture' },
    ],
  },

  '5.4': {
    topicId: '5.4',
    introduction: {
      definition:
        'IPsec implements packet protection through two protocols—Authentication Header (AH, Protocol 51) and Encapsulating Security Payload (ESP, Protocol 50)—and automates key negotiation via Internet Key Exchange (IKE, UDP port 500).',
      importance:
        'Directly tested in RGPV Unit IV Q4 ("Discuss Encapsulating Security Payload (ESP)").',
      relevance:
        'ESP + IKEv2 powers virtually all enterprise IPsec VPNs and mobile Always-On VPN tunnels.',
    },
    detailedSections: [
      {
        heading: 'AH vs. ESP & Two Phases of IKE',
        paragraphs: [
          'AH provides connectionless integrity, origin authentication, and anti-replay sequence numbers across both payload and immutable outer IP header fields—but NO encryption! Because NAT rewrites IP addresses, NAT breaks AH checksums.',
          'ESP provides Confidentiality (AES-GCM/CBC), origin authentication, integrity, and anti-replay via SPI, Sequence Number, Payload, Padding, Next Header, and Authentication Data (ICV)—and works smoothly through NAT via UDP encapsulation.',
          'IKE establishes keys automatically: Phase 1 builds a secure authenticated IKE SA via Diffie-Hellman; Phase 2 negotiates fast IPsec Child SAs (ESP keys) inside the Phase 1 tunnel.',
        ],
      },
    ],
    examples: {
      beginner: 'AH is a tamper-evident transparent seal (shows if anything changed, doesn’t hide it); ESP is a locked opaque vault with a tamper seal.',
      technical: 'Modern VPN gateways use IKEv2 + ESP AES-256-GCM in Tunnel Mode so packets are both encrypted and authenticated in one pass.',
    },
    comparisonTable: {
      title: 'IPsec AH vs. ESP',
      headers: ['Feature', 'Authentication Header (AH · 51)', 'Encapsulating Security Payload (ESP · 50)'],
      rows: [
        ['Confidentiality (Encryption)', 'No', 'Yes (AES / 3DES)'],
        ['Integrity & Origin Auth', 'Yes (covers outer IP header too)', 'Yes (covers ESP header + payload)'],
        ['Anti-Replay (Seq #)', 'Yes', 'Yes'],
        ['NAT Compatibility', 'Fails across NAT (outer IP check)', 'Works across NAT (NAT-T UDP 4500)'],
      ],
    },
    applications: ['IKEv2 + ESP corporate VPN tunnels', 'Router-to-router BGP/OSPF link authentication'],
    examPrep: {
      keyDefinitions: ['ESP (Protocol 50): IPsec protocol delivering encryption, authentication, integrity, and anti-replay protection.'],
      pointsToRemember: ['List exact ESP fields (SPI, Sequence Number, Payload, Padding, Pad Length, Next Header, Auth Data) for Unit IV Q4!'],
      shortQuestions: [{ q: 'Why does ESP include Padding & Pad Length?', a: 'To align payload to block-cipher boundary (e.g., 16 bytes for AES) and conceal exact packet length.' }],
      longQuestions: [
        {
          q: 'Discuss Encapsulating Security Payload (ESP), Authentication Header (AH), and IKE.',
          pyqRef: 'Unit IV Q4',
          outline: ['Define AH vs ESP services', 'List all ESP packet fields', 'Explain Transport vs Tunnel ESP coverage', 'Explain IKE Phase 1 & Phase 2'],
        },
      ],
      diagramToPractice: 'ESP Packet Format (SPI | Seq# | Payload | Pad | PadLen | NextHdr | ICV)',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.3', label: '5.3 IPsec Modes' },
      { unitCode: 'U2', topicId: '2.4', label: '2.4 Diffie-Hellman' },
    ],
  },

  '5.5': {
    topicId: '5.5',
    introduction: {
      definition:
        'Advanced cryptographic protocols apply encryption, secret sharing, blind signatures, and zero-knowledge proofs to real multi-party problems—such as Secure Multiparty Computation (SMC) and verifiable Virtual Elections (E-Voting).',
      importance:
        'Demonstrates how cryptographic primitives achieve seemingly impossible guarantees like computing joint functions without revealing private inputs or counting anonymous votes verifiably.',
      relevance:
        'Covers RGPV Unit 5 case studies alongside DoS/Trojan/Honeypot defensive concepts.',
    },
    detailedSections: [
      {
        heading: 'Secure Multiparty Computation & E-Voting Building Blocks',
        paragraphs: [
          'In SMC (Yao’s Millionaires’ Problem / Garbled Circuits / Shamir Secret Sharing), n parties jointly compute `y = f(x₁, …, xₙ)` so each learns ONLY `y` and nothing about anyone else’s private `xᵢ`. Used in privacy-preserving salary benchmarks, medical multi-hospital studies, and sealed-bid auctions.',
          'In Virtual Elections, Blind Signatures let an authority sign a masked ballot confirming voter eligibility without seeing the candidate choice, while Homomorphic Encryption / Mix-nets tally encrypted ballots verifiably without decrypting individual votes.',
        ],
      },
    ],
    examples: {
      beginner: 'Three friends compute their average salary without revealing individual paychecks: Person 1 adds a random secret number `R` to their salary, passes sum to Person 2, Person 3, and subtracts `R` at the end before dividing by 3.',
      technical: 'David Chaum’s Blind Signature: Voter multiplies ballot `m` by random blinding factor `rᵉ mod n`, Authority signs blinded value, voter unblinds by `r⁻¹` to obtain valid signature on `m` anonymously.',
    },
    applications: ['Privacy-preserving healthcare & genomic studies (SMC)', 'Verifiable digital university/civic voting systems'],
    examPrep: {
      keyDefinitions: ['Blind Signature: Digital signature scheme where the signer signs a blinded message without learning its plaintext content.'],
      pointsToRemember: ['State all 4 E-Voting guarantees: Eligibility, Ballot Secrecy, Verifiability, and Receipt-Freeness.'],
      shortQuestions: [{ q: 'What is Yao’s Millionaires’ Problem?', a: 'Classic SMC problem: two millionaires determine who is richer without revealing either person’s net worth.' }],
      longQuestions: [
        {
          q: 'Explain Secure Multiparty Computation (SMC) and cryptographic Virtual Election (E-Voting) schemes.',
          outline: ['Define SMC & Secret Sharing / Garbled Circuits', 'Walk through 3-party privacy-preserving average example', 'Explain Virtual Election requirements & Blind Signatures'],
        },
      ],
      diagramToPractice: 'Voter → Blind(r) → Election Authority Sign → Unblind → Anonymous Tally',
    },
    relatedTopics: [
      { unitCode: 'U5', topicId: '5.6', label: '5.6 SSO, Payments & XSS' },
      { unitCode: 'U3', topicId: '3.4', label: '3.4 Digital Signatures' },
    ],
  },

  '5.6': {
    topicId: '5.6',
    introduction: {
      definition:
        'Enterprise & Web Security Case Studies connect cryptography to practical engineering defenses—covering Single Sign-On (SSO via SAML/OAuth2/OIDC), Secure Payment Transactions (3-D Secure / SET Dual Signatures), Cross-Site Scripting (XSS) mitigation, plus DoS/Trojan/Honeypot defenses.',
      importance:
        'Directly aligns with RGPV Unit IV Q6 (Honeypot), Unit V Q1 & Q3 (DoS attacks & monitoring tools), Unit V Q4 (Trojan detection), and Unit 5 syllabus case studies.',
      relevance:
        'Every production web/fintech engineer must defend against XSS, DoS, Trojans, and insecure payment/auth flows.',
    },
    detailedSections: [
      {
        heading: 'SSO, Secure Payments & XSS Defense',
        paragraphs: [
          'Single Sign-On (OAuth 2.0 / OpenID Connect / SAML 2.0) lets users log in once at a trusted Identity Provider (IdP) and present signed JWT/SAML tokens to multiple apps. Secure Inter-branch Payments use TLS + PCI-DSS tokenization + SET Dual Signatures (`H(Order) || H(Payment)`) so the merchant reads order items while only the bank reads card credentials.',
          'Cross-Site Scripting (XSS — Stored, Reflected, DOM) injects attacker JS into victim browsers to steal sessions. Defend with context-aware output encoding (React JSX auto-escaping), `HttpOnly` session cookies, input validation, and strict `Content-Security-Policy` (CSP) headers.',
        ],
      },
      {
        heading: 'DoS/DDoS, Honeypots & Trojan Defenses (Unit IV–V PYQs)',
        paragraphs: [
          'DoS attacks span Volumetric floods, Protocol exhaustion (SYN flood), Application-layer floods, and Distributed DoS (DDoS)—monitored via NetFlow, IDS/IPS, Wireshark, and mitigated with rate limiting and traffic scrubbing. Honeypots (Low- vs High-interaction; Production vs Research) act as isolated decoys studying attacker tactics. Trojans are countered via EDR, antivirus, file-integrity monitoring, allowlisting, and sandboxing.',
        ],
      },
    ],
    examples: {
      beginner: 'XSS is slipping malicious ink onto a shared bulletin board so anyone reading it runs the attacker’s instructions; output escaping turns `<script>` into harmless plain text.',
      technical: 'Setting `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax` plus CSP `script-src \'self\'` blocks cookie theft even if an XSS injection occurs.',
    },
    comparisonTable: {
      title: 'XSS Attack Types & Defenses',
      headers: ['XSS Variant', 'Payload Origin', 'Primary Mitigation'],
      rows: [
        ['Stored (Persistent)', 'Saved in DB (comments, profile)', 'Sanitize + Context-aware output encoding + CSP'],
        ['Reflected', 'URL query string echoed in HTML', 'Encode URL params on render + CSP'],
        ['DOM-Based', 'Unsafe client JS (`innerHTML`)', 'Use `textContent` / React JSX instead of `innerHTML`'],
      ],
    },
    applications: ['University/Enterprise SSO portals (OIDC/SAML)', 'UPI / 3-D Secure payment gateways & SOC monitoring'],
    examPrep: {
      keyDefinitions: [
        'Honeypot: Isolated decoy system designed to attract and observe unauthorised attack behaviour safely.',
        'XSS: Injection vulnerability executing untrusted JavaScript inside another user’s browser session.',
      ],
      pointsToRemember: ['Distinguish Volumetric/Protocol/Application DoS + list defensive monitoring tools (Unit V Q1, Q3).', 'List EDR, Antivirus, FIM, Allowlisting & Sandbox for Trojan detection (Unit V Q4).'],
      shortQuestions: [{ q: 'What is a Production vs Research Honeypot?', a: 'Production honeypots detect live intrusions inside an org; Research honeypots study emerging malware and attacker TTPs in isolation.' }],
      longQuestions: [
        {
          q: 'Explain DoS attack types, defensive monitoring tools, Trojan detection tools, and XSS/Payment security.',
          pyqRef: 'Unit IV Q6 · Unit V Q1, Q3, Q4',
          outline: ['Classify Volumetric, Protocol, Application & DDoS', 'Explain NetFlow/IDS/Wireshark/Rate-Limiting tools', 'Explain Honeypot & Trojan defense tools', 'Summarize SSO, Dual Signatures & XSS mitigations'],
        },
      ],
      diagramToPractice: 'User ↔ IdP (JWT/SAML SSO) ↔ App Server + CSP/WAF Defense Layer',
    },
    relatedTopics: [
      { unitCode: 'U4', topicId: '4.1', label: '4.1 Web Threats & HTTPS' },
      { unitCode: 'U3', topicId: '3.5', label: '3.5 Kerberos Protocol' },
    ],
  },
};
