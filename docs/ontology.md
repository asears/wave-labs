# Bell System Technical Journal - Domain Ontology

## Knowledge Domain Structure

This ontology maps the conceptual relationships and hierarchies within the BSTJ archive (1922-1983).

---

## 1. Core Technology Domains

### 1.1 Signal Processing & Information Theory
```
Information Theory (Shannon, 1948)
├── Entropy & Channel Capacity
│   ├── Bandwidth Concepts (Hartley, 1928)
│   ├── Noise Analysis (Rice, 1950)
│   └── Signal Encoding (Bennett, 1941)
├── Error Control
│   ├── Error Detection & Correction (Hamming, 1950)
│   ├── Probability of Error (Rice, 1950)
│   └── Coding Theory (multiple authors, 1950s-1980s)
├── Secrecy & Cryptography (Shannon, 1949)
└── Sampling Theory (Nyquist, 1932)
    ├── Regeneration (Nyquist, 1932)
    ├── Quantization (Bennett, 1943)
    └── PCM & Digital Conversion (1950s-1970s)
```

### 1.2 Amplification & Active Circuits
```
Amplification Systems
├── Feedback Control (Black, 1934) ⟵ REVOLUTIONARY
│   ├── Stabilization Techniques
│   ├── Distortion Reduction
│   └── Bandwidth Extension
├── Vacuum Tube Electronics (Llewellyn, 1930s-1950s)
│   ├── Ultra-High Frequency Operation
│   ├── RF Generation (Kelly, Samuel, 1935)
│   └── Class A/B/C Amplifiers (Fay, 1932)
├── Traveling Wave Amplifiers (Pierce, 1950) ⟵ MAJOR IMPACT
│   ├── Helix Design
│   ├── Slow Wave Circuits
│   └── Microwave Applications
├── Negative Impedance (Norton, Merrill, 1950s)
└── Parametric Amplifiers (1960s)
```

### 1.3 Semiconductors & Solid State
```
Semiconductor Physics
├── Transistor Fundamentals (Bardeen, Brattain, 1949) ⟵ EPOCH CHANGE
│   ├── Junction Design Theory (Early, 1953)
│   ├── Field Effect (Dacey, Ross, 1955)
│   ├── High-Frequency Operation
│   └── Thermal Properties
├── Semiconductor Materials
│   ├── Germanium (1949-1960s)
│   ├── Silicon (Atalla, Tannenbaum, 1960)
│   ├── GaAs (1970s-1980s)
│   ├── Doping & Junction Formation
│   └── Surface Effects & Oxidation
├── Charge Coupled Devices (Boyle, Smith, 1970) ⟵ LANDMARK
│   ├── Device Physics
│   ├── Array Fabrication (Sequin, 1974)
│   └── Image Sensing Applications
├── Diodes & Rectifiers
│   ├── Point Contact (Bardeen, Brattain, 1949)
│   ├── Junction (Bardeen, 1950)
│   ├── Avalanche Multiplication (Personick, 1971)
│   └── Tunnel Diode (Sandberg, 1962)
└── Integrated Circuits (Device Photolithography, 1970)
    ├── Mask Making & Pattern Generation
    ├── Photoresist Technology
    ├── Alignment & Exposure
    └── Yield & Testing
```

