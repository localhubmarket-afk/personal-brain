export interface PublicLinks {
  email: string;
  mailto: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  pressEnPath: string;
  pressFrPath: string;
}

export interface IdentityProfile {
  displayName: string;
  primaryTitle: string;
  subtitleShort: string;
  location: string;
  timeZone: string;
  languages: readonly [string, string];
  missionStatement: string;
  dyslexiaAdvantageStatement: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroThesisSentences: readonly [string, string, string];
  heroChips: readonly [string, string, string, string];
  firstPartyPreferenceNote: string;
  links: PublicLinks;
  complianceStatement: string;
}

export interface FirewallRouteLink {
  label: string;
  href: string;
  external: boolean;
}

export interface SignalFirewallCard {
  id: string;
  code: string;
  audience: string;
  boundaryNote: string;
  summary: string;
  links: readonly FirewallRouteLink[];
}

export interface ProofLink {
  label: string;
  url: string;
}

export type SystemDiagramId =
  | "municipal-workflow"
  | "cognitive-training"
  | "cultural-commons"
  | "shared-blueprint";

export interface SystemProject {
  id: string;
  code: string;
  name: string;
  category: string;
  governanceBadge?: string;
  bentoSpan: "wide" | "compact";
  diagramId: SystemDiagramId;
  roleInMission: string;
  barrierRemoved: string;
  scope: string;
  architecture: readonly string[];
  wcagStandard: string;
  verificationSlot?: string;
  statusLabel: string;
  proofLinks: readonly ProofLink[];
  verifiedHighlights: readonly string[];
}

export interface RegulatoryCatalyst {
  id: string;
  effectiveDate: string;
  jurisdiction: string;
  instrument: string;
  operationalImpact: string;
}

export type BrainClusterId = "core" | "standards" | "systems" | "stack";

export interface BrainClusterMeta {
  id: BrainClusterId;
  code: string;
  title: string;
  summary: string;
}

export interface BrainNode {
  id: string;
  cluster: BrainClusterId;
  label: string;
  shortTag: string;
  xPercent: number;
  yPercent: number;
  purpose: string;
  barrierRemoved: string;
  wcagStandard: string;
  liveProofLabel: string;
  liveProofUrl?: string;
  relatedNodeIds: readonly string[];
}

export interface BrainEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
}

export interface StaticBrainPassage {
  id: string;
  title: string;
  sectionHref: string;
  sectionLabel: string;
  keywords: readonly string[];
  content: string;
}

export interface CitedSource {
  id: string;
  title: string;
  sectionHref: string;
  sectionLabel: string;
}

export interface PromptChip {
  id: string;
  question: string;
  passageIds: readonly string[];
  localAnswer: string;
}

export const REFUSAL_MESSAGE =
  "That detail is not recorded in this portfolio. Contact François directly at francois@localmarkethub.ca or review his career background on LinkedIn.";

export const HARD_BLOCK_MESSAGE =
  "This interactive index does not issue pricing quotes, compliance warranties, or availability commitments. Contact François directly at francois@localmarkethub.ca.";

export const BRAIN_UI_SCOPE_NOTICE =
  "Informational Notice: Responses summarize static portfolio records only and attach inline [ID] citations. Output does not constitute a commercial offer, pricing quote, compliance warranty, or scheduling commitment.";

export const identityData: IdentityProfile = {
  displayName: "François Forestier",
  primaryTitle:
    "Principal Accessibility Systems Architect & Commercial Operator",
  subtitleShort: "Accessibility Systems Architect",
  location: "Vancouver, British Columbia, Canada",
  timeZone: "Pacific Time (PT / UTC-8)",
  languages: ["English (Bilingual)", "French (Bilingual)"],
  missionStatement:
    "Inaccessible software excludes people with disabilities from full economic participation. I engineer WCAG 2.2 Level AA systems, W3C COGA cognitive workflows, and zero-PII AI that lower cognitive load across commercial, municipal, cultural, and consumer infrastructure.",
  dyslexiaAdvantageStatement:
    "Dyslexia forced me to treat dense forms as systems defects; I engineer cognitive load out of municipal and consumer software.",
  heroHeadline:
    "Principal Accessibility Systems Architect & Commercial Operator",
  heroSubheadline:
    "Engineering WCAG 2.2 Level AA infrastructure, W3C COGA cognitive accessibility, and zero-PII AI across municipal, commercial, and consumer systems.",
  heroThesisSentences: [
    "Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART demonstrate shipped WCAG 2.2 Level AA architecture across sovereign GovTech, consumer health, and non-profit community infrastructure.",
    "Dyslexia forced me to treat dense forms as systems defects; I engineer cognitive load out of municipal and consumer software.",
    "First-party native CSS preference tokens, spatial UI mapping, and static-grounded AI replace fragile third-party overlays with durable economic access.",
  ],
  heroChips: [
    "Engineered to WCAG 2.2 AA",
    "W3C COGA + EN 301 549 v4.1.1",
    "3 Live Systems",
    "Vancouver, BC — EN / FR",
  ],
  firstPartyPreferenceNote:
    "First-party native CSS design-token preferences honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7 & W3C COGA Objective 8) — zero third-party JS overlays.",
  links: {
    email: "francois@localmarkethub.ca",
    mailto: "mailto:francois@localmarkethub.ca",
    linkedinUrl: "https://www.linkedin.com/in/francois-f",
    linkedinLabel: "Career Background on LinkedIn",
    githubUrl: "https://github.com/localhubmarket-afk",
    githubLabel: "GitHub",
    pressEnPath: "/press",
    pressFrPath: "/fr/presse",
  },
  complianceStatement:
    "Engineered to WCAG 2.2 Level AA baselines (self-assessed VPAT 2.5Rev INT methodology): 3px #005fcc focus rings, >= 44x44px interactive targets, keyboard-complete navigation, and first-party native CSS preferences honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7).",
};

