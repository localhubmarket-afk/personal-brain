export interface PublicLinks {
  email: string;
  mailto: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  mapPath: string;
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
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroLead: string;
  wcagShortLabel: string;
  accessibilityReportHref: string;
  firstPartyPreferenceNote: string;
  links: PublicLinks;
  complianceStatement: string;
}

export interface VerifiableProofItem {
  id: string;
  metric: string;
  detail: string;
}

export interface WhyIBuildContent {
  eyebrow: string;
  heading: string;
  paragraphs: readonly [string, string, string];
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
  isNonProfit?: boolean;
  bentoSpan: "wide" | "compact";
  diagramId: SystemDiagramId;
  plainOutcome: string;
  plainHighlights: readonly string[];
  wcagShortLabel: string;
  accessibilityReportHref: string;
  architecture: readonly string[];
  statutorySpecs: readonly string[];
  verificationSlot?: string;
  statusLabel: string;
  proofLinks: readonly ProofLink[];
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
  "That detail is not recorded in this portfolio. Contact François directly at francois@localmarkethub.ca or connect via LinkedIn.";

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
    "Inaccessible software excludes people with disabilities from economic participation. After ten years in commercial and field operations, I engineer civic, commercial, and consumer systems that remove cognitive friction and fragile overlays.",
  dyslexiaAdvantageStatement:
    "Dyslexia forced me to treat dense forms as systems defects; I engineer cognitive load out of municipal and consumer software.",
  heroEyebrow:
    "Principal Accessibility Systems Architect & Commercial Operator • Vancouver, BC (EN / FR)",
  heroHeadline:
    "Simple civic and business software that does not lock people out.",
  heroSubheadline:
    "After ten years in commercial and field operations, I turn Canadian and European accessibility rules into fast tools anyone can finish on a phone.",
  heroLead:
    "Dense forms, manual math, and fragile third-party overlays shut capable vendors, workers, and residents out of daily participation. Every system below replaces paperwork friction with clear steps, generous spacing, and verifiable data boundaries.",
  wcagShortLabel: "WCAG 2.2 AA — Self-Assessed (Nov 2026)",
  accessibilityReportHref: "/press#audit-datasets",
  firstPartyPreferenceNote:
    "Source Serif 4 + permanent Lexend typography + first-party native CSS design-token preferences (WCAG 1.4.12 Expanded Spacing & High Contrast) honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7 & W3C COGA Objective 8) — zero third-party JS overlays.",
  links: {
    email: "francois@localmarkethub.ca",
    mailto: "mailto:francois@localmarkethub.ca",
    linkedinUrl: "https://www.linkedin.com/in/francois-f",
    linkedinLabel: "LinkedIn",
    githubUrl: "https://github.com/localhubmarket-afk",
    githubLabel: "GitHub",
    mapPath: "/map",
    pressEnPath: "/press",
    pressFrPath: "/fr/presse",
  },
  complianceStatement:
    "Engineered to WCAG 2.2 Level AA baselines (self-assessed VPAT 2.5Rev INT methodology): Source Serif 4 display headings, permanent Lexend body typography at 1.125rem (18px), 3px #145199 focus rings, >= 44x44px interactive targets, WCAG 1.4.12 Expanded Spacing toggle, and first-party native CSS preferences honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7).",
};

export const verifiableProofItems: readonly VerifiableProofItem[] = [
  {
    id: "proof-operations",
    metric: "10+ years in commercial and field operations",
    detail:
      "Operational P&L, vendor coordination, and field workflow execution before building civic and consumer software.",
  },
  {
    id: "proof-deployments",
    metric: "3 live accessible deployments",
    detail:
      "Production systems across municipal market permitting, open-source cognitive fitness, and community arts.",
  },
  {
    id: "proof-lmh-pipeline",
    metric: "Local Market Hub V1 deployed — Alpha 3 pilot pipeline converted",
    detail:
      "Sovereign Canadian permitting and vendor compliance platform calibrated for municipal direct-award procurement.",
  },
];

