import type { UnitContent } from './syllabusData';

export const CRYPTO_UNITS: Record<'U2' | 'U3' | 'U4' | 'U5', UnitContent> = {
  U2: {
    code: 'U2',
    shortTitle: 'Modes & Public-Key',
    fullTitle: 'Unit 2: Block Cipher Operation & Public-Key Cryptography',
    heroTitle: 'Unit 2: Block Cipher Modes, RSA, Diffie-Hellman & ECC',
    heroDesc:
      'Complete RGPV CS703(A) Unit 2 study guide covering ECB/CBC/CFB/OFB/CTR modes of operation, public-key cryptosystem principles, worked RSA math, Diffie-Hellman & MITM attacks, ElGamal, and Elliptic Curve Cryptography.',
    topics: [
      {
        id: '2.1',
        anchor: 'topic-2-1',
        shortLabel: '2.1 Block Cipher Modes',
        kicker: 'TOPIC 2.1 · SYMMETRIC MODES',
        title: 'Block Cipher Modes of Operation (ECB, CBC, CFB, OFB, CTR)',
        intuition:
          'A block cipher like AES only encrypts 128 bits at a time; modes of operation safely extend it to arbitrary-length messages without leaking identical-block patterns.',
        diagramId: 'cr-modes',
        columns: 2,
        cards: [
          {
            title: 'ECB vs. CBC Mode',
            tone: 'primary',
            bullets: [
              { lead: 'ECB (Electronic Codebook)', text: 'Each block encrypted independently; fast/parallel, but identical plaintext blocks yield identical ciphertext.' },
              { lead: 'CBC (Cipher Block Chaining)', text: 'XORs each plaintext block with previous ciphertext block (IV for block 1), hiding patterns completely.' },
            ],
          },
          {
            title: 'CFB, OFB & CTR (Stream Modes)',
            tone: 'secondary',
            bullets: [
              { lead: 'CFB & OFB', text: 'Encrypt an IV/feedback register to generate keystream bytes—no padding needed; OFB prevents bit-error propagation.' },
              { lead: 'CTR (Counter Mode)', text: 'Encrypts sequential counter values in parallel; widely used in TLS 1.3 (AES-GCM) and IPsec.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.2',
        anchor: 'topic-2-2',
        shortLabel: '2.2 Public-Key Principles',
        kicker: 'TOPIC 2.2 · ASYMMETRIC CRYPTO',
        title: 'Principles of Public-Key Cryptosystems',
        columns: 2,
        cards: [
          {
            title: 'Confidentiality vs. Authentication',
            tone: 'primary',
            bullets: [
              { lead: 'Confidentiality', text: 'Sender encrypts with Recipient Public Key (PU_B); only Recipient Private Key (PR_B) can decrypt.' },
              { lead: 'Authentication / Signature', text: 'Sender encrypts/signs with Sender Private Key (PR_A); anyone can verify using Sender Public Key (PU_A).' },
            ],
          },
          {
            title: 'Trapdoor One-Way Functions',
            tone: 'secondary',
            bullets: [
              { lead: 'Easy Forward, Hard Inverse', text: 'Multiplying two large primes p·q is fast, while factoring n = p·q back is computationally infeasible.' },
              { lead: 'Diffie-Hellman & RSA Origins', text: 'Eliminates the secret pre-shared key distribution bottleneck of symmetric ciphers.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.3',
        anchor: 'topic-2-3',
        shortLabel: '2.3 RSA Algorithm',
        kicker: 'TOPIC 2.3 · WORKED NUMERICAL',
        title: 'RSA Algorithm (Key Generation, Encryption & Worked Example)',
        intuition:
          'RSA security relies on the hardness of integer factorization (n = p·q), while Euler’s Theorem guarantees (Mᵉ)ᵈ ≡ M (mod n).',
        diagramId: 'cr-rsa',
        codeBlock: {
          title: 'RSA Step-by-Step RGPV Numerical Template',
          code: `1. Choose two primes: p = 11, q = 13
2. Compute n = p * q = 143 and phi(n) = (p-1)(q-1) = 10 * 12 = 120
3. Choose e such that 1 < e < 120 and gcd(e, 120) = 1 -> e = 7
4. Compute d = e^(-1) mod 120 via Extended Euclid -> d = 103 (7 * 103 = 721 ≡ 1 mod 120)
5. Public Key PU = {7, 143}, Private Key PR = {103, 143}
6. Encrypt M = 9:  C = 9^7 mod 143 = 48
7. Decrypt C = 48: M = 48^103 mod 143 = 9`,
        },
      },
      {
        id: '2.4',
        anchor: 'topic-2-4',
        shortLabel: '2.4 Diffie-Hellman & MITM',
        kicker: 'TOPIC 2.4 · KEY EXCHANGE',
        title: 'Diffie-Hellman Key Exchange & Man-in-the-Middle Attack',
        columns: 2,
        cards: [
          {
            title: 'Diffie-Hellman Protocol',
            tone: 'primary',
            bullets: [
              { lead: 'Public Params', text: 'Prime q and primitive root α (g) shared publicly.' },
              { lead: 'Alice & Bob Exchange', text: 'Alice sends Y_A = α^(X_A) mod q; Bob sends Y_B = α^(X_B) mod q.' },
              { lead: 'Shared Secret', text: 'Both compute K = (Y_B)^(X_A) mod q = (Y_A)^(X_B) mod q = α^(X_A·X_B) mod q.', fullOnly: true },
            ],
          },
          {
            title: 'Man-in-the-Middle (MITM) Vulnerability',
            tone: 'secondary',
            bullets: [
              { lead: 'Why MITM Works', text: 'Pure Diffie-Hellman does not authenticate Y_A or Y_B, so Darth can intercept and establish separate keys K1 (with Alice) and K2 (with Bob).' },
              { lead: 'Defense', text: 'Authenticate DH public values with Digital Signatures / X.509 certificates (as in TLS ECDHE).', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.5',
        anchor: 'topic-2-5',
        shortLabel: '2.5 ElGamal Cryptosystem',
        kicker: 'TOPIC 2.5 · DISCRETE LOGARITHM',
        title: 'ElGamal Public-Key Cryptosystem',
        columns: 2,
        cards: [
          {
            title: 'Key Setup & Encryption',
            tone: 'primary',
            bullets: [
              { lead: 'Keys', text: 'Public (q, α, Y_A = α^(X_A) mod q); Private X_A.' },
              { lead: 'Randomized Ciphertext', text: 'Pick random k; C₁ = α^k mod q, K = (Y_A)^k mod q, C₂ = (K · M) mod q.' },
            ],
          },
          {
            title: 'Decryption & Property',
            tone: 'secondary',
            bullets: [
              { lead: 'Recover Key & Plaintext', text: 'K = (C₁)^(X_A) mod q; M = (C₂ · K⁻¹) mod q.' },
              { lead: 'Probabilistic Advantage', text: 'Same plaintext encrypted twice produces different ciphertexts because of fresh random k.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '2.6',
        anchor: 'topic-2-6',
        shortLabel: '2.6 Elliptic Curve (ECC)',
        kicker: 'TOPIC 2.6 · MODERN ASYMMETRIC',
        title: 'Elliptic Curve Cryptography (ECC) Foundations',
        columns: 2,
        cards: [
          {
            title: 'Curve Equation & Point Addition',
            tone: 'primary',
            bullets: [
              { lead: 'Weierstrass Form over F_p', text: 'y² ≡ x³ + ax + b (mod p) with 4a³ + 27b² ≢ 0 (mod p).' },
              { lead: 'Hard Problem (ECDLP)', text: 'Computing Q = k·G (scalar multiplication) is easy; finding scalar k from G and Q is hard.' },
            ],
          },
          {
            title: 'Why ECC Beats RSA on Mobile/IoT',
            tone: 'secondary',
            bullets: [
              { lead: 'Smaller Key Sizes', text: '256-bit ECC offers security equivalent to 3072-bit RSA (faster handshakes, lower power/bandwidth).' },
              { lead: 'Protocols', text: 'Powers ECDHE key exchange in HTTPS/TLS and ECDSA signatures in Bitcoin/SSH.', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 2 Strategy',
      intro: 'Handle RSA, Modes, and Diffie-Hellman questions cleanly with these 4 steps:',
      steps: [
        { heading: 'Write Mode/Algorithm Equations', detail: 'State CBC/CTR formulas, RSA (e·d ≡ 1 mod φ(n)), or DH K = α^(ab) mod q.' },
        { heading: 'Sketch the Flow Diagram', detail: 'Draw ECB vs. CBC chaining, RSA keygen→encrypt→decrypt boxes, or the Alice–Bob–Darth MITM diagram.' },
        { heading: 'Solve Numericals Clearly', detail: 'Show p, q, n, φ(n), e, d and verify Cᵈ mod n = M step by step.' },
        { heading: 'State Security Trade-off', detail: 'Note why ECB leaks patterns, why DH needs authentication, or why 256-bit ECC matches 3072-bit RSA.' },
      ],
    },
  },

  U3: {
    code: 'U3',
    shortTitle: 'Hash, Signatures & PKI',
    fullTitle: 'Unit 3: Authentication, Hash Functions & Key Management',
    heroTitle: 'Unit 3: MACs, Hash Functions, Digital Signatures, Kerberos & PKI',
    heroDesc:
      'Complete RGPV CS703(A) Unit 3 guide covering MAC/HMAC/CMAC, MD5 & SHA hash functions, Birthday Attack, DSS/ElGamal digital signatures, Kerberos authentication, and X.509 PKI.',
    topics: [
      {
        id: '3.1',
        anchor: 'topic-3-1',
        shortLabel: '3.1 MAC, HMAC & CMAC',
        kicker: 'TOPIC 3.1 · MESSAGE AUTHENTICATION',
        title: 'Message Authentication Requirements, MAC, HMAC & CMAC',
        intuition:
          'Encryption alone hides contents, whereas a Message Authentication Code (MAC) proves with a shared secret key that the message was not modified or forged.',
        diagramId: 'cr-hmac',
        columns: 2,
        cards: [
          {
            title: 'MAC vs. CMAC',
            tone: 'primary',
            bullets: [
              { lead: 'MAC = C(K, M)', text: 'Small fixed-size tag appended to message M using secret key K; protects Integrity + Authentication (not Non-Repudiation).' },
              { lead: 'CMAC (Cipher-based MAC)', text: 'Uses AES/3DES in CBC mode with derived subkeys K1, K2 to fix CBC-MAC’s variable-length forgery flaw.' },
            ],
          },
          {
            title: 'HMAC (Hash-based MAC)',
            tone: 'secondary',
            bullets: [
              { lead: 'Formula', text: 'HMAC(K, M) = H((K⁺ ⊕ opad) || H((K⁺ ⊕ ipad) || M)).' },
              { lead: 'Why Double Hash?', text: 'Resists length-extension attacks and lets fast hash primitives like SHA-256 act as keyed MACs.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '3.2',
        anchor: 'topic-3-2',
        shortLabel: '3.2 MD5 & SHA Hash',
        kicker: 'TOPIC 3.2 · CRYPTOGRAPHIC HASHES',
        title: 'Cryptographic Hash Functions (MD5, SHA-1 & SHA-256)',
        columns: 2,
        cards: [
          {
            title: 'Three Security Properties',
            tone: 'primary',
            bullets: [
              { lead: 'Preimage Resistance (One-Way)', text: 'Given h = H(m), it is infeasible to find m.' },
              { lead: 'Second Preimage Resistance', text: 'Given m₁, infeasible to find m₂ ≠ m₁ with H(m₂) = H(m₁).' },
              { lead: 'Collision Resistance', text: 'Infeasible to find ANY pair m₁ ≠ m₂ with H(m₁) = H(m₂).', fullOnly: true },
            ],
          },
          {
            title: 'MD5 vs. SHA-1 vs. SHA-256',
            tone: 'secondary',
            bullets: [
              { lead: 'MD5 (128-bit digest)', text: '512-bit blocks, 4 rounds × 16 steps; cryptographically broken against collisions—never use for security.' },
              { lead: 'SHA-1 (160-bit) & SHA-256 (256-bit)', text: 'SHA-1 is deprecated (SHAttered collision); SHA-256 (64 rounds) and SHA-3 (Keccak) are modern standards.' },
            ],
          },
        ],
      },
      {
        id: '3.3',
        anchor: 'topic-3-3',
        shortLabel: '3.3 Birthday Attack',
        kicker: 'TOPIC 3.3 · HASH CRYPTANALYSIS',
        title: 'Birthday Attack & Collision Resistance',
        columns: 2,
        cards: [
          {
            title: 'The Birthday Paradox Math',
            tone: 'primary',
            bullets: [
              { lead: 'Why Collisions Happen Earlier', text: 'With 23 people, pair combinations (23×22/2 = 253) give >50% chance of a shared birthday.' },
              { lead: 'Complexity Bound', text: 'For an n-bit hash, finding a collision takes ~2^(n/2) hashes instead of 2ⁿ.' },
            ],
          },
          {
            title: 'Impact on Hash Bit Lengths',
            tone: 'secondary',
            bullets: [
              { lead: 'MD5 (128-bit) → 2⁶⁴ work', text: 'Already weak before structural attacks.' },
              { lead: 'SHA-256 (256-bit) → 2¹²⁸ work', text: 'Remains computationally infeasible even for collision attacks.' },
            ],
          },
        ],
      },
      {
        id: '3.4',
        anchor: 'topic-3-4',
        shortLabel: '3.4 Digital Signatures',
        kicker: 'TOPIC 3.4 · NON-REPUDIATION',
        title: 'Digital Signatures (DSS / DSA & ElGamal Scheme)',
        columns: 2,
        cards: [
          {
            title: 'ElGamal & RSA Signature Logic',
            tone: 'primary',
            bullets: [
              { lead: 'Sign with Private Key', text: 'Compute h = H(M), then sign hash using PR_sender (fast and compact).' },
              { lead: 'Non-Repudiation', text: 'Unlike a symmetric MAC, a third-party judge can verify the signature with PU_sender—sender cannot deny signing.' },
            ],
          },
          {
            title: 'Digital Signature Standard (DSA / FIPS 186)',
            tone: 'secondary',
            bullets: [
              { lead: 'Signature Pair (r, s)', text: 'r = (g^k mod p) mod q; s = k⁻¹(H(M) + x·r) mod q using fresh per-message random k.' },
              { lead: 'Critical Pitfall', text: 'Reusing random k across two messages leaks private key x immediately!', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '3.5',
        anchor: 'topic-3-5',
        shortLabel: '3.5 Kerberos Protocol',
        kicker: 'TOPIC 3.5 · AUTHENTICATION',
        title: 'Kerberos Authentication Service (AS, TGS & Tickets)',
        intuition:
          'Kerberos provides centralized Single Sign-On across an untrusted campus or corporate network using time-stamped symmetric tickets—your password never travels over the wire.',
        diagramId: 'cr-kerberos',
      },
      {
        id: '3.6',
        anchor: 'topic-3-6',
        shortLabel: '3.6 X.509 & PKI',
        kicker: 'TOPIC 3.6 · KEY MANAGEMENT',
        title: 'X.509 Certificates & Public Key Infrastructure (PKI)',
        columns: 2,
        cards: [
          {
            title: 'X.509 Certificate Fields',
            tone: 'primary',
            bullets: [
              { lead: 'Identity & Public Key', text: 'Version, Serial Number, Subject Name, Subject Public Key, Validity (Not Before / Not After), Issuer (CA).' },
              { lead: 'CA Signature', text: 'Root/Intermediate Certificate Authority hashes and signs the certificate fields to prevent MITM substitution.' },
            ],
          },
          {
            title: 'PKI Revocation (CRL & OCSP)',
            tone: 'secondary',
            bullets: [
              { lead: 'CRL (Certificate Revocation List)', text: 'Periodic signed list of compromised/revoked certificate serial numbers.' },
              { lead: 'OCSP (Online Certificate Status Protocol)', text: 'Real-time lookup checking whether a specific certificate is Good, Revoked, or Unknown.', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 3 Strategy',
      intro: 'For HMAC, SHA/MD5, Kerberos, or X.509 PKI questions:',
      steps: [
        { heading: 'Distinguish Integrity vs. Non-Repudiation', detail: 'State clearly that MAC/HMAC provides integrity + auth, while Digital Signatures add non-repudiation.' },
        { heading: 'Draw HMAC, Kerberos, or CA Chain', detail: 'Include the 2-pass HMAC diagram or the 3-step AS → TGS → Server Kerberos flow.' },
        { heading: 'Quote Exact Sizes & Bounds', detail: 'Mention MD5 (128-bit), SHA-256 (256-bit), and Birthday Attack O(2^(n/2)).' },
        { heading: 'Include Revocation / Real Usage', detail: 'Reference CRL/OCSP for X.509 and TLS certificates / Active Directory for real-world context.' },
      ],
    },
  },

  U4: {
    code: 'U4',
    shortTitle: 'TLS, SSH & Wireless',
    fullTitle: 'Unit 4: Transport-Level & Wireless Network Security',
    heroTitle: 'Unit 4: HTTPS, SSL/TLS, SSH & IEEE 802.11i (WPA2)',
    heroDesc:
      'Complete RGPV CS703(A) Unit 4 study guide covering web security threats, HTTPS, SSL/TLS Handshake and Record protocols, SSH 3-layer architecture, WEP flaws, and IEEE 802.11i / WPA2 4-way handshake.',
    topics: [
      {
        id: '4.1',
        anchor: 'topic-4-1',
        shortLabel: '4.1 Web Threats & HTTPS',
        kicker: 'TOPIC 4.1 · TRANSPORT SECURITY',
        title: 'Web Security Considerations & HTTPS Architecture',
        columns: 2,
        cards: [
          {
            title: 'Why Plain HTTP Fails',
            tone: 'primary',
            bullets: [
              { lead: 'Confidentiality & Integrity', text: 'Cleartext HTTP allows packet sniffing, session cookie theft, and in-flight script injection on public Wi-Fi.' },
              { lead: 'Impersonation', text: 'DNS/ARP spoofing can redirect users to fake banking pages without server certificate verification.' },
            ],
          },
          {
            title: 'HTTPS (HTTP over TLS)',
            tone: 'secondary',
            bullets: [
              { lead: 'Port 443 Wrapper', text: 'Runs standard HTTP inside an authenticated, encrypted TLS tunnel.' },
              { lead: 'HSTS', text: 'HTTP Strict Transport Security instructs browsers to refuse downgraded HTTP connections.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '4.2',
        anchor: 'topic-4-2',
        shortLabel: '4.2 SSL / TLS Protocol',
        kicker: 'TOPIC 4.2 · TLS INTERNALS',
        title: 'SSL / TLS Handshake & Record Protocol',
        intuition:
          'TLS splits its work cleanly: the Handshake Protocol uses asymmetric crypto once to verify identity and agree on a shared secret, then the Record Protocol uses fast symmetric AEAD encryption for all data.',
        diagramId: 'cr-tls',
        extraSection: {
          title: 'TLS Record Protocol Steps (Exam Favorite)',
          bullets: [
            { lead: '1. Fragmentation & Compression', text: 'Splits application stream into blocks ≤ 2¹⁴ bytes (compression disabled in TLS 1.3 due to CRIME attack).' },
            { lead: '2. Add MAC / AEAD Tag', text: 'Computes HMAC or AES-GCM authentication tag over sequence number + header + fragment.' },
            { lead: '3. Symmetric Encryption & Header', text: 'Encrypts payload + tag and prepends 5-byte TLS Record Header (ContentType, Version, Length).' },
          ],
        },
      },
      {
        id: '4.3',
        anchor: 'topic-4-3',
        shortLabel: '4.3 Secure Shell (SSH)',
        kicker: 'TOPIC 4.3 · SECURE REMOTE ACCESS',
        title: 'SSH Architecture (Transport, User Auth & Connection Layers)',
        columns: 3,
        cards: [
          {
            title: '1. Transport Layer',
            tone: 'primary',
            summary: 'Runs over TCP port 22; performs server authentication (host key), Diffie-Hellman key exchange, encryption, and integrity.',
          },
          {
            title: '2. User Auth Layer',
            tone: 'primary',
            summary: 'Authenticates the client to the server over the encrypted tunnel via publickey (Ed25519/RSA), password, or keyboard-interactive.',
          },
          {
            title: '3. Connection Layer',
            tone: 'secondary',
            summary: 'Multiplexes multiple logical encrypted channels over one TCP connection: interactive shell, SFTP file transfer, and TCP port forwarding.',
          },
        ],
      },
      {
        id: '4.4',
        anchor: 'topic-4-4',
        shortLabel: '4.4 Wireless & WEP Flaws',
        kicker: 'TOPIC 4.4 · WIRELESS THREATS',
        title: 'Wireless Security Threats & WEP Vulnerabilities',
        columns: 2,
        cards: [
          {
            title: 'Wireless Threats',
            tone: 'primary',
            bullets: [
              { lead: 'Broadcast Medium', text: 'Anyone within RF range can sniff packets without physical cable access.' },
              { lead: 'Rogue AP & Evil Twin', text: 'Attacker sets up a look-alike SSID to capture credentials or launch deauthentication floods.' },
            ],
          },
          {
            title: 'Why WEP Failed Completely',
            tone: 'secondary',
            bullets: [
              { lead: 'Short 24-bit IV + RC4', text: 'IVs collide after ~5,000 packets, allowing keystream recovery and FMS/PTW key cracking in minutes.' },
              { lead: 'Linear CRC-32 Integrity', text: 'WEP used non-cryptographic CRC-32 (ICV), letting attackers flip encrypted bits undetectably.', fullOnly: true },
            ],
          },
        ],
      },
      {
        id: '4.5',
        anchor: 'topic-4-5',
        shortLabel: '4.5 IEEE 802.11i (WPA2)',
        kicker: 'TOPIC 4.5 · RSN & WPA2',
        title: 'IEEE 802.11i (RSN / WPA2) & 4-Way Handshake',
        intuition:
          'IEEE 802.11i (WPA2) replaced broken WEP/RC4 with AES-CCMP encryption, 802.1X/EAP enterprise authentication, and a fresh 4-Way Handshake per session.',
        diagramId: 'cr-wpa2',
        columns: 2,
        cards: [
          {
            title: 'TKIP (WPA) vs. CCMP (WPA2)',
            tone: 'primary',
            bullets: [
              { lead: 'TKIP (Transitional)', text: 'Kept RC4 for legacy hardware but doubled IV to 48 bits and added Michael MIC.' },
              { lead: 'CCMP (Mandatory in 802.11i)', text: 'Uses 128-bit AES in CTR mode for confidentiality + CBC-MAC for frame integrity.' },
            ],
          },
          {
            title: 'Key Hierarchy (PMK → PTK & GTK)',
            tone: 'secondary',
            bullets: [
              { lead: 'PMK (Pairwise Master Key)', text: 'Derived from PSK (Personal) or RADIUS/802.1X EAP server (Enterprise).' },
              { lead: 'PTK & GTK', text: '4-Way Handshake derives fresh PTK (unicast) and distributes GTK (broadcast/multicast).', fullOnly: true },
            ],
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 4 Strategy',
      intro: 'For TLS, SSH, or IEEE 802.11i (WPA2) questions:',
      steps: [
        { heading: 'State Protocol Layer & Port', detail: 'Specify TLS (between TCP & HTTP, port 443), SSH (TCP port 22), or 802.11i (Link layer).' },
        { heading: 'Draw Handshake / Layer Diagram', detail: 'Sketch TLS 3-phase handshake, SSH 3-layer stack, or WPA2 4-Way Handshake.' },
        { heading: 'Contrast Old vs. New Security', detail: 'Explain why WEP (24-bit IV + RC4 + CRC-32) failed and how AES-CCMP + 48-bit PN fixed it.' },
        { heading: 'Name Exact Cryptographic Primitives', detail: 'Cite ECDHE, AES-GCM / AES-CCMP, HMAC, and X.509 certificates.' },
      ],
    },
  },

  U5: {
    code: 'U5',
    shortTitle: 'PGP, IPsec & Cases',
    fullTitle: 'Unit 5: Email Security, IP Security & Case Studies',
    heroTitle: 'Unit 5: PGP, S/MIME, IPsec (AH/ESP/IKE) & Security Case Studies',
    heroDesc:
      'Complete RGPV CS703(A) Unit 5 study guide covering Pretty Good Privacy (PGP), S/MIME, IPsec Transport vs. Tunnel modes, AH/ESP/IKE, Secure Multiparty Computation, Virtual Elections, SSO, Payment security, and XSS prevention.',
    topics: [
      {
        id: '5.1',
        anchor: 'topic-5-1',
        shortLabel: '5.1 PGP & Web of Trust',
        kicker: 'TOPIC 5.1 · EMAIL SECURITY',
        title: 'Pretty Good Privacy (PGP) Services & Web of Trust',
        intuition:
          'PGP secures email end-to-end by combining asymmetric signatures/session-key wrapping with fast symmetric encryption, ZIP compression, and Base64 (Radix-64) encoding.',
        diagramId: 'cr-pgp',
        extraSection: {
          title: '5 PGP Operational Services + Web of Trust',
          bullets: [
            { lead: '1. Authentication & 2. Confidentiality', text: 'SHA + RSA/DSS signature for authenticity; random one-time session key (AES/CAST-128) + recipient public key for confidentiality.' },
            { lead: '3. Compression & 4. Email Compatibility', text: 'ZIP compresses before encryption; Radix-64 converts binary output to 7-bit ASCII for SMTP; 5. Segmentation splits oversized messages.' },
            { lead: 'Decentralized Web of Trust', text: 'Instead of central CAs, users sign each other’s public keys directly in keyrings with assigned trust levels.' },
          ],
        },
      },
      {
        id: '5.2',
        anchor: 'topic-5-2',
        shortLabel: '5.2 S/MIME Security',
        kicker: 'TOPIC 5.2 · ENTERPRISE EMAIL',
        title: 'S/MIME Email Security & Comparison with PGP',
        columns: 2,
        cards: [
          {
            title: 'S/MIME Capabilities',
            tone: 'primary',
            bullets: [
              { lead: 'MIME Integration', text: 'Secures attachments, HTML, and rich MIME parts using EnvelopedData (encrypted) and SignedData (signed).' },
              { lead: 'Algorithms', text: 'Uses RSA/ECDSA for signatures and AES/3DES for bulk content encryption.' },
            ],
          },
          {
            title: 'PGP vs. S/MIME (Exam Comparison)',
            tone: 'secondary',
            bullets: [
              { lead: 'Trust Model', text: 'PGP uses decentralized Web of Trust; S/MIME uses hierarchical X.509 Certificate Authorities (PKI).' },
              { lead: 'Adoption', text: 'PGP is popular with individuals/open-source; S/MIME is standard in enterprise/Outlook/government mail.' },
            ],
          },
        ],
      },
      {
        id: '5.3',
        anchor: 'topic-5-3',
        shortLabel: '5.3 IPsec Modes',
        kicker: 'TOPIC 5.3 · NETWORK LAYER SECURITY',
        title: 'IPsec Architecture: Transport Mode vs. Tunnel Mode',
        intuition:
          'IPsec secures traffic at the Network Layer (Layer 3) transparently to applications, using Security Associations (SAs) tracked in the SAD and SPD databases.',
        diagramId: 'cr-ipsec',
      },
      {
        id: '5.4',
        anchor: 'topic-5-4',
        shortLabel: '5.4 AH, ESP & IKE',
        kicker: 'TOPIC 5.4 · IPSEC PROTOCOLS',
        title: 'Authentication Header (AH), ESP & Internet Key Exchange (IKE)',
        columns: 3,
        cards: [
          {
            title: 'AH (Protocol 51)',
            tone: 'primary',
            summary: 'Provides data integrity, origin authentication, and anti-replay (sequence numbers)—NO encryption/confidentiality. Protects immutable outer IP header fields too.',
          },
          {
            title: 'ESP (Protocol 50)',
            tone: 'secondary',
            summary: 'Provides Confidentiality (AES) + Integrity/Authentication + Anti-Replay. Most widely deployed in VPNs (can encrypt entire inner packet in Tunnel mode).',
          },
          {
            title: 'IKE (UDP Port 500)',
            tone: 'primary',
            summary: 'Automates mutual authentication and Diffie-Hellman key exchange to establish SAs in two phases: Phase 1 (IKE SA) and Phase 2 (IPsec Child SA).',
          },
        ],
      },
      {
        id: '5.5',
        anchor: 'topic-5-5',
        shortLabel: '5.5 SMC & Virtual Voting',
        kicker: 'TOPIC 5.5 · SECURITY CASE STUDIES',
        title: 'Case Studies: Secure Multiparty Computation & Virtual Elections',
        columns: 2,
        cards: [
          {
            title: 'Secure Multiparty Computation (SMC)',
            tone: 'primary',
            bullets: [
              { lead: 'Goal', text: 'Multiple mutually untrusting parties jointly compute f(x₁, x₂, …, xₙ) without revealing their private inputs xᵢ.' },
              { lead: 'Techniques', text: 'Shamir Secret Sharing, Yao’s Garbled Circuits, and Oblivious Transfer (e.g., private salary average / sealed-bid auctions).' },
            ],
          },
          {
            title: 'Virtual Elections (E-Voting)',
            tone: 'secondary',
            bullets: [
              { lead: 'Core Requirements', text: 'Eligibility (1 voter = 1 vote), Ballot Secrecy (anonymity), Verifiability, and Receipt-Freeness.' },
              { lead: 'Crypto Building Blocks', text: 'Blind Signatures (verify voter without seeing ballot) or Homomorphic Tallying + Zero-Knowledge Proofs.' },
            ],
          },
        ],
      },
      {
        id: '5.6',
        anchor: 'topic-5-6',
        shortLabel: '5.6 SSO, Payments & XSS',
        kicker: 'TOPIC 5.6 · APPLICATION CASE STUDIES',
        title: 'Case Studies: SSO, Secure Payment Transactions & XSS Defense',
        columns: 3,
        cards: [
          {
            title: 'Single Sign-On (SSO)',
            tone: 'primary',
            summary: 'Authenticate once with an Identity Provider (IdP) using SAML 2.0, OAuth 2.0 / OpenID Connect, or Kerberos to access multiple apps via signed JWT/SAML tokens.',
          },
          {
            title: 'Secure Payment Transactions',
            tone: 'primary',
            summary: 'Uses TLS + PCI-DSS tokenization + 3-D Secure / SET dual signatures so merchant sees order info while bank sees payment credentials separately.',
          },
          {
            title: 'XSS Vulnerability & Defense',
            tone: 'secondary',
            summary: 'Stored, Reflected, and DOM-based Cross-Site Scripting inject malicious JS into victim browsers. Defend with context-aware output encoding, HttpOnly cookies, and strict Content-Security-Policy (CSP).',
          },
        ],
      },
    ],
    blueprint: {
      title: '7-Mark RGPV Exam Answer Blueprint: CS703(A) Unit 5 Strategy',
      intro: 'Score full marks on PGP, IPsec, and Case Study questions in Unit 5:',
      steps: [
        { heading: 'Map Protocol to OSI Layer', detail: 'PGP/S-MIME = Application (Email); IPsec (AH/ESP/IKE) = Network Layer (Layer 3).' },
        { heading: 'Draw Packet or Pipeline Diagram', detail: 'Sketch PGP (Sign→ZIP→Encrypt→Radix-64) or IPsec Transport vs. Tunnel header layout.' },
        { heading: 'Highlight Key Contrasts', detail: 'Compare Web of Trust vs. X.509 CA, AH vs. ESP, and Stored vs. Reflected XSS.' },
        { heading: 'List Concrete Mitigations', detail: 'For XSS/Payments/Elections, cite CSP + HttpOnly + Output Encoding, Dual Signatures, and Blind Signatures.' },
      ],
    },
  },
};