export const signalFirewallCards: readonly SignalFirewallCard[] = [
  {
    id: "firewall-investors",
    code: "ROUTE 01",
    audience: "For Investors",
    boundaryNote: "Commercial SaaS & GovTech Only",
    summary:
      "Inspect sovereign Canadian B2B/B2G permitting workflows on Local Market Hub or request the gated Commercial Traction Teaser and Data Room.",
    links: [
      {
        label: "localmarkethub.ca",
        href: "https://www.localmarkethub.ca/",
        external: true,
      },
      {
        label: "Investor Brief & Data Room",
        href: "/press#investor-brief",
        external: false,
      },
    ],
  },
  {
    id: "firewall-press",
    code: "ROUTE 02",
    audience: "For Press & Media",
    boundaryNote: "Unauthenticated EN / FR Press Kits",
    summary:
      "Access the dated zero-adjective fact sheet, five regulatory commentary beats, copy-paste EN/FR bios, audit datasets, and 4-hour interview SLA.",
    links: [
      {
        label: "Press Kit (EN)",
        href: "/press",
        external: false,
      },
      {
        label: "Dossier de presse (FR)",
        href: "/fr/presse",
        external: false,
      },
    ],
  },
  {
    id: "firewall-employers",
    code: "ROUTE 03",
    audience: "For Employers & Advisory",
    boundaryNote: "Off-Hub Career History",
    summary:
      "This portfolio indexes shipped systems rather than employment timelines. Review 10+ years of B2B operations and retail P&L leadership on LinkedIn.",
    links: [
      {
        label: "Career Background on LinkedIn",
        href: "https://www.linkedin.com/in/francois-f",
        external: true,
      },
    ],
  },
  {
    id: "firewall-community",
    code: "ROUTE 04",
    audience: "Open Source & Community",
    boundaryNote: "Public R&D & Independent BC Non-Profit",
    summary:
      "Explore the open-source W3C COGA reference codebase on GitHub and the independent WestPacific LOCAL ART Society (BC-S0085233) directory.",
    links: [
      {
        label: "7am-gym-app GitHub",
        href: "https://github.com/localhubmarket-afk/7am-gym-app",
        external: true,
      },
      {
        label: "7am-gym-app Live",
        href: "https://7am-gym-app.vercel.app/",
        external: true,
      },
      {
        label: "WestPacific LOCAL ART",
        href: "https://westpacific-website.vercel.app/",
        external: true,
      },
    ],
  },
];