export const whyIBuildData: WhyIBuildContent = {
  eyebrow: "Operational Origin & Usability Diagnostic",
  heading: "Why I Build This",
  paragraphs: [
    "My grandfather farmed with dyslexia, and I am dyslexic too. For more than ten years, I led commercial and field operations where capable tradespeople, vendors, and staff lost hours to dense paperwork and confusing software.",
    "Dyslexia forced me to treat dense forms as systems defects rather than user errors. When a capable operator gets stuck on a municipal permit or daily tool, the interface is broken. Clear steps, plain words, and generous spacing fix the workflow for everyone.",
    "Today I engineer cognitive load out of municipal, commercial, and consumer software from Vancouver, BC. Each system uses native CSS preferences, verifiable data boundaries, and human sign-off so more people can work, trade, and participate online.",
  ],
};

export const signalFirewallCards: readonly SignalFirewallCard[] = [
  {
    id: "firewall-investors",
    code: "For Investors",
    audience: "For Investors",
    boundaryNote: "Commercial SaaS & GovTech Only",
    summary:
      "Inspect sovereign Canadian municipal and market permitting workflows on Local Market Hub or request the Commercial Traction Teaser and Data Room.",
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
    code: "For Press & Media",
    audience: "For Press & Media",
    boundaryNote: "Unauthenticated EN / FR Press Kits",
    summary:
      "Access the dated zero-adjective fact sheet, five regulatory commentary beats, copy-paste EN/FR bios, audit proof links, and 4-hour interview response commitment.",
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
    id: "firewall-community",
    code: "Open Source & Community",
    audience: "Open Source & Community",
    boundaryNote: "Public R&D & Independent BC Non-Profit",
    summary:
      "Explore the open-source cognitive fitness reference codebase on GitHub and the independent WestPacific LOCAL ART Society (BC-S0085233) directory.",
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
    code: "Flagship Commercial Platform",
    name: "Local Market Hub",
    category: "Sovereign Canadian Municipal & Market Operations SaaS",
    governanceBadge: "Commercial Venture — 100% Canadian Data Residency",
    bentoSpan: "wide",
    diagramId: "municipal-workflow",
    plainOutcome:
      "Replaces multi-page paper permits and scattered spreadsheets with a guided three-minute mobile vendor application, one-click clerk verification, and full English and French parity.",
    plainHighlights: [
      "Vendors submit insurance and booth applications from a phone without creating complex accounts or uploading unnecessary personal IDs.",
      "Municipal clerks and market managers approve permits with human sign-off and Canadian-hosted data residency.",
      "Priced within municipal direct-award limits and equipped with built-in contrast themes, text spacing, a reading ruler, and Read Aloud audio.",
    ],
    wcagShortLabel: "WCAG 2.2 AA — Self-Assessed (Nov 2026)",
    accessibilityReportHref: "/press#audit-datasets",
    architecture: [
      "Next.js",
      "TypeScript",
      "Supabase (PostgreSQL + RLS)",
      "Zero-PII Minimization",
      "Stripe",
      "Google Cloud APIs",
    ],
    statutorySpecs: [
      "Engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), Ontario AODA, and Accessible BC Act.",
      "Canadian privacy & residency architecture aligned with FOIPPA, MFIPPA, POPA, and PIPEDA zero-PII minimization.",
      "Supports CRA RC4049 market vendor record exports and NFPA 96 commercial fire-safety verification workflows.",
      "Enforces CAN-ASC-3.1:2025 plain-language prompts and CAN-ASC-6.2:2025 human-in-the-loop clerk sign-off.",
    ],
    statusLabel: "V1 Deployed • Alpha 3 Pilot Pipeline Converted",
    proofLinks: [
      {
        label: "localmarkethub.ca",
        url: "https://www.localmarkethub.ca/",
      },
    ],
  },
  {
    id: "7am-gym-app",
    code: "Open-Source R&D",
    name: "7am-gym-app",
    category: "Cognitive-Accessible Strength Training App",
    governanceBadge: "Open-Source Public Reference",
    bentoSpan: "compact",
    diagramId: "cognitive-training",
    plainOutcome:
      "Removes gym plate math, visual clutter, and streak-reset penalties so neurodivergent lifters and people with disabilities can track training without working-memory overload.",
    plainHighlights: [
      "Replaces manual plate and timer arithmetic with clear plus-minus steppers and generous 48x48px tap targets.",
      "Tracks rolling 30-day consistency with zero punitive streak resets and one-tap low-energy workout swaps.",
      "Delivers Grade 6–8 captioned slow-motion form guides and calm low-saturation visual modes.",
    ],
    wcagShortLabel: "WCAG 2.2 AA — Self-Assessed (Nov 2026)",
    accessibilityReportHref: "/press#audit-datasets",
    architecture: [
      "Web App / TypeScript",
      "W3C COGA 8 Objectives",
      "Supabase Cloud Sync",
      "First-Party Sensory Tokens",
    ],
    statutorySpecs: [
      "Engineered to WCAG 2.2 Level AA and W3C COGA 8 Objectives targeting dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
      "Honors OS prefers-reduced-motion and prefers-contrast via native CSS tokens (EN 301 549 v4.1.1 Clause 9.7).",
    ],
    verificationSlot:
      "CI/CD axe-core + Playwright accessibility pipeline and NASA-TLX cognitive load documentation indexed in GitHub repository.",
    statusLabel: "Live Deployment • Open-Source Reference",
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
  },
  {
    id: "westpacific-local-art",
    code: "Community Arts Commons",
    name: "WestPacific LOCAL ART",
    category: "Zero-Commission Greater Vancouver Artist Directory",
    governanceBadge:
      "Independent BC Non-Profit (BC-S0085233) — Separate Governance from Commercial SaaS",
    isNonProfit: true,
    bentoSpan: "compact",
    diagramId: "cultural-commons",
    plainOutcome:
      "Removes booth fees, sales commissions, and single-language barriers between Greater Vancouver artists and residents through an independently governed non-profit directory.",
    plainHighlights: [
      "Operates under independent British Columbia society governance (BC-S0085233), strictly separated from commercial software operations.",
      "Artists keep 100% of their sales while commercial sponsorships fund free public entry, exhibitions, and workshops.",
      "Includes a built-in accessibility and languages drawer with English, Français, 中文, and ਪੰਜਾਬੀ plain-language summaries.",
    ],
    wcagShortLabel: "WCAG 2.2 AA — Self-Assessed (Nov 2026)",
    accessibilityReportHref: "/press#audit-datasets",
    architecture: [
      "Vercel Production Web",
      "First-Party CSS Drawer",
      "4-Language Plain Summaries",
      "BC-S0085233 Non-Profit Governance",
    ],
    statutorySpecs: [
      "Incorporated British Columbia non-profit society: WESTPACIFIC LOCAL ART SOCIETY (BC-S0085233).",
      "Engineered to WCAG 2.2 Level AA with keyboard-closable (Esc) native CSS High Contrast, Stop Motion, and 100% / 115% / 130% text scaling.",
      "Multilingual WCAG 3.1.1 / 3.1.2 plain summaries across English, Français, 中文, and ਪੰਜਾਬੀ.",
    ],
    statusLabel: "BC Non-Profit (BC-S0085233) • Artist Directory Open",
    proofLinks: [
      {
        label: "westpacific-website.vercel.app",
        url: "https://westpacific-website.vercel.app/",
      },
    ],
  },
  {
    id: "neuro-inclusive-framework",
    code: "Shared Engineering Standard",
    name: "Neuro-Inclusive Systems Framework",
    category: "Cross-System Accessibility & Plain-Language Architecture",
    governanceBadge: "Applied Across All 3 Live Deployments",
    bentoSpan: "wide",
    diagramId: "shared-blueprint",
    plainOutcome:
      "The shared engineering foundation behind Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART, replacing fragile accessibility overlays with native CSS preferences and plain-language steps.",
    plainHighlights: [
      "Pairs interactive visual maps on /map with structured list views so spatial thinkers and screen-reader users inspect identical state.",
      "Enforces short, active-voice sentences and mandatory human review on every automated workflow.",
      "Respects operating-system motion, contrast, and expanded text-spacing settings natively without third-party scripts.",
    ],
    wcagShortLabel: "WCAG 2.2 AA — Self-Assessed (Nov 2026)",
    accessibilityReportHref: "/press#audit-datasets",
    architecture: [
      "WCAG 2.2 Level AA",
      "W3C COGA 8 Objectives",
      "CAN-ASC-3.1:2025",
      "CAN-ASC-6.2:2025",
      "EN 301 549 v4.1.1 Clause 9.7",
    ],
    statutorySpecs: [
      "Engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), Ontario AODA, and Accessible BC Act.",
      "Implements W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, and CAN-ASC-6.2:2025 Equitable AI.",
      "Preserves OS prefers-reduced-motion and prefers-contrast via native CSS design tokens under EN 301 549 v4.1.1 Clause 9.7.",
    ],
    statusLabel: "Active Standard Across All 3 Live Deployments",
    proofLinks: [],
  },
];