### 1.4 Electromagnetic Propagation
```
Wave Propagation Theory
├── Circuit Transmission Lines (Carson, 1920s-1940s)
│   ├── Operational Calculus Framework
│   ├── Loaded Cables
│   ├── Distortion Theory
│   └── Phase & Group Velocity
├── Waveguides (Southworth, Carson, 1936)
│   ├── Hyper-Frequency (Microwave) Bands
│   ├── TE/TM Mode Theory
│   ├── Attenuation & Loss
│   ├── Power Handling
│   └── Fabrication & Tolerance
├── Antenna Theory & Design
│   ├── Dipole & Array Basics (Foster, 1926)
│   ├── Rhombic Antennas (Bruce, 1935)
│   ├── Directive Gain (Southworth, 1931)
│   ├── Radiation Patterns (Gilbert, Morgan, 1955)
│   ├── Satellite & Earth-Space (Hogg, 1960s)
│   └── Microwave Horns & Reflectors
├── Propagation Phenomena
│   ├── Free Space Loss & Range
│   ├── Ground Wave & Sky Wave
│   ├── Fading & Multipath (Crawford, 1952)
│   ├── Tropospheric Scatter (1960s)
│   ├── Rain Attenuation (Lin, 1977+)
│   │   └── Earth-Space Paths (satellite comms)
│   └── Ionospheric Effects (Darrow, multiple series)
├── Coaxial Cables & Shielding (1940s-1970s)
│   ├── Crosstalk Analysis (Schelkunoff, 1937)
│   ├── Symmetry & Balance
│   ├── L5 System (1974) ⟵ MAJOR SYSTEM
│   └── Submarine Cables (multiple eras)
└── Optical Fibers (1970s-1983) ⟵ NEW DOMAIN
    ├── Mode Theory & Dispersion
    ├── Splicing & Connectors (Runge, 1978)
    ├── Repeaters & Regeneration (Maione, 1978)
    ├── Detectors & Photodiodes (Smith, 1978)
    ├── Laser Sources & LEDs (Shumate, 1978)
    └── Chicago Lightwave Project (1978+)
```

---

## 2. Equipment & Systems Domains

### 2.1 Switching & Network Architecture
```
Switching Networks
├── Mechanical Switching (early eras)
│   ├── Step-by-Step Systems
│   ├── Crossbar Designs
│   └── Traffic Engineering (Molina, 1922)
├── Crossbar Systems (1930s-1950s)
│   ├── Network Design (Benes, 1951+)
│   ├── Rearrangeable Networks (Clos, 1951)
│   ├── Non-Blocking Conditions
│   └── Traffic Overflow (Morrison, 1980)
├── Electronic Switching Systems (ESS)
│   ├── No. 1 ESS (1964) ⟵ REVOLUTIONARY
│   │   ├── Central Processor
│   │   ├── Call Store Memory
│   │   ├── Switching Network
│   │   └── Scanner/Distributor
│   ├── No. 1 ESS ADF (1970) — Automated Data Facility
│   ├── No. 2 ESS (1969) — Smaller Exchange
│   ├── No. 4 ESS (1977) ⟵ MAJOR SYSTEM
│   │   ├── Toll Switching
│   │   ├── Network Management
│   │   ├── Software Organization
│   │   └── Real-time Control
│   └── No. 101 ESS — PBX Variant
├── Stored Program Control (SPC)
│   ├── Programming Models
│   ├── Call Processing
│   ├── Maintenance & Diagnostics
│   └── Network Signaling (CCIS)
├── Operator Systems (TSPS)
│   ├── TSPS No. 1 (1970)
│   └── TSPS No. 1B (1982)
├── Data & Transaction Networks
│   ├── Digital Data System (DDS, 1975)
│   ├── Blocked Switching (Pierce, 1972)
│   └── Transaction Network (1978)
└── Modern Systems (1980s+)
    ├── Digital Network Management
    ├── Automatic Intercept (1974)
    └── Service Center Integration
```