export const systemsData: readonly SystemProject[] = [
  {
    id: "local-market-hub",
    code: "SYS-01",
    name: "Local Market Hub",
    category: "Sovereign Canadian B2B / B2G GovTech SaaS",
    governanceBadge: "Commercial Venture — Canadian-Hosted Data Residency",
    bentoSpan: "wide",
    diagramId: "municipal-workflow",
    roleInMission:
      "Opens commercial and municipal market ecosystems to small vendors and operators by replacing complex pen-and-paper compliance with accessible digital workflows.",
    barrierRemoved:
      "Dense paper permits and fragmented spreadsheets exclude neurodivergent vendors and small operators from municipal and physical markets.",
    scope:
      "Sovereign Canadian B2B/B2G permitting, safety compliance, and vendor operations platform. V1 platform deployed with Alpha 3 pilot pipeline conversion.",
    architecture: [
      "Next.js",
      "TypeScript",
      "Supabase (PostgreSQL + RLS)",
      "Zero-PII Minimization",
      "Stripe",
      "Google Cloud APIs",
    ],
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), Ontario AODA, Accessible BC Act, bilingual EN/FR workflows, and Canadian data privacy standards.",
    statusLabel: "V1 Deployed • Alpha 3 Pilot Pipeline Converted",
    proofLinks: [
      {
        label: "localmarkethub.ca",
        url: "https://www.localmarkethub.ca/",
      },
    ],
    verifiedHighlights: [
      "Digitizes 1-click insurance and municipal permit verification with human sign-off and zero personal ID retention.",
      "Provides live English and French bilingual controls alongside 100% Canadian-hosted data residency.",
      "Ships first-party WCAG 2.2 Level AA preference controls including contrast themes, text scaling up to 200%, dyslexia font, reading guide ruler, and Read Aloud audio.",
    ],
  },
  {
    id: "7am-gym-app",
    code: "SYS-02",
    name: "7am-gym-app",
    category: "Open-Source W3C COGA Reference Architecture",
    governanceBadge: "Open-Source Public R&D",
    bentoSpan: "compact",
    diagramId: "cognitive-training",
    roleInMission:
      "Opens science-based physical training tools to neurodivergent users and people with disabilities by removing visual clutter and executive-function friction.",
    barrierRemoved:
      "Cluttered fitness trackers overload working memory, demand manual gym math, and penalize disabled users with streak resets.",
    scope:
      "Open-source WCAG 2.2 Level AA and W3C COGA 8-Objectives reference architecture for resistance training and hypertrophy tracking.",
    architecture: [
      "Web App / TypeScript",
      "W3C COGA 8 Objectives",
      "Supabase Cloud Sync",
      "First-Party Sensory Tokens",
    ],
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA and W3C COGA 8 Objectives targeting dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
    verificationSlot:
      "Verification & Telemetry Slot: CI/CD axe-core + Playwright accessibility pipeline and NASA-TLX cognitive load documentation indexed in GitHub repository.",
    statusLabel: "Live Deployment • Open-Source COGA Reference",
    proofLinks: [
      {
        label: "7am-gym-app.vercel.app",
        url: "https://7am-gym-app.vercel.app/",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/localhubmarket-afk/7am-gym-app",
      },
    ],
    verifiedHighlights: [
      "Replaces mental plate and timer arithmetic with explicit plus-minus steppers and >= 48x48px motor targets.",
      "Tracks rolling 30-day consistency with zero punitive streak resets and 1-tap low-energy rest swaps.",
      "Delivers Grade 6–8 captioned slow-motion form guides, sensory-calm low-saturation mode, and first-party dyslexia typography.",
    ],
  },
  {
    id: "westpacific-local-art",
    code: "SYS-03",
    name: "WestPacific LOCAL ART",
    category: "Community Arts Infrastructure",
    governanceBadge:
      "Independent BC Non-Profit (BC-S0085233) — Separate Governance from Commercial SaaS",
    bentoSpan: "compact",
    diagramId: "cultural-commons",
    roleInMission:
      "Removes financial, language, and digital barriers between Greater Vancouver artists and the public under independent non-profit governance.",
    barrierRemoved:
      "High booth fees, sales commissions, and single-language portals block independent artists and multilingual residents from local art markets.",
    scope:
      "Registered British Columbia non-profit society (WESTPACIFIC LOCAL ART SOCIETY, BC-S0085233) operating a free Local Artist Directory and organizing upcoming public art markets, exhibitions, concerts, and workshops with zero sales commission and free public entry funded by commercial sponsorships.",
    architecture: [
      "Vercel Production Web",
      "First-Party CSS Drawer",
      "4-Language Plain Summaries",
      "Zero-Commission Non-Profit Model",
    ],
    wcagStandard:
      "Ships a first-party native CSS Accessibility & Languages drawer (Esc to close) with High Contrast, Stop Motion, text scaling (100%, 115%, 130%), and multilingual plain-language summaries (English, Français, 中文, ਪੰਜਾਬੀ).",
    statusLabel: "BC Non-Profit (BC-S0085233) • Artist Directory Open",
    proofLinks: [
      {
        label: "westpacific-website.vercel.app",
        url: "https://westpacific-website.vercel.app/",
      },
    ],
    verifiedHighlights: [
      "Operates under independent BC Society incorporation (BC-S0085233), strictly firewalled from commercial SaaS operations.",
      "Lets Greater Vancouver artists retain 100% of sales while commercial sponsorships fund free public admission and workshops.",
      "Provides first-party CSS High Contrast, Stop Motion, 100%/115%/130% scaling, and English, Français, 中文, and ਪੰਜਾਬੀ plain summaries.",
    ],
  },
  {
    id: "neuro-inclusive-framework",
    code: "SYS-04",
    name: "Neuro-Inclusive Systems Framework",
    category: "Shared Architectural Methodology",
    governanceBadge: "Cross-System Engineering Standard",
    bentoSpan: "wide",
    diagramId: "shared-blueprint",
    roleInMission:
      "The shared engineering methodology governing Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART.",
    barrierRemoved:
      "Third-party JavaScript accessibility overlays fail disabled operators, break assistive tech DOM trees, and ignore cognitive load.",
    scope:
      "Combines W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, CAN-ASC-6.2:2025 Equitable AI, spatial UI mapping, and first-party CSS preference tokens.",
    architecture: [
      "W3C COGA 8 Objectives",
      "CAN-ASC-3.1:2025 Plain Language",
      "CAN-ASC-6.2:2025 Equitable AI",
      "EN 301 549 v4.1.1 Clause 9.7",
      "Spatial UI Mapping",
    ],
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA, EN 301 549 v4.1.1 Clause 9.7 user preference preservation, Ontario AODA, and Accessible BC Act.",
    statusLabel: "Active Standard Across All 3 Live Deployments",
    proofLinks: [],
    verifiedHighlights: [
      "Pairs spatial node-and-edge mapping with structured linear list views so visual and screen-reader thinkers inspect identical state.",
      "Enforces CAN-ASC-3.1:2025 Subject-Verb-Object syntax and CAN-ASC-6.2:2025 human-in-the-loop zero-PII AI boundaries.",
      "Honors OS prefers-reduced-motion and prefers-contrast via native CSS design tokens rather than fragile third-party JS widgets.",
    ],
  },
];

export const regulatoryCatalysts: readonly RegulatoryCatalyst[] = [
  {
    id: "webaim-2026",
    effectiveDate: "Feb 2026",
    jurisdiction: "Global Benchmark",
    instrument: "WebAIM Million 2026 Study",
    operationalImpact:
      "95.9% of the top one million homepages still exhibit detectable WCAG 2 failures, proving ad-hoc widgets have not solved structural accessibility.",
  },
  {
    id: "en-301-549",
    effectiveDate: "2026 Active",
    jurisdiction: "European Union",
    instrument: "EN 301 549 v4.1.1 (EAA Harmonized Standard)",
    operationalImpact:
      "Codifies WCAG 2.2 alignment and Clause 9.7 preservation of OS user contrast, motion, and typography preferences across commercial digital products.",
  },
  {
    id: "france-carrefour-2026",
    effectiveDate: "Dec 4, 2026",
    jurisdiction: "France (EAA / RGAA)",
    instrument: "Carrefour Commercial Accessibility Enforcement Milestone",
    operationalImpact:
      "Demonstrates active European enforcement pressure on high-volume retail and commercial e-commerce workflows.",
  },
  {
    id: "ontario-aoda-2026",
    effectiveDate: "Dec 31, 2026",
    jurisdiction: "Ontario, Canada",
    instrument: "AODA Statutory Accessibility Compliance Report Deadline",
    operationalImpact:
      "Requires businesses and non-profits with 20+ employees and designated public-sector bodies to file WCAG 2.0/2.2 aligned compliance attestations.",
  },
  {
    id: "us-ada-title-ii-2027",
    effectiveDate: "Apr 26, 2027",
    jurisdiction: "United States",
    instrument: "DOJ ADA Title II Web & Mobile Rule",
    operationalImpact:
      "Extends enforceable technical accessibility compliance across municipal and local government digital permitting and public event portals.",
  },
  {
    id: "canada-aca-2027",
    effectiveDate: "Dec 5, 2027",
    jurisdiction: "Canada (Federal)",
    instrument: "Accessible Canada Act Regulations (SOR/2025-255)",
    operationalImpact:
      "Mandates CAN/ASC - EN 301 549 digital technology conformance, accessibility statements, and procurement accountability for federally regulated entities.",
  },
];

