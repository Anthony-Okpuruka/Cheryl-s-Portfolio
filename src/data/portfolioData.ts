export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export interface ExperienceItem {
  number: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  number: string;
  title: string;
  issuer: string;
  details?: string;
  date: string;
}

export interface StrengthItem {
  index: string;
  title: string;
  elaboration: string;
}

export const PROFILE = {
  fullName: 'Cheryl Ifunanya Okpuruka',
  displayName: 'Cheryl Okpuruka',
  firstName: 'Cheryl',
  lastName: 'Okpuruka',
  monogram: 'CO',
  navSubtitle: 'LEGAL PROFESSIONAL',
  heroKicker: 'LEGAL PROFESSIONAL · PORT HARCOURT, NIGERIA',
  designation: 'LAW GRADUATE | LEGAL SUPPORT | LEGAL RESEARCH',
  heroIntro:
    'A law graduate with a passion for legal research, professional excellence and the evolving intersection of law and technology.',
  verticalCaption: 'LAW · RESEARCH · PROFESSIONAL DEVELOPMENT',
  portraitPath: '/assets/aistudio/image_660a6438.png',
  cvPath: '/assets/aistudio/Cheryl_Okpuruka_Updated_CV_8d1f757c.pdf',
  location: 'Port Harcourt, Rivers State, Nigeria',
  email: 'cherylokpuruka@gmail.com',
  phoneDisplay: '+234 703 187 5844',
  phoneHref: 'tel:+2347031875844',
  linkedinUrl: 'https://www.linkedin.com/in/cheryl-okpuruka-2483522a1/',
  linkedinLabel: 'linkedin.com/in/cheryl-okpuruka-2483522a1',
  footerTagline: 'Legal Knowledge. Professional Integrity. Continuous Growth.',
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  'Cheryl Ifunanya Okpuruka is a Law graduate of Godfrey Okoye University, Enugu, with practical experience in legal research, documentation, administrative support and professional communication.',
  'Her professional experience includes working as a Legal Intern at Osanakpo & Co., where she supported legal research, assisted with legal documentation, attended court proceedings and gained practical exposure to courtroom processes.',
  'Beyond her legal background, Cheryl has developed an interest in legal technology, virtual legal assistance and AI-driven workflow automation.',
  'She brings together an organised approach, attention to detail and a commitment to continuous professional development.',
] as const;

export const CAREER_INTERESTS = [
  'Virtual Assistance',
  'Legal Administrative Support',
  'Legal Technology',
  'AI & Workflow Automation',
  'Remote Business Support',
  'Legal Operations',
] as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'LEGAL RESEARCH',
    description:
      'Research and information gathering to support legal matters and case preparation.',
    focus: 'Case Preparation · Information Gathering',
  },
  {
    number: '02',
    title: 'LEGAL WRITING & DOCUMENTATION',
    description:
      'Document preparation, proofreading and assistance with legal documentation.',
    focus: 'Drafting Support · Proofreading · Accuracy',
  },
  {
    number: '03',
    title: 'LEGAL ADMINISTRATIVE SUPPORT',
    description:
      'Organising information, maintaining records and supporting administrative processes.',
    focus: 'Virtual Assistance · Operational Order',
  },
  {
    number: '04',
    title: 'PROFESSIONAL COMMUNICATION',
    description:
      'Email correspondence, client communication and professional relationship management.',
    focus: 'Correspondence · Client Relations',
  },
  {
    number: '05',
    title: 'RECORDS MANAGEMENT',
    description:
      'Organising documents, maintaining information and handling responsibilities with attention to detail.',
    focus: 'Confidentiality · Structured Filing',
  },
  {
    number: '06',
    title: 'LEGAL TECHNOLOGY',
    description:
      'Interest and training in virtual legal assistance, AI tools and workflow automation.',
    focus: 'AI Fundamentals · Workflow Automation',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    organization: 'OSANAKPO & CO.',
    role: 'Legal Intern',
    period: 'October 2025 – July 2026',
    summary:
      'Supported legal research, documentation, and courtroom exposure within a structured legal practice environment.',
    highlights: [
      'Conducted legal research to support legal matters and case preparation.',
      'Assisted with legal documentation and administrative tasks.',
      'Attended court proceedings and gained practical exposure to courtroom processes.',
      'Supported document organisation and accuracy.',
      'Developed professional communication and organisational skills.',
    ],
  },
  {
    number: '02',
    organization: 'FLOWMINGO',
    role: 'Sales Partner',
    period: 'August 2025 – June 2026',
    summary:
      'Supported customer-facing business operations, client communication, and long-term relationship management.',
    highlights: [
      'Supported customer-facing sales activities.',
      'Assisted with customer relationship management.',
      'Developed communication and organisational skills.',
      'Gained experience supporting business activities.',
    ],
  },
];

export const EDUCATION = {
  institution: 'GODFREY OKOYE UNIVERSITY',
  location: 'Enugu, Nigeria',
  degree: 'Bachelor of Laws (LL.B.)',
  period: '2021 – 2026',
  note: 'Foundational legal education spanning legal research methodology, statutory analysis, legal writing, and professional ethics.',
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    number: '01',
    title: 'VIRTUAL LEGAL ASSISTANCE',
    issuer: 'Nestuge',
    details: 'Must Have Skills for Virtual Legal Assistants + Job Application Kit.',
    date: 'Completed June 2026',
  },
  {
    number: '02',
    title: 'AI & AUTOMATION TRAINING',
    issuer: 'Professional Development',
    details: 'AI tools and workflow automation fundamentals for remote and legal operations.',
    date: 'Completed',
  },
  {
    number: '03',
    title: 'ASSOCIATE MEMBER, CHARTERED INSTITUTE OF ARBITRATORS (ACArb)',
    issuer: 'Nigerian Institute of Chartered Arbitrators (NICArb)',
    details: 'Associate membership in arbitration and alternative dispute resolution.',
    date: '2024',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    index: 'I',
    title: 'Strong organisational and communication skills.',
    elaboration:
      'Structured correspondence, clear written reporting, and calm coordination across remote and in-person teams.',
  },
  {
    index: 'II',
    title: 'Attention to detail and problem-solving.',
    elaboration:
      'Careful review of legal documents, dates, and records with a methodical approach to resolving administrative bottlenecks.',
  },
  {
    index: 'III',
    title: 'Professional handling of documents and confidential information.',
    elaboration:
      'Discretion, accuracy, and disciplined record-keeping aligned with legal industry expectations.',
  },
  {
    index: 'IV',
    title: 'Time management and meeting deadlines.',
    elaboration:
      'Reliable prioritisation across concurrent research tasks, documentation timelines, and daily correspondence.',
  },
  {
    index: 'V',
    title: 'Independent and collaborative working ability.',
    elaboration:
      'Self-directed execution in remote legal support roles paired with responsive collaboration alongside colleagues.',
  },
  {
    index: 'VI',
    title: 'Adaptability and willingness to learn.',
    elaboration:
      'Continuous engagement with modern digital tools, Microsoft Word, Google Docs, and AI-enabled workflow practices.',
  },
];