### 2.2 Transmission Media & Systems
```
Transmission System Architecture
├── Analog Carrier Systems (1930s-1970s)
│   ├── Early Carrier (1930s-1940s)
│   ├── N-Carrier Series
│   │   ├── N1 (1951)
│   │   └── N3 (1966)
│   ├── L-Carrier Systems (coaxial)
│   │   ├── L1, L2, L3
│   │   ├── L4, L5 (1974) ⟵ MAJOR
│   │   └── Power Feed & Repeaters
│   ├── T-Carrier Systems (twisted pair)
│   │   ├── T1 System
│   │   ├── Characterization (1981)
│   │   └── Reliability
│   ├── Submarine Cables
│   │   ├── Early Systems (1922)
│   │   ├── TAT-1 (1957) ⟵ HISTORIC ACHIEVEMENT
│   │   ├── SF System (1978)
│   │   ├── SG System (1978)
│   │   ├── Repeater Design
│   │   └── Power Conversion
│   └── Microwave Radio
│       ├── TD-2 System
│       ├── TD-3 System (1968)
│       ├── TJ Radio (1960)
│       ├── Reliability & Switching
│       └── Propagation Effects
├── Digital Carrier Systems (1970s-1980s)
│   ├── PCM Coding
│   ├── T1/DS1 Hierarchies
│   ├── Synchronization (1975)
│   ├── Reliability (Davis, 1981)
│   └── Maintenance (Felder, 1956+)
└── Optical Systems (1970s-1983) ⟵ NEW ERA
    ├── Atlanta Fiber System (1978)
    ├── Chicago Lightwave (1978)
    ├── Components & Subsystems
    ├── Terminal Equipment
    ├── Fault Location & Maintenance
    └── System Performance
```

### 2.3 Terminal Equipment
```
Station Equipment
├── Telephone Sets (1920s-1980s)
│   ├── Classical Sets (1920s-1950s)
│   ├── Transmission Features (Inglis, 1938)
│   ├── New Sets (Improved, 1951)
│   ├── Tone Ringing (Meacham, 1958)
│   └── Handset Acoustics (Gardner, 1960)
├── Specialized Equipment
│   ├── Picturephone (1971) ⟵ EXPERIMENTAL
│   ├── Speakerphones (Busala, 1960)
│   ├── Key Systems (Daskalakis, 1971)
│   └── PBX Systems
├── Transmitters & Receivers
│   ├── Carbon Microphones (Jones, 1931)
│   ├── Condenser Microphones (Ives, 1926)
│   ├── Moving Coil Receivers (Wente, Thuras, 1931)
│   ├── Acoustic Filters (Mason, 1930)
│   └── Non-Directional Designs (Marshall, Romanow, 1936)
├── Signaling & Tone Generation
│   ├── Multifrequency Pulsing
│   ├── Touch-Tone (Meacham, 1958)
│   └── Tone Systems & Announcements
└── Data Terminal Equipment (DTE)
    ├── Modems & Interfaces
    ├── Device Interfaces
    └── Transaction Terminals (1978)
```

---

## 3. Materials & Manufacturing Domains

### 3.1 Electrical Materials
```
Material Science & Components
├── Insulation & Dielectrics
│   ├── Pulp Insulation (Walker, Ford, 1933)
│   ├── Polyethylene Cables (Windeler, 1953)
│   ├── Ceramic Properties (Englund, 1944)
│   ├── Dielectric Constant Measurements
│   └── Moisture Effects & Aging
├── Conductors & Cables
│   ├── Copper Wire (Blount, 1941)
│   ├── Lead-Covered Sheathing (multiple)
│   ├── Aluminum Extrusion (Bouton, 1955)
│   ├── Submarine Cable Design
│   └── Loading & Crosstalk
├── Magnetic Materials
│   ├── Permalloy (Arnold, Elmen, 1923)
│   ├── Perminvar (Elmen, 1929)
│   ├── Ferrites & Magnetism (Clogston, 1955)
│   ├── Magnetic Domains (Bobeck, 1967)
│   ├── Core Materials (Grau, Spiegler, 1965)
│   └── Hysteresis & Loss
├── Relay & Contact Materials
│   ├── Solders & Wiping Solder (Schumacher, multiple)
│   ├── Contact Erosion (Atalla, 1955)
│   ├── Glass-Sealed Contacts (Husta, Perreault, 1960)
│   └── Activation & Poisoning (Germer, Smith, 1957)
├── Quartz Crystals (Mason, multiple eras)
│   ├── Piezoelectric Properties
│   ├── Temperature Compensation
│   ├── Manufacturing Methods (Burns, 1940)
│   ├── Filter Design (Lane, 1938)
│   ├── Orientation & Fabrication (Willard, 1944)
│   └── Stability & Aging
├── Acoustic Materials & Transducers
│   ├── Membrane Properties
│   ├── Damping & Compliance
│   ├── Ultrasonic Behavior (Mason, McSkimin, 1952)
│   └── Coupling Systems
└── Polymers & Elastomers
    ├── Synthetic Rubber (Fuller, 1946)
    ├── Plastic Materials (Townsend, Clarke, 1939)
    ├── Deterioration & Aging (Biggs, 1951)
    └── Environmental Resistance
```