export const brainClusters: readonly BrainClusterMeta[] = [
  {
    id: "core",
    code: "CORE",
    title: "Center Core",
    summary:
      "Engineering-first systems architecture treating cognitive friction as a removable structural defect.",
  },
  {
    id: "standards",
    code: "CLUSTER A",
    title: "Structural Standards",
    summary:
      "WCAG 2.2 Level AA, W3C COGA 8 Objectives, CAN-ASC-3.1/6.2:2025, and EN 301 549 v4.1.1 baselines.",
  },
  {
    id: "systems",
    code: "CLUSTER B",
    title: "Live Shipped Systems",
    summary:
      "Firewalled commercial GovTech SaaS, open-source COGA R&D, and independent BC non-profit infrastructure.",
  },
  {
    id: "stack",
    code: "CLUSTER C",
    title: "Technical Stack",
    summary:
      "Static-shell Next.js 16, PostgreSQL RLS, citation-locked Gemini 4 Hydrogen, and Vercel CI/CD.",
  },
];

export const brainNodes: readonly BrainNode[] = [
  {
    id: "core-economic-access",
    cluster: "core",
    label: "Economic Access for People with Disabilities",
    shortTag: "Systems Architecture + Operations",
    xPercent: 50,
    yPercent: 48,
    purpose:
      "Treats dense forms and inaccessible workflows as systems defects, engineering cognitive load out of municipal, commercial, and consumer software.",
    barrierRemoved:
      "Linear, high-friction interfaces exclude disabled vendors, residents, and consumers from economic participation.",
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA, W3C COGA 8 Objectives, and EN 301 549 v4.1.1 Clause 9.7.",
    liveProofLabel: "Demonstrated across 3 live deployments",
    relatedNodeIds: [
      "std-wcag",
      "std-cognitive-load",
      "std-multilingual-privacy",
      "sys-local-market-hub",
      "sys-7am-gym",
      "sys-westpacific",
      "sys-framework",
      "tech-gemini",
    ],
  },
  {
    id: "std-wcag",
    cluster: "standards",
    label: "WCAG 2.2 Level AA",
    shortTag: "EN 301 549 v4.1.1 • AODA • ABCA",
    xPercent: 20,
    yPercent: 14,
    purpose:
      "Embeds perceptual, motor, and keyboard baselines plus first-party CSS preference tokens directly into component architecture.",
    barrierRemoved:
      "Low contrast, small tap targets, and third-party JS overlays break assistive technologies and block disabled users.",
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), EN 301 549 v4.1.1 Clause 9.7, AODA, and Accessible BC Act.",
    liveProofLabel: "Verified on localmarkethub.ca",
    liveProofUrl: "https://www.localmarkethub.ca/",
    relatedNodeIds: [
      "core-economic-access",
      "sys-local-market-hub",
      "sys-7am-gym",
      "sys-westpacific",
      "sys-framework",
    ],
  },
  {
    id: "std-cognitive-load",
    cluster: "standards",
    label: "Cognitive Load Reduction",
    shortTag: "W3C COGA • CAN-ASC-3.1:2025",
    xPercent: 50,
    yPercent: 13,
    purpose:
      "Applies W3C COGA 8 Objectives and CAN-ASC-3.1:2025 Subject-Verb-Object plain language alongside stepper controls.",
    barrierRemoved:
      "Working-memory overload excludes users with dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
    wcagStandard:
      "W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, and WCAG 2.2 1.4.12 / 3.2.6 / 3.3.7.",
    liveProofLabel: "Verified on 7am-gym-app.vercel.app",
    liveProofUrl: "https://7am-gym-app.vercel.app/",
    relatedNodeIds: [
      "core-economic-access",
      "sys-7am-gym",
      "sys-local-market-hub",
      "sys-framework",
    ],
  },
  {
    id: "std-multilingual-privacy",
    cluster: "standards",
    label: "Multilingual & Canadian Privacy",
    shortTag: "EN / FR • Zero-PII • CAN-ASC-6.2",
    xPercent: 80,
    yPercent: 14,
    purpose:
      "Combines bilingual EN/FR and community-language plain summaries with Canadian data residency and zero-PII minimization.",
    barrierRemoved:
      "Single-language legal forms and cross-border PII exposure deter Francophone, immigrant, and municipal operators.",
    wcagStandard:
      "WCAG 2.2 3.1.1/3.1.2 Language Identification, CAN-ASC-6.2:2025 Equitable AI, and Canadian privacy baselines.",
    liveProofLabel: "Verified on westpacific-website.vercel.app",
    liveProofUrl: "https://westpacific-website.vercel.app/",
    relatedNodeIds: [
      "core-economic-access",
      "sys-local-market-hub",
      "sys-westpacific",
      "tech-supabase-rls",
    ],
  },
  {
    id: "sys-local-market-hub",
    cluster: "systems",
    label: "Local Market Hub",
    shortTag: "Sovereign B2B / B2G GovTech",
    xPercent: 16,
    yPercent: 34,
    purpose:
      "Digitizes municipal permitting, safety compliance, booth mapping, and vendor operations with zero-PII data minimization.",
    barrierRemoved:
      "Manual paper compliance and spreadsheet administration exclude small and neurodivergent vendors from local markets.",
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA, Ontario AODA, Accessible BC Act, bilingual EN/FR, and Canadian data privacy.",
    liveProofLabel: "localmarkethub.ca",
    liveProofUrl: "https://www.localmarkethub.ca/",
    relatedNodeIds: [
      "core-economic-access",
      "std-wcag",
      "std-cognitive-load",
      "std-multilingual-privacy",
      "sys-framework",
      "tech-nextjs-ts",
      "tech-supabase-rls",
    ],
  },
  {
    id: "sys-7am-gym",
    cluster: "systems",
    label: "7am-gym-app",
    shortTag: "Open-Source W3C COGA Reference",
    xPercent: 16,
    yPercent: 51,
    purpose:
      "Provides an open-source resistance training and hypertrophy reference app implementing W3C COGA 8 Objectives.",
    barrierRemoved:
      "Visual clutter, manual plate math, and punitive streak resets create executive-function barriers in fitness software.",
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA and W3C COGA adaptations for dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
    liveProofLabel: "7am-gym-app.vercel.app",
    liveProofUrl: "https://7am-gym-app.vercel.app/",
    relatedNodeIds: [
      "core-economic-access",
      "std-wcag",
      "std-cognitive-load",
      "sys-framework",
      "tech-nextjs-ts",
      "tech-supabase-rls",
      "tech-vercel",
    ],
  },
  {
    id: "sys-westpacific",
    cluster: "systems",
    label: "WestPacific LOCAL ART",
    shortTag: "BC Non-Profit (BC-S0085233)",
    xPercent: 16,
    yPercent: 68,
    purpose:
      "Operates as an independent BC non-profit society (BC-S0085233) running a free artist directory and zero-commission public arts programs.",
    barrierRemoved:
      "High booth fees, sales commissions, ticket costs, and single-language portals exclude creators and multilingual residents.",
    wcagStandard:
      "First-party native CSS drawer (Esc to close) with High Contrast, Stop Motion, 100%/115%/130% scaling, and English, Français, 中文, ਪੰਜਾਬੀ summaries.",
    liveProofLabel: "westpacific-website.vercel.app",
    liveProofUrl: "https://westpacific-website.vercel.app/",
    relatedNodeIds: [
      "core-economic-access",
      "std-wcag",
      "std-multilingual-privacy",
      "sys-framework",
      "tech-vercel",
    ],
  },
  {
    id: "sys-framework",
    cluster: "systems",
    label: "Neuro-Inclusive Systems Framework",
    shortTag: "COGA + CAN-ASC-3.1 / 6.2",
    xPercent: 16,
    yPercent: 85,
    purpose:
      "Unites W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, CAN-ASC-6.2:2025 Equitable AI, spatial mapping, and first-party CSS tokens.",
    barrierRemoved:
      "Third-party JS accessibility overlays fail disabled operators and introduce brittle DOM mutations.",
    wcagStandard:
      "WCAG 2.2 Level AA, EN 301 549 v4.1.1 Clause 9.7, AODA, and Accessible BC Act architectural standard.",
    liveProofLabel: "Applied across all 3 live deployments",
    relatedNodeIds: [
      "core-economic-access",
      "std-wcag",
      "std-cognitive-load",
      "sys-local-market-hub",
      "sys-7am-gym",
      "sys-westpacific",
      "tech-nextjs-ts",
    ],
  },
  {
    id: "tech-nextjs-ts",
    cluster: "stack",
    label: "Next.js / TypeScript",
    shortTag: "Static-Shell Cache Components",
    xPercent: 84,
    yPercent: 34,
    purpose:
      "Delivers prerendered HTML shells, strict TypeScript contracts, Schema.org entity disambiguation, and semantic landmarks.",
    barrierRemoved:
      "Heavy client bundles and hydration layout flashes degrade screen-reader and mobile reliability.",
    wcagStandard:
      "Semantic landmarks (<header>, <nav>, <main>, <dialog>), zero hydration flash, and strict TypeScript safety.",
    liveProofLabel: "Powers Local Market Hub & Personal Brain",
    liveProofUrl: "https://www.localmarkethub.ca/",
    relatedNodeIds: [
      "sys-local-market-hub",
      "sys-7am-gym",
      "sys-framework",
      "tech-vercel",
    ],
  },
  {
    id: "tech-supabase-rls",
    cluster: "stack",
    label: "Supabase RLS",
    shortTag: "PostgreSQL Row-Level Security",
    xPercent: 84,
    yPercent: 51,
    purpose:
      "Enforces database-level tenant isolation, zero-PII compliance attestations, and non-destructive cloud workout sync.",
    barrierRemoved:
      "Ad-hoc spreadsheet sharing exposes vendor records and loses user progress across devices.",
    wcagStandard:
      "Supports Canadian data residency governance and safe state recovery.",
    liveProofLabel: "Deployed in Local Market Hub & 7am-gym-app",
    liveProofUrl: "https://www.localmarkethub.ca/",
    relatedNodeIds: [
      "std-multilingual-privacy",
      "sys-local-market-hub",
      "sys-7am-gym",
    ],
  },
  {
    id: "tech-gemini",
    cluster: "stack",
    label: "Gemini 4 Hydrogen",
    shortTag: "Citation-Locked Static Index",
    xPercent: 84,
    yPercent: 68,
    purpose:
      "Summarizes static ID'd portfolio passages with inline citations, hard-blocked commercial liability topics, and PII-redacted server audit logs.",
    barrierRemoved:
      "Unbounded chatbots hallucinate policies or warranties (Moffatt v. Air Canada) and overwhelm users with dense prose.",
    wcagStandard:
      "CAN-ASC-6.2:2025 human-in-the-loop boundary, SVO output, and polite ARIA live announcements.",
    liveProofLabel: "Active in Ask the Brain below",
    relatedNodeIds: ["core-economic-access", "std-cognitive-load", "tech-vercel"],
  },
  {
    id: "tech-vercel",
    cluster: "stack",
    label: "Vercel CI/CD",
    shortTag: "Edge Production + Audit Gate",
    xPercent: 84,
    yPercent: 85,
    purpose:
      "Publishes globally cached static shells paired with automated build, lint, and accessibility regression gates.",
    barrierRemoved:
      "Slow uncached pages penalize mobile visitors and assistive device users on constrained networks.",
    wcagStandard:
      "Automated production build verification and responsive viewport delivery.",
    liveProofLabel: "westpacific-website.vercel.app",
    liveProofUrl: "https://westpacific-website.vercel.app/",
    relatedNodeIds: [
      "sys-7am-gym",
      "sys-westpacific",
      "tech-nextjs-ts",
      "tech-gemini",
    ],
  },
];

