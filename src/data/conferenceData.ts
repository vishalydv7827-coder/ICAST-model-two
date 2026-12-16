export interface NavLink {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
  }[];
}

export interface HeroMetric {
  value: string;
  label: string;
  sublabel?: string;
}

export interface TechnicalTrack {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  iconName:
  | 'Zap'
  | 'Eye'
  | 'Atom'
  | 'Cpu'
  | 'Factory'
  | 'Layers'
  | 'Activity';
  accentColor: string;
  topics: string[];
  applications: string;
}

export interface PublicationSpec {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  bullets: string[];
  iconName: 'ShieldCheck' | 'FileText' | 'BookOpen';
}

export interface VolumeEditor {
  id: string;
  initials: string;
  avatarUrl: string;
  name: string;
  role: string;
  affiliation: string;
  email: string;
  phone?: string;
  academicUrl: string;
  academicLabel: string;
  linkedinUrl: string;
}

export interface ImportantDate {
  milestone: string;
  date: string;
  timeIST: string;
  status: 'upcoming' | 'open' | 'highlight';
  note: string;
  details: string;
}

export interface CommitteeGroup {
  groupName: string;
  members: {
    name: string;
    role: string;
    affiliation: string;
  }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Technical Tracks', href: '#tracks' },
  { label: 'Publication', href: '#guidelines' },
  { label: 'Editors', href: '#committees' },
  {
    label: 'Call for Contributions',
    href: '#call-for-contributions',
    children: [
      { label: 'Call for Papers', href: '#call-for-papers' },
      { label: 'Important Dates', href: '#important-dates' },
    ],
  },
];

export const HERO_METRICS: HeroMetric[] = [
  { value: '2', label: 'DAYS' },
  { value: '7', label: 'TECHNICAL TRACKS' },
  { value: '500+', label: 'EXPECTED SUBMISSIONS' },
  { value: '100', label: 'ACCEPTED PAPERS' },
];

export const TECHNICAL_TRACKS: TechnicalTrack[] = [
  {
    id: 'electrical-sensors',
    number: '01',
    title: 'Electrical Sensors',
    shortDescription:
      'Resistive, capacitive, inductive, and solid-state transducers.',
    iconName: 'Zap',
    accentColor: 'from-[#00629B] to-[#0085C3]',
    topics: [
      'Piezoresistive, capacitive, and inductive transducers',
      'MEMS/NEMS electrical micro-sensors and readout circuits',
      'Solid-state Hall-effect, magnetic, and current sensors',
      'Low-noise signal conditioning and precision instrumentation',
    ],
    applications:
      'Smart grids, automotive electronics, structural health monitoring, and precision industrial metrology.',
  },
  {
    id: 'optical-sensors',
    number: '02',
    title: 'Optical Sensors',
    shortDescription:
      'Photonic, fiber-optic, spectroscopic, and optoelectronic sensors.',
    iconName: 'Eye',
    accentColor: 'from-[#0077B6] to-[#00A9CE]',
    topics: [
      'Fiber Bragg Grating (FBG) and photonic crystal sensors',
      'Surface Plasmon Resonance (SPR) and interferometric probes',
      'Infrared, LiDAR, hyperspectral, and Raman spectroscopy systems',
      'Integrated silicon photonics and optoelectronic detectors',
    ],
    applications:
      'Environmental telemetry, autonomous navigation, non-destructive optical testing, and telecom sensing.',
  },
  {
    id: 'quantum-sensors',
    number: '03',
    title: 'Quantum Sensors',
    shortDescription:
      'Quantum metrology, nanoscale phenomena, and physical transducers.',
    iconName: 'Atom',
    accentColor: 'from-[#0F4C81] to-[#0096C7]',
    topics: [
      'NV-center diamond magnetometry and spin-based sensing',
      'Atomic interferometry, cold-atom clocks, and gravimetry',
      'Superconducting quantum interference devices (SQUIDs)',
      '2D materials, graphene, and quantum-dot transducer physics',
    ],
    applications:
      'Ultra-high-sensitivity magnetometry, fundamental physics instrumentation, and GPS-denied navigation.',
  },
  {
    id: 'cyber-systems',
    number: '04',
    title: 'Sensors for Cyber Physical System',
    shortDescription:
      'Smart edge nodes and secure sensing for Cyber-Physical Systems.',
    iconName: 'Cpu',
    accentColor: 'from-[#00629B] to-[#0EA5E9]',
    topics: [
      'TinyML, neuromorphic sensing, and edge sensor fusion',
      'Wireless Sensor Networks (WSNs) and LPWAN/5G/6G IoT nodes',
      'Hardware-rooted security, tamper detection, and resilient CPS',
      'Energy harvesting and ultra-low-power autonomous sensor nodes',
    ],
    applications:
      'Smart cities, intelligent transportation, autonomous robotics, and distributed environmental monitoring.',
  },
  {
    id: 'industry-4-5',
    number: '05',
    title: 'Sensors for Intrusion Detection 4.0/5.0',
    shortDescription:
      'Industrial automation, predictive maintenance, and digital twins.',
    iconName: 'Factory',
    accentColor: 'from-[#1B3B5A] to-[#0077B6]',
    topics: [
      'Real-time telemetry for digital twins and smart factories',
      'Vibration, acoustic emission, and thermal predictive diagnostics',
      'Tactile and force-feedback sensing for human-robot collaboration',
      'Harsh-environment industrial sensors and IIoT gateways',
    ],
    applications:
      'Zero-defect manufacturing, cobotics, predictive asset management, and sustainable industrial operations.',
  },
  {
    id: 'simulation-modelling',
    number: '06',
    title: 'Simulations & Modelling for Sensor design',
    shortDescription:
      'Multiphysics FEM modeling, CAD optimization, and characterization.',
    iconName: 'Layers',
    accentColor: 'from-[#0284C7] to-[#00A9CE]',
    topics: [
      'Finite Element Method (FEM) and multiphysics coupled analysis',
      'Compact behavioral Verilog-A / SPICE models for transducers',
      'AI-assisted inverse design and sensitivity topology optimization',
      'Drift, hysteresis, thermal cross-sensitivity, and reliability modeling',
    ],
    applications:
      'Pre-fabrication prototyping, MEMS foundry design-rule verification, and digital calibration pipelines.',
  },
  {
    id: 'biosensors',
    number: '07',
    title: 'Biosensors',
    shortDescription:
      'Biomedical diagnostics, wearables, and lab-on-a-chip detection.',
    iconName: 'Activity',
    accentColor: 'from-[#0891B2] to-[#00A9CE]',
    topics: [
      'Electrochemical, enzymatic, and aptamer-based biosensors',
      'Microfluidic lab-on-a-chip and point-of-care diagnostics',
      'Flexible, epidermal, and implantable wearable health patches',
      'Biocompatible nanomaterials for pathogen and biomarker detection',
    ],
    applications:
      'Clinical point-of-care testing, continuous physiological monitoring, food safety, and water quality assurance.',
  },
];