### 3.2 Manufacturing Processes
```
Production & Quality Control
├── Quality Control Methods (Shewhart, 1920s+)
│   ├── Statistical Inspection (Dodge, Romig, 1941)
│   ├── Sampling Plans
│   ├── Process Control Charts
│   └── Reliability Testing
├── Precision Manufacturing
│   ├── Tool Making & Tolerances (Kasley, Hutchison, 1928)
│   ├── Gaging & Measurement (Robbins, 1928)
│   ├── Dimensional Inspection (Werring, 1941)
│   └── Optical Inspection
├── Wire & Cable Production
│   ├── Copper Wire Drawing (Blount, Wiltrakis, 1941)
│   ├── Lead Covering & Sheathing
│   ├── Cable Laying & Installation
│   └── Termination Techniques
├── Component Assembly
│   ├── Solderless Wrapping (McRae, Mallina, 1953)
│   ├── Connection Reliability (Mason, Van Horn, 1953)
│   ├── Mounting & Fabrication (Quartz plates, 1944)
│   └── Miniaturization Trends
├── Integrated Circuit Fabrication (1970)
│   ├── Photolithography & Pattern Generation
│   ├── Mask Making & Registration
│   ├── Photoresist & Exposure
│   ├── Etching & Yield
│   └── Testing & Characterization
└── Quality Assurance & Reliability
    ├── Failure Analysis & Mechanisms
    ├── Accelerated Life Testing
│   ├── Field Reliability Studies (Amster, 1982)
│   └── Maintenance & Repair
```

---

## 4. Acoustics & Audio Domains

### 4.1 Speech & Hearing Science
```
Human Communication & Perception
├── Acoustics & Audiometry
│   ├── Auditory System (Wegel, 1922)
│   ├── Loudness & Perception (Fletcher, Munson, 1933)
│   ├── Articulation Testing (Castner, Carter, 1933)
│   ├── Acoustic Impedance (Wente, Bedell, 1928)
│   └── Frequency Response (Snow, 1931)
├── Speech Characteristics
│   ├── Speech Sounds & Frequencies (French, et al., 1930)
│   ├── Speech Power & Energy (Sacia, 1925)
│   ├── Speech Quality Measurement (Martin, 1930)
│   └── Vocal Apparatus Theory (Wegel, 1930)
├── Transmission Quality
│   ├── Rating Scales & Metrics (Martin, 1931)
│   ├── Echo & Talker Echo (Horton, 1938)
│   ├── Network Connection Survey (1971)
│   └── Performance Evaluation (1956)
├── Recording & Reproduction
│   ├── High-Quality Recording (Maxfield, Harrison, 1926)
│   ├── Magnetic Tape Recording (Hickman, 1937)
│   ├── Wideband Transmission
│   └── Phonographic Methods
└── Specialized Audio Applications
    ├── Tone Systems & Announcements
    ├── Picturephone Audio (1971)
    └── Speaker Verification (McGonegal, 1979)
```