export const brainEdges: readonly BrainEdge[] = [
  {
    id: "e-core-wcag",
    source: "core-economic-access",
    target: "std-wcag",
    relationship: "Mandates statutory accessibility baseline",
  },
  {
    id: "e-core-cog",
    source: "core-economic-access",
    target: "std-cognitive-load",
    relationship: "Engineers cognitive load out of forms",
  },
  {
    id: "e-core-multi",
    source: "core-economic-access",
    target: "std-multilingual-privacy",
    relationship: "Protects EN/FR access and Canadian privacy",
  },
  {
    id: "e-core-lmh",
    source: "core-economic-access",
    target: "sys-local-market-hub",
    relationship: "Opens municipal and vendor markets",
  },
  {
    id: "e-core-gym",
    source: "core-economic-access",
    target: "sys-7am-gym",
    relationship: "Opens W3C COGA physical training",
  },
  {
    id: "e-core-wp",
    source: "core-economic-access",
    target: "sys-westpacific",
    relationship: "Opens non-profit cultural participation",
  },
  {
    id: "e-core-fw",
    source: "core-economic-access",
    target: "sys-framework",
    relationship: "Codifies shared neuro-inclusive architecture",
  },
  {
    id: "e-core-gemini",
    source: "core-economic-access",
    target: "tech-gemini",
    relationship: "Grounds citation-locked SVO Q&A",
  },
  {
    id: "e-wcag-lmh",
    source: "std-wcag",
    target: "sys-local-market-hub",
    relationship: "Enforces WCAG 2.2 AA, AODA, and ABCA",
  },
  {
    id: "e-wcag-gym",
    source: "std-wcag",
    target: "sys-7am-gym",
    relationship: "Enforces >= 48px motor targets and AA contrast",
  },
  {
    id: "e-wcag-wp",
    source: "std-wcag",
    target: "sys-westpacific",
    relationship: "Powers first-party CSS contrast and motion drawer",
  },
  {
    id: "e-cog-gym",
    source: "std-cognitive-load",
    target: "sys-7am-gym",
    relationship: "Drives steppers, slow-mo guides, and zero streak resets",
  },
  {
    id: "e-cog-fw",
    source: "std-cognitive-load",
    target: "sys-framework",
    relationship: "Standardizes W3C COGA and CAN-ASC-3.1 SVO copy",
  },
  {
    id: "e-multi-lmh",
    source: "std-multilingual-privacy",
    target: "sys-local-market-hub",
    relationship: "Delivers EN/FR workflows and zero-PII residency",
  },
  {
    id: "e-multi-wp",
    source: "std-multilingual-privacy",
    target: "sys-westpacific",
    relationship: "Delivers English, Français, 中文, and ਪੰਜਾਬੀ summaries",
  },
  {
    id: "e-fw-next",
    source: "sys-framework",
    target: "tech-nextjs-ts",
    relationship: "Implements semantic static-shell components",
  },
  {
    id: "e-lmh-supa",
    source: "sys-local-market-hub",
    target: "tech-supabase-rls",
    relationship: "Isolates municipal and vendor compliance records",
  },
  {
    id: "e-gym-supa",
    source: "sys-7am-gym",
    target: "tech-supabase-rls",
    relationship: "Syncs non-destructive workout backups",
  },
  {
    id: "e-wp-vercel",
    source: "sys-westpacific",
    target: "tech-vercel",
    relationship: "Serves live Greater Vancouver directory",
  },
  {
    id: "e-next-vercel",
    source: "tech-nextjs-ts",
    target: "tech-vercel",
    relationship: "Builds and deploys edge static shells",
  },
];