export const PUBLICATION_SPECS: PublicationSpec[] = [
  {
    id: 'peer-review',
    badge: 'Quality Assurance',
    title: 'Rigorous Peer Review',
    highlight: '~20% Acceptance Rate',
    description:
      'Strict independent review maintaining high scientific and technical standards.',
    bullets: [
      'Single-blind peer review',
      'Minimum 2 independent reviewers',
      'Turnitin screening',
      '~20% selective acceptance rate',
    ],
    iconName: 'ShieldCheck',
  },
  {
    id: 'manuscript-guidelines',
    badge: 'Author Formatting',
    title: 'Manuscript Guidelines',
    highlight: '4-Page Format',
    description:
      'Original English manuscripts formatted strictly to the conference standards.',
    bullets: [
      'Written in clear English',
      'Standard 4-page format',
      'CMT',
      'Camera-ready PDF upon acceptance',
    ],
    iconName: 'FileText',
  },
  {
    id: 'proceedings-access',
    badge: 'Archival Dissemination',
    title: 'Proceedings & Access',
    highlight: 'Electronic Volume',
    description:
      'Presented papers compiled into the official electronic conference proceedings.',
    bullets: [
      'Scopus Indexed Proceedings',
      'Proceedings as a chapter in edited book',
      'Publication - COPAL Publications'
    ],
    iconName: 'BookOpen',
  },
];