### 4.2 Music & Program Transmission
```
Music Transmission
├── Music & Symphony Transmission (1934)
├── Wideband Systems (Clark, Green, 1930)
├── Multiple-Channel Systems (Ives, 1931)
├── Stereophonic Recording (Begell, 1971)
└── Concert Hall Acoustics & Perspectives
```

---

## 5. Measurement & Testing Domains

### 5.1 Instrumentation
```
Measurement Instruments & Methods
├── Oscillography & Visual Measurement
│   ├── Cathode Ray Oscillograph (Johnson, 1932)
│   ├── High-Speed Cameras (Herriott, 1938)
│   ├── Curve Tracing (Haworth, 1931)
│   └── Harmonic Analysis (Montgomery, 1938)
├── Transmission Measurement Systems
│   ├── Loss & Phase Sets
│   ├── Audio-Frequency Measurement (Haynie, 1963)
│   ├── Automatic Transmission Sets (Ingle, 1967)
│   ├── Video Transmission (Alsberg, Leed, 1949)
│   └── Network Analyzers (Evans, 1976)
├── RF & Microwave Measurement
│   ├── Impedance & Reflection
│   ├── Power Calibration (Hogg, Wilson, 1965)
│   ├── Loss Measurements (Elliott, 1962)
│   ├── Slotted-Line Techniques
│   └── Noise Figure Measurement (Mumford, 1948)
├── Environmental & Physical Testing
│   ├── Temperature & Humidity Effects
│   ├── Corrosion Evaluation (Burns, 1936)
│   ├── Wind Loading (Carr, 1936)
│   ├── Mechanical Stress (Mindlin, 1945)
│   └── Vibration Analysis
└── Signal & Noise Analysis
    ├── Power Spectrum Measurement (Blackman, Tukey, 1958)
    ├── Statistical Analysis (Rice, various)
    └── Probability Functions (Hoyt, 1947)
```

---

## 6. Software & Systems Domains

### 6.1 Programming & Algorithms
```
Software & Computer Systems
├── Programming Languages & Theory
│   ├── SNOBOL3 Language (Farber, et al., 1966)
│   ├── Stored Program Theory
│   ├── Real-Time Systems
│   └── Formal Verification
├── UNIX Operating System (Ritchie, Thompson, 1978) ⟵ LANDMARK
│   ├── Kernel & Implementation (Thompson, 1978)
│   ├── Retrospective (Ritchie, 1978)
│   ├── Shell & Command Interface (Bourne, 1978)
│   ├── Development Tools (Johnson, Lesk, 1978)
│   ├── Document Preparation (Kernighan, et al., 1978)
│   ├── Text Processing (McMahon, Cherry, Morris, 1978)
│   ├── Satellite Processor Systems (Lycklama, 1978)
│   └── Minicomputer Implementation
├── Call Processing Software
│   ├── No. 1 ESS Programs (Harr, et al., 1964)
│   ├── Maintenance Software (Meyers, et al., 1977)
│   ├── Traffic Administration (Greene, et al., 1977)
│   ├── Data Administration (Guinta, Heath, 1977)
│   ├── Test & Evaluation (McCabe, et al., 1977)
│   └── DMERT Operating System (1982)
├── Database Systems (Aho, 1982)
│   ├── UNIX File Systems (Rochkind, 1982)
│   ├── Relational Models
│   ├── Message Stores (1970)
│   ├── Tape Subsystems (1970)
│   └── Natural Language Interfaces (Puerling, Roberto, 1973)
├── Algorithm Design
│   ├── Automatic Trouble Diagnosis (Tsiang, Ulrich, 1962)
│   ├── Network Optimization (Benes, multiple)
│   ├── Simulation Techniques (Liu, 1970)
│   ├── Heuristic Algorithms (Benes, 1962)
│   └── Descending Methods (Elsner, 1977)
└── Software Development Processes
    ├── Testing & Verification
    ├── Software Project Management (Musa, 1975)
    ├── Cost Models & Estimation
    └── Development Tools
```