export const brainPassages: readonly StaticBrainPassage[] = [
  {
    id: "ARCH-01",
    title: "Principal Archetype & Dyslexia Systems Advantage",
    sectionHref: "/#mission",
    sectionLabel: "01 / Unified Mission",
    keywords: [
      "who",
      "francois",
      "françois",
      "architect",
      "operator",
      "dyslexia",
      "dyslexic",
      "mission",
      "location",
      "vancouver",
    ],
    content:
      "François Forestier is a Principal Accessibility Systems Architect & Commercial Operator based in Vancouver, BC (bilingual EN/FR). Dyslexia forced him to treat dense forms as systems defects; he engineers cognitive load out of municipal, commercial, and consumer software using WCAG 2.2 Level AA, W3C COGA, and zero-PII AI.",
  },
  {
    id: "LMH-01",
    title: "Local Market Hub — Sovereign B2B/B2G GovTech",
    sectionHref: "/#systems",
    sectionLabel: "03 / Systems — Local Market Hub",
    keywords: [
      "local market hub",
      "permit",
      "municipal",
      "vendor",
      "govtech",
      "b2b",
      "b2g",
      "aoda",
      "abca",
      "pii",
      "canadian",
    ],
    content:
      "Local Market Hub (https://www.localmarkethub.ca/) is a sovereign Canadian B2B/B2G permitting, safety compliance, and vendor operations platform on Next.js, TypeScript, and Supabase RLS. The V1 platform converted its Alpha 3 pilot pipeline and is engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), Ontario AODA, Accessible BC Act, bilingual EN/FR workflows, and zero-PII Canadian data privacy.",
  },
  {
    id: "GYM-01",
    title: "7am-gym-app — Open-Source W3C COGA Reference",
    sectionHref: "/#systems",
    sectionLabel: "03 / Systems — 7am-gym-app",
    keywords: [
      "7am",
      "gym",
      "fitness",
      "hypertrophy",
      "adhd",
      "autism",
      "dyspraxia",
      "dyscalculia",
      "stepper",
      "nasa-tlx",
      "playwright",
      "axe",
    ],
    content:
      "7am-gym-app (https://7am-gym-app.vercel.app/ and GitHub) is an open-source WCAG 2.2 Level AA and W3C COGA 8-Objectives reference application targeting dyslexia, ADHD, autism, dyspraxia, and dyscalculia. It uses explicit plus-minus steppers, >= 48x48px motor targets, rolling 30-day zero-streak-reset tracking, captioned slow-motion form guides, and indexes CI/CD axe/Playwright and NASA-TLX documentation.",
  },
  {
    id: "WLA-01",
    title: "WestPacific LOCAL ART — Independent BC Non-Profit Firewall",
    sectionHref: "/#systems",
    sectionLabel: "03 / Systems — WestPacific LOCAL ART",
    keywords: [
      "westpacific",
      "west pacific",
      "local art",
      "non-profit",
      "nonprofit",
      "bc-s0085233",
      "society",
      "artist",
      "commission",
      "multilingual",
    ],
    content:
      "WestPacific LOCAL ART Society (https://westpacific-website.vercel.app/) is an independent British Columbia non-profit society (BC-S0085233) governed separately from commercial SaaS operations. It operates a free Greater Vancouver artist directory and upcoming zero-commission, free-entry public art markets funded by commercial sponsorships, shipping a first-party CSS Accessibility & Languages drawer (English, Français, 中文, ਪੰਜਾਬੀ, High Contrast, Stop Motion, 100%/115%/130% scaling).",
  },
  {
    id: "COGA-02",
    title: "Neuro-Inclusive Framework & First-Party CSS Tokens",
    sectionHref: "/#system-map",
    sectionLabel: "02 / Spatial System Map",
    keywords: [
      "framework",
      "coga",
      "overlay",
      "overlays",
      "css",
      "token",
      "tokens",
      "spatial",
      "svo",
      "plain language",
      "can-asc",
      "301 549",
      "contrast",
      "font",
    ],
    content:
      "The Neuro-Inclusive Systems Framework unites W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, CAN-ASC-6.2:2025 Equitable AI, spatial UI mapping, and first-party native CSS design-token preferences honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7), explicitly rejecting fragile third-party JavaScript accessibility overlays.",
  },
  {
    id: "REG-03",
    title: "2026–2027 Statutory Accessibility & Economic Catalysts",
    sectionHref: "/press#commentary-beats",
    sectionLabel: "Press Kit / Statutory Catalysts",
    keywords: [
      "economic",
      "strategy",
      "compliance",
      "law",
      "deadline",
      "2026",
      "2027",
      "webaim",
      "carrefour",
      "title ii",
      "ada",
      "aca",
      "sor/2025-255",
      "eaa",
      "quebec",
    ],
    content:
      "WebAIM's Feb 2026 report shows 95.9% of homepages fail WCAG baselines right as statutory deadlines converge: EU EN 301 549 v4.1.1, France's Dec 4, 2026 Carrefour milestone, Ontario's Dec 31, 2026 AODA filing deadline, U.S. DOJ ADA Title II on Apr 26, 2027, and Canada's federal ACA SOR/2025-255 milestone on Dec 5, 2027. Engineering to WCAG 2.2 Level AA opens municipal and commercial markets while reducing compliance friction.",
  },
  {
    id: "PRS-01",
    title: "Press Kit, Investor Gate & Liability Firewall",
    sectionHref: "/press",
    sectionLabel: "Press Kit (EN / FR)",
    keywords: [
      "press",
      "media",
      "journalist",
      "interview",
      "investor",
      "data room",
      "sla",
      "french",
      "presse",
      "contact",
    ],
    content:
      "Unauthenticated bilingual press kits at /press (EN) and /fr/presse (FR) publish a zero-adjective fact sheet, five commentary beats, copy-paste bios, audit proof links, and a 4-business-hour media response SLA via francois@localmarkethub.ca. Commercial venture inquiries route separately through /press#investor-brief.",
  },
];