export const VOLUME_EDITORS: VolumeEditor[] = [
  {
    id: 'editor-1',
    initials: 'GB',
    avatarUrl: '/images/editor-gaurav.jpg',
    name: 'Prof. Gaurav Kumar Bharti',
    role: 'Lead Volume Editor',
    affiliation:
      'Department of Applied Science and Humanities, IIMT University, Greater Noida Campus',
    email: 'gauravkumarbharti7@ieee.org',
    phone: '+91 9871479360',
    academicUrl: 'https://orcid.org/0000-0002-7613-5062',
    academicLabel: 'ORCID',
    linkedinUrl:
      'https://www.linkedin.com/in/prof-dr-gaurav-kumar-bharti-b3311b230/',
  },
  {
    id: 'editor-2',
    initials: 'VD',
    avatarUrl: '/images/editor-vikas.jpg',
    name: 'Prof. Vikas Dhawan',
    role: 'Co-Editor',
    affiliation: 'Director General, IIMT Group of Colleges',
    email: 'dg_gn@iimtindia.net',
    academicUrl: 'https://www.researchgate.net/profile/Vikas-Dhawan-2',
    academicLabel: 'ResearchGate',
    linkedinUrl:
      'https://www.linkedin.com/search/results/all/?keywords=Vikas%20Dhawan%20IIMT',
  },
];

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    milestone: 'Call for Papers (CFP) Release',
    date: '25 December 2026',
    timeIST: '10:00 AM IST (UTC+05:30)',
    status: 'open',
    note: 'Official call for papers and CMT portal guidelines released across all 7 tracks.',
    details:
      'Authors may begin preparing and uploading original, unpublished 4-page English manuscripts via CMT across all 7 sensing tracks.',
  },
  {
    milestone: 'Full Paper Submission Deadline',
    date: '31 January 2027',
    timeIST: '11:59 PM IST (UTC+05:30)',
    status: 'highlight',
    note: 'Strict deadline for full manuscript submission via CMT and Turnitin screening.',
    details:
      'All submissions must be uploaded in PDF format via CMT by 23:59 IST. Manuscripts undergo mandatory Turnitin screening prior to peer review.',
  },
  {
    milestone: 'Notification of Acceptance',
    date: '15 March 2027',
    timeIST: '06:00 PM IST (UTC+05:30)',
    status: 'upcoming',
    note: 'Acceptance decisions communicated following peer-review evaluation.',
    details:
      'Peer-review feedback and acceptance notifications are sent to corresponding authors through CMT.',
  },
  {
    milestone: 'Camera-Ready Manuscript Submission',
    date: '31 March 2027',
    timeIST: '11:59 PM IST (UTC+05:30)',
    status: 'upcoming',
    note: 'Final COPAL-formatted PDF upload and mandatory presenter registration.',
    details:
      'Accepted authors must incorporate reviewer feedback, follow COPAL Publishing guidelines, and submit camera-ready manuscripts.',
  },
  {
    milestone: 'Complete Volume Files Delivered to Publisher',
    date: '05 April 2027',
    timeIST: '06:00 PM IST (UTC+05:30)',
    status: 'upcoming',
    note: 'Compiled volume manuscripts and editorial front-matter transmitted to Copal Publishers.',
    details:
      'Volume editors deliver finalized camera-ready chapter files and metadata to Copal Publishers Pvt. Ltd. for proceedings production.',
  },
  {
    milestone: 'ICAST 2027 Conference Dates',
    date: '16–17 April 2027',
    timeIST: '09:00 AM IST (UTC+05:30)',
    status: 'highlight',
    note: 'Two-day technical symposium at IIMT University, Greater Noida, India.',
    details:
      'Inaugural keynote, parallel technical track sessions across all 7 sensing domains, and interactive researcher discussions hosted at IIMT University, Knowledge Park III, Greater Noida, Uttar Pradesh, India.',
  },
  {
    milestone: 'Desired Publication Date',
    date: 'July–August 2027',
    timeIST: 'Online Electronic Volume',
    status: 'upcoming',
    note: 'Scheduled publication of the edited book chapter proceedings by Copal Publishers.',
    details:
      'Official publication of accepted and presented papers as chapters in the edited book proceedings by Copal Publishers Pvt. Ltd.',
  },
];

export const PROGRAM_COMMITTEES: CommitteeGroup[] = [
  {
    groupName: 'Volume Editorial Board',
    members: [
      {
        name: 'Dr. Gaurav Kumar Bharti',
        role: 'Lead Volume Editor',
        affiliation: 'Department of ASU (Full credentials pending verification)',
      },
      {
        name: 'Dr. Vilas Dhavan',
        role: 'Volume Co-Editor',
        affiliation: 'Affiliation Pending Verification',
      },
    ],
  },
  {
    groupName: 'Technical Societies & Host Leadership',
    members: [
      {
        name: 'IEEE Sensors Council Representative',
        role: 'Technical Co-Sponsor Liaison',
        affiliation: 'IEEE Sensors Council (Sponsoring Society)',
      },
      {
        name: 'IEEE Uttar Pradesh Section Executive',
        role: 'Section Co-Organizer Representative',
        affiliation: 'IEEE UP Section, Region 10',
      },
      {
        name: 'School of Engineering & Technology',
        role: 'Host Institutional Chair',
        affiliation: 'IIMT University, Greater Noida, UP, India',
      },
    ],
  },
  {
    groupName: 'Technical Track Coordination',
    members: [
      {
        name: 'Tracks 01–03 Review Panel',
        role: 'Electrical, Optical & Quantum Sensing',
        affiliation: 'International Technical Program Committee',
      },
      {
        name: 'Tracks 04–05 Review Panel',
        role: 'Cyber Systems & Industry 4.0 / 5.0',
        affiliation: 'International Technical Program Committee',
      },
      {
        name: 'Tracks 06–07 Review Panel',
        role: 'Simulation, Modelling & Biosensors',
        affiliation: 'International Technical Program Committee',
      },
    ],
  },
];