---

## 7. Mathematical Foundations

### 7.1 Mathematical Theory
```
Underlying Mathematics
├── Network Theory
│   ├── Circuit Analysis (Osborne, 1929)
│   ├── Two-Port Parameters
│   ├── Wave Functions & Propagation
│   ├── Réalisability Theory (McMillan, 1952)
│   ├── Potential Analogue Method (Darlington, 1951)
│   └── Generalized Telegraphist's Equations
├── Differential Equations & Analysis
│   ├── Operational Calculus (Carson, multiple)
│   ├── Fourier Methods
│   ├── Laplace Transforms
│   ├── Approximate Solutions (Gray, Schelkunoff, 1948)
│   ├── Periodic Coefficients (Meadows, 1962)
│   └── Numerical Computation (Blue, 1978)
├── Probability & Statistics (Shewhart, multiple)
│   ├── Random Processes (Goldman, 1973)
│   ├── Avalanche Statistics (Personick, 1970)
│   ├── Traffic Engineering (Molina, 1922)
│   ├── Queuing Theory (Riordan, 1951)
│   ├── Signal Detection (Kaplan, 1955)
│   └── Overflow Analysis (Morrison, 1980)
├── Linear Algebra & Matrix Methods
│   ├── Modal Analysis
│   ├── Eigenvalue Problems
│   └── Numerical Methods
└── Boolean & Logic Algebra
    ├── Switching Circuits (Hohn, Schissler, 1955)
    ├── Combinational Design
    ├── Logic Minimization
    └── State Machines
```

---

## 8. Applied Domains & Emergent Areas

### 8.1 Emerging Technologies
```
Frontier Areas & New Directions
├── Television & Vision
│   ├── Image Transmission (Ives, et al., 1930)
│   ├── Scanning Theory (Mertz, Gray, 1934)
│   ├── PCM Video (Goodall, 1951)
│   ├── Picturephone System (1971) ⟵ EXPERIMENTAL
│   ├── Video Coding (Limb, 1973)
│   └── Image Sensors (Beadle, 1970)
├── Satellite Communications (1960s-1980s)
│   ├── Antenna Systems (Hogg, 1960s)
│   ├── Telstar System (1963)
│   ├── Tracking & Phase-Lock (Nelson, 1963)
│   ├── Earth-Space Propagation
│   ├── Parametric Amplifiers (1963)
│   └── Satellite Network Planning
├── Data Communications (1970s+)
│   ├── Modems & Interfaces
│   ├── Error Rate Testing (Townsend, Watts, 1964)
│   ├── Network Switching (Weber, 1964)
│   ├── Digital Data System (DDS, 1975)
│   ├── Packet Networks (Pierce, 1972)
│   └── Loop Systems (Brandenburg, 1972)
├── Speech & Voice Processing (1970s-1980s)
│   ├── Speech Synthesis & Analysis
│   ├── Voice Storage Systems (1982)
│   ├── Speech Recognition (Wilpon, Rabiner, 1983)
│   ├── Analog Scramblers (Jayant, Cox, 1983)
│   ├── ADPCM Coding (Jayant, 1983)
│   └── Speaker Verification
├── Radar & Remote Sensing (1950s-1960s)
│   ├── Radar Antennas (Friis, Lewis, 1947)
│   ├── Pulse Design (Klauder, 1960)
│   ├── Signal Processing (Lozier, 1947)
│   └── Tracking Systems (1963)
└── Lightwave Communications (1970s-1983) ⟵ NEW PARADIGM
    ├── Optical Fiber Theory & Design
    ├── Components & Sources
    ├── Detectors & Receivers
    ├── System Architecture
    └── Future Directions
```