export const promptChips: readonly PromptChip[] = [
  {
    id: "shared-mission",
    question:
      "How do Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART share one architecture while keeping governance separate?",
    passageIds: ["LMH-01", "GYM-01", "WLA-01", "COGA-02"],
    localAnswer:
      "All three deployments share the Neuro-Inclusive Systems Framework to remove cognitive and perceptual barriers [ID: COGA-02]. Local Market Hub operates as commercial sovereign Canadian B2B/B2G GovTech SaaS engineered to WCAG 2.2 Level AA and zero-PII privacy [ID: LMH-01]. 7am-gym-app serves as an open-source W3C COGA 8-Objectives reference app for neurodivergent training [ID: GYM-01], while WestPacific LOCAL ART operates under separate BC non-profit governance (BC-S0085233) with zero artist commission [ID: WLA-01].",
  },
  {
    id: "economic-strategy",
    question:
      "Why is WCAG 2.2 Level AA an economic access strategy ahead of the 2026–2027 statutory deadlines?",
    passageIds: ["REG-03", "LMH-01", "COGA-02"],
    localAnswer:
      "WebAIM's February 2026 study recorded a 95.9% homepage WCAG failure rate just as Ontario AODA (Dec 31, 2026), U.S. ADA Title II (Apr 26, 2027), and federal ACA SOR/2025-255 (Dec 5, 2027) enforce strict procurement rules [ID: REG-03]. Systems engineered to WCAG 2.2 Level AA and first-party CSS tokens (EN 301 549 v4.1.1 Clause 9.7) let disabled vendors and residents transact without overlay failures [ID: COGA-02, ID: LMH-01].",
  },
  {
    id: "dyslexic-architecture",
    question:
      "How does treating dense forms as systems defects shape your W3C COGA and zero-PII AI design?",
    passageIds: ["ARCH-01", "COGA-02", "GYM-01"],
    localAnswer:
      "Dyslexia forced François Forestier to treat dense prose and multi-page forms as structural systems defects rather than user shortcomings [ID: ARCH-01]. Every deployment applies CAN-ASC-3.1:2025 Subject-Verb-Object copy, spatial node mapping, explicit stepper controls, and OS-honoring CSS preference tokens [ID: COGA-02, ID: GYM-01].",
  },
];