export const regulatoryCatalysts: readonly RegulatoryCatalyst[] = [
  {
    id: "procurement-gate-2026",
    effectiveDate: "2026 Active",
    jurisdiction: "Commercial & Public Procurement",
    instrument: "Enterprise & Municipal Software Procurement Gate",
    operationalImpact:
      "83% of digital buyers require accessibility proof during software procurement; non-compliant vendors lose bids directly.",
  },
  {
    id: "france-eu-eaa-2026",
    effectiveDate: "2026 Active",
    jurisdiction: "France & European Union (EAA)",
    instrument: "Caen Court Carrefour Ruling & EN 301 549 v4.1.1",
    operationalImpact:
      "Caen court rejected Carrefour's 71% partial score as an obligation of result (€500/day delay penalties); EU member-state fines reach €100K (Germany) to €900K or 1% of turnover (Netherlands), with EN 301 549 v4.1.1 adopting WCAG 2.2.",
  },
  {
    id: "us-ada-title-ii-2027",
    effectiveDate: "Active + Apr 26, 2027",
    jurisdiction: "United States",
    instrument: "Federal ADA Website Litigation & DOJ Title II Rule",
    operationalImpact:
      "3,117 federal website lawsuits filed in 2025; ADA Title II mandates WCAG 2.1 Level AA for large public entities and their third-party contracted SaaS by April 26, 2027.",
  },
  {
    id: "quebec-bill96-sgqri-2027",
    effectiveDate: "Active + Jun 1, 2027",
    jurisdiction: "Quebec, Canada",
    instrument: "Bill 96 (OQLF) & SGQRI 008 3.0",
    operationalImpact:
      "OQLF fines ($3K–$30K/day repeat exposure) plus customer right to annul non-compliant SaaS contracts operate alongside WCAG 2.2 public procurement rules.",
  },
  {
    id: "canada-aca-sor-2025-255",
    effectiveDate: "Dec 5, 2027 & Dec 5, 2028",
    jurisdiction: "Canada (Federal)",
    instrument: "Accessible Canada Act Digital Regulations (SOR/2025-255)",
    operationalImpact:
      "Administrative Monetary Penalties reach up to $250,000 per violation; federal public web and training rules start December 5, 2027, expanding to private-sector (100+ staff) web, mobile, and procurement checks on December 5, 2028.",
  },
  {
    id: "ontario-aoda-2026-2027",
    effectiveDate: "Dec 31, 2026 & Dec 31, 2027",
    jurisdiction: "Ontario, Canada",
    instrument: "Ontario AODA Compliance Filings (Private 20+ & Public Sector)",
    operationalImpact:
      "Covers private-sector organizations (20+ staff) on December 31, 2026 and public-sector bodies on December 31, 2027; provincial penalty orders have been rare, so the real friction is mandatory senior-officer legal sign-off and attestation rather than automatic fines.",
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
    shortTag: "Commercial & Field Operations + Systems",
    xPercent: 50,
    yPercent: 48,
    purpose:
      "Turns ten years of commercial and field operations into low-cognitive-load municipal, commercial, and consumer software.",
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
    shortTag: "EN / FR • Zero-PII • FOIPPA/PIPEDA",
    xPercent: 80,
    yPercent: 14,
    purpose:
      "Combines bilingual EN/FR and community-language plain summaries with Canadian data residency and zero-PII minimization.",
    barrierRemoved:
      "Single-language legal forms and cross-border PII exposure deter Francophone, immigrant, and municipal operators.",
    wcagStandard:
      "WCAG 2.2 3.1.1/3.1.2 Language Identification, CAN-ASC-6.2:2025 Equitable AI, and FOIPPA/MFIPPA/PIPEDA privacy baselines.",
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
      "Digitizes municipal permitting, CRA RC4049 / NFPA 96 compliance checks, booth mapping, and vendor operations with zero-PII minimization.",
    barrierRemoved:
      "Manual paper compliance and spreadsheet administration exclude small and neurodivergent vendors from local markets.",
    wcagStandard:
      "Engineered to WCAG 2.2 Level AA, Ontario AODA, Accessible BC Act, bilingual EN/FR, and Canadian data residency.",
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
      "Semantic landmarks (<header>, <nav>, <main>, <details>), zero hydration flash, and strict TypeScript safety.",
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
    liveProofLabel: "Open Ask the Brain on Hub",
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
    title: "Principal Archetype, Field Operations & Dyslexia Diagnostic",
    sectionHref: "/#why-i-build",
    sectionLabel: "Why I Build This",
    keywords: [
      "who",
      "francois",
      "françois",
      "architect",
      "operator",
      "dyslexia",
      "dyslexic",
      "grandfather",
      "mission",
      "location",
      "vancouver",
      "field",
    ],
    content:
      "François Forestier is a Principal Accessibility Systems Architect & Commercial Operator in Vancouver, BC (bilingual EN/FR) with more than ten years in commercial and field operations. His grandfather farmed with dyslexia, and he is dyslexic too; dyslexia forced him to treat dense forms as systems defects and engineer cognitive load out of municipal, commercial, and consumer software.",
  },
  {
    id: "LMH-01",
    title: "Local Market Hub — Sovereign B2B/B2G GovTech",
    sectionHref: "/#systems",
    sectionLabel: "Shipped Systems — Local Market Hub",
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
      "rc4049",
      "nfpa",
    ],
    content:
      "Local Market Hub (https://www.localmarkethub.ca/) is a sovereign Canadian B2B/B2G permitting, safety compliance, and vendor operations platform on Next.js, TypeScript, and Supabase RLS. Local Market Hub V1 is deployed with its Alpha 3 pilot pipeline converted, engineered to WCAG 2.2 Level AA (self-assessed VPAT 2.5Rev INT methodology), bilingual EN/FR parity, CRA RC4049 / NFPA 96 workflows, and FOIPPA/MFIPPA/PIPEDA zero-PII Canadian data residency.",
  },
  {
    id: "GYM-01",
    title: "7am-gym-app — Open-Source W3C COGA Reference",
    sectionHref: "/#systems",
    sectionLabel: "Shipped Systems — 7am-gym-app",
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
    sectionLabel: "Shipped Systems — WestPacific LOCAL ART",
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
    title: "Neuro-Inclusive Framework, /map & First-Party CSS Tokens",
    sectionHref: "/map",
    sectionLabel: "Interactive System Map (/map)",
    keywords: [
      "framework",
      "coga",
      "overlay",
      "overlays",
      "css",
      "token",
      "tokens",
      "spatial",
      "map",
      "svo",
      "plain language",
      "can-asc",
      "301 549",
      "contrast",
      "spacing",
    ],
    content:
      "The Neuro-Inclusive Systems Framework unites W3C COGA 8 Objectives, CAN-ASC-3.1:2025 Plain Language, CAN-ASC-6.2:2025 Equitable AI, the interactive 12-node Spatial System Map (/map), and first-party native CSS design-token preferences honoring OS prefers-reduced-motion and prefers-contrast (EN 301 549 v4.1.1 Clause 9.7), explicitly rejecting fragile third-party JavaScript accessibility overlays.",
  },
  {
    id: "REG-03",
    title: "2026–2028 Commercial Procurement & Enforcement Catalysts",
    sectionHref: "/press#commentary-beats",
    sectionLabel: "Press Kit / Economic Catalysts",
    keywords: [
      "economic",
      "strategy",
      "procurement",
      "83%",
      "compliance",
      "law",
      "deadline",
      "2026",
      "2027",
      "2028",
      "caen",
      "carrefour",
      "title ii",
      "ada",
      "aca",
      "sor/2025-255",
      "eaa",
      "quebec",
      "bill 96",
      "oqlf",
      "sgqri",
      "aoda",
    ],
    content:
      "83% of digital buyers require accessibility proof during software procurement, cutting non-compliant vendors out of bids. Enforcement now carries commercial teeth: France's Caen court rejected Carrefour's 71% partial score (€500/day penalties) alongside €100K–€900K EU EAA fines and EN 301 549 v4.1.1 (WCAG 2.2); U.S. courts saw 3,117 federal ADA website lawsuits in 2025 ahead of the April 26, 2027 Title II SaaS deadline; Quebec Bill 96 ($3K–$30K/day repeat OQLF exposure plus contract annulment rights) pairs with June 1, 2027 SGQRI 008 3.0 WCAG 2.2 rules; Canada's federal ACA SOR/2025-255 introduces up to $250,000 AMPs across Dec 5, 2027 (public) and Dec 5, 2028 (private 100+ staff); and Ontario AODA filings (Dec 31, 2026 private 20+; Dec 31, 2027 public) require mandatory senior-officer legal sign-off.",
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
      "Why is WCAG 2.2 Level AA an economic access strategy ahead of the 2026–2028 procurement and enforcement rules?",
    passageIds: ["REG-03", "LMH-01", "COGA-02"],
    localAnswer:
      "83% of digital buyers already gate software procurement on accessibility proof, while active enforcement spans France's Caen court Carrefour ruling (€500/day penalties) and €100K–€900K EU EAA fines, 3,117 U.S. ADA website lawsuits plus the April 26, 2027 Title II contracted-SaaS mandate, Quebec Bill 96 contract annulment rights and SGQRI 008 3.0 (June 1, 2027), and federal ACA SOR/2025-255 penalties up to $250,000 (Dec 5, 2027 & Dec 5, 2028) [ID: REG-03]. Systems engineered to WCAG 2.2 Level AA and first-party CSS tokens (EN 301 549 v4.1.1 Clause 9.7) pass procurement gates and let disabled operators transact without overlay failures [ID: COGA-02, ID: LMH-01].",
  },
  {
    id: "dyslexic-architecture",
    question:
      "How do commercial and field operations and dyslexia shape your software design?",
    passageIds: ["ARCH-01", "COGA-02", "GYM-01"],
    localAnswer:
      "After more than ten years in commercial and field operations, dyslexia forced François Forestier to treat dense multi-page forms as structural systems defects rather than user errors [ID: ARCH-01]. Every deployment applies CAN-ASC-3.1:2025 plain-language sentences, spatial mapping on /map, explicit stepper controls, and OS-honoring CSS preference tokens [ID: COGA-02, ID: GYM-01].",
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