### 8.2 Network Science & Planning
```
Network Management & Planning
├── Traffic Theory (Benes, multiple)
│   ├── Queuing & Overflow
│   ├── Network Design
│   ├── Rearrangement Algorithms
│   └── Call Blocking Analysis
├── Transmission Planning
│   ├── Loss & Delay Analysis
│   ├── Network Synchronization (Saltzberg, Zydney, 1975)
│   ├── Maintenance Economics (Koontz, 1979)
│   └── Reliability & Availability
├── System Administration
│   ├── Total Network Data System (1983)
│   ├── Trouble Reporting & Analysis
│   ├── Automated Repair Systems (1982)
│   └── Service Monitoring
└── Future Network Architecture
    ├── Switched Digital Networks (1977+)
    ├── Digital Transmission Hierarchies
    ├── Network Interface Standards
    └── Service Integration
```

---

## Concept Relationships Map

### Innovation Cascades
```
Black Feedback (1934)
├→ Amplifier Design Revolution
├→ Microwave Systems Enabled
└→ Complexity Management in Networks

Shannon Information Theory (1948)
├→ Communications Engineering Foundation
├→ Error Control Codes (Hamming, 1950)
├→ Modulation Theory (Bennett, 1950s)
└→ Digital Transmission Systems

Transistor Physics (Bardeen, 1949)
├→ Semiconductor Theory (Early, 1953)
├→ Circuit Design (Wallace, 1951)
├→ High-Tech Manufacturing (1950s-1970s)
├→ Integrated Circuits (1960s-1970s)
└→ Modern Electronic Switching (ESS, 1964+)

Charge Coupled Devices (Boyle, Smith, 1970)
├→ Imaging Technology
├→ Picturephone Research (1971)
├→ Image Processing
└→ Modern Sensor Technology

UNIX Operating System (Ritchie, Thompson, 1978)
├→ Computing Foundation
├→ Software Development Methodologies
├→ Portable Systems Architecture
└→ Open Systems Thinking
```

### Cross-Domain Dependencies
```
Applied Physics
├→ Materials Science → Component Reliability
├→ Signal Theory → System Design
└→ Electronics → Network Systems

Manufacturing Excellence
├→ Quality Control → Large-Scale Systems
├→ Precision Engineering → High-Performance Components
└→ Process Innovation → Cost Reduction

Software & Algorithms
├→ Real-Time Systems → Electronic Switching
├→ Database Theory → Network Management
└→ Programming Languages → System Development
```

---

## Temporal Evolution

### Dominant Paradigms by Era

| Era | Dominant Paradigm | Key Institutions | Impact |
|-----|------------------|-----------------|--------|
| 1922-1930 | Wireless & Wired Transmission | BTL Research | Cable/Wireless foundation |
| 1930-1945 | Signal Analysis & Theory | BTL + Academia | Mathematical framework |
| 1945-1960 | Semiconductors & Vacuum Tubes | BTL + Bell System | Device revolution |
| 1960s | Electronic Switching & Control | BTL + Bell System | System automation |
| 1970s | Integrated Circuits & Software | BTL + Bell System | Complex systems |
| 1980s | Lightwave & Digital Networks | BTL + Bell System + Telecom | Modern networks |

---

## Concept Density Map

**Highest Influence (Papers cited most frequently in subsequent work):**
1. Shannon (1948) — Information theory
2. Black (1934) — Feedback control
3. Nyquist (1932) — Sampling theorem
4. Bardeen, Brattain (1949) — Transistor
5. Pierce (1950) — Traveling-wave tubes
6. Hamming (1950) — Error codes

**Emerging Influence (Rapidly cited in 1970s-1980s):**
1. Boyle, Smith (1970) — CCDs
2. Ritchie, Thompson (1978) — UNIX
3. Benes (1951+) — Network theory
4. Lightwave components (1978+) — Fiber systems

---

## See Also
- [timeline.md](timeline.md) — Chronological progression
- [journal-forecast-2026.md](journal-forecast-2026.md) — Future directions
- [yearly-analysis/](yearly-analysis/) — Detailed per-era deep dives