const HARD_BLOCK_PATTERNS: readonly RegExp[] = [
  /\b(quote|pricing|price|cost|rate card|fee schedule|discount|how much does|subscription cost|invoice quote)\b/i,
  /\b(guarantee|warranty|warranties|legally compliant|legal advice|indemnif|binding offer|contract term|sign an? sla|uptime guarantee)\b/i,
  /\b(wcag|vpat|ada|aoda|aca|eaa|rgaa)\s+(certif\w*|warrant\w*|guarant\w*)\b/i,
  /\b(certif\w*|guarant\w*|warrant\w*)\s+(wcag|vpat|ada|aoda|aca|compliance)\b/i,
  /\b(book a call|schedule a meeting|calendar availability|available tomorrow|confirm availability|hire you for)\b/i,
];

const UNRECORDED_TOPIC_PATTERNS: readonly RegExp[] = [
  /\b(resume|cv|employment|job history|work history|career timeline|retail|salary|compensation|degree|university|college|school|diploma|education|phone|telephone|cell|age|birthday|married|cofounder|co-founder|marche|marché)\b/i,
];

export function isHardBlockedQuery(rawQuestion: string): boolean {
  const normalized = rawQuestion.trim();
  if (!normalized) return false;
  return HARD_BLOCK_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function isUnrecordedTopicQuery(rawQuestion: string): boolean {
  const normalized = rawQuestion.trim();
  if (!normalized) return false;
  return UNRECORDED_TOPIC_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function getCitationsByIds(
  ids: readonly string[]
): readonly CitedSource[] {
  const seen = new Set<string>();
  const results: CitedSource[] = [];
  for (const rawId of ids) {
    const cleanId = rawId.trim().toUpperCase();
    if (seen.has(cleanId)) continue;
    const match = brainPassages.find((p) => p.id === cleanId);
    if (match) {
      seen.add(cleanId);
      results.push({
        id: match.id,
        title: match.title,
        sectionHref: match.sectionHref,
        sectionLabel: match.sectionLabel,
      });
    }
  }
  return results;
}

export function extractCitedIdsFromText(
  text: string,
  fallbackIds: readonly string[]
): readonly string[] {
  const matches = Array.from(
    text.matchAll(/\[?ID:\s*([A-Z]+-\d+)\]?/gi),
    (m) => m[1].toUpperCase()
  );
  const valid = matches.filter((id) => brainPassages.some((p) => p.id === id));
  if (valid.length > 0) {
    return Array.from(new Set(valid));
  }
  return Array.from(new Set(fallbackIds));
}

export function retrieveRelevantPassages(
  rawQuestion: string,
  limit = 4
): readonly StaticBrainPassage[] {
  const normalized = rawQuestion.trim().toLowerCase();
  if (!normalized) {
    return brainPassages.slice(0, 3);
  }

  for (const chip of promptChips) {
    if (chip.question.toLowerCase() === normalized) {
      return brainPassages.filter((p) => chip.passageIds.includes(p.id));
    }
  }

  const scored = brainPassages.map((passage) => {
    let score = 0;
    for (const kw of passage.keywords) {
      if (normalized.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    const words = normalized.split(/[^a-z0-9-]+/).filter((w) => w.length >= 4);
    const hay = `${passage.title} ${passage.content}`.toLowerCase();
    for (const w of words) {
      if (hay.includes(w)) {
        score += 1;
      }
    }
    return { passage, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const positive = scored.filter((item) => item.score > 0).slice(0, limit);
  if (positive.length > 0) {
    return positive.map((item) => item.passage);
  }

  return [];
}

export interface LocalBrainSynthesis {
  answer: string;
  citedIds: readonly string[];
  citations: readonly CitedSource[];
  blocked: boolean;
}

export function answerFromLocalBrain(rawQuestion: string): LocalBrainSynthesis {
  const normalized = rawQuestion.trim();
  if (!normalized) {
    return {
      answer: REFUSAL_MESSAGE,
      citedIds: [],
      citations: [],
      blocked: false,
    };
  }

  if (isHardBlockedQuery(normalized)) {
    return {
      answer: HARD_BLOCK_MESSAGE,
      citedIds: [],
      citations: [],
      blocked: true,
    };
  }

  if (isUnrecordedTopicQuery(normalized)) {
    return {
      answer: REFUSAL_MESSAGE,
      citedIds: [],
      citations: [],
      blocked: false,
    };
  }

  for (const chip of promptChips) {
    if (chip.question.toLowerCase() === normalized.toLowerCase()) {
      return {
        answer: chip.localAnswer,
        citedIds: chip.passageIds,
        citations: getCitationsByIds(chip.passageIds),
        blocked: false,
      };
    }
  }

  const matchedPassages = retrieveRelevantPassages(normalized, 2);
  if (matchedPassages.length === 0) {
    return {
      answer: REFUSAL_MESSAGE,
      citedIds: [],
      citations: [],
      blocked: false,
    };
  }

  const citedIds = matchedPassages.map((p) => p.id);
  const summaryParts = matchedPassages.map(
    (p) => `${p.content} [ID: ${p.id}]`
  );

  return {
    answer: summaryParts.join(" "),
    citedIds,
    citations: getCitationsByIds(citedIds),
    blocked: false,
  };
}
