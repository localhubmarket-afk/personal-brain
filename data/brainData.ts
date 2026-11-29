export interface PublicLinks {
  email: string;
  mailto: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
}

export interface IdentityProfile {
  displayName: string;
  primaryTitle: string;
  subtitleShort: string;
  location: string;
  languages: readonly [string, string];
  missionStatement: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroThesisSentences: readonly [string, string, string];
  heroChips: readonly [string, string, string, string];
  links: PublicLinks;
  complianceStatement: string;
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
  bentoSpan: "wide" | "compact";
  diagramId: SystemDiagramId;
  roleInMission: string;
  barrierRemoved: string;
  scope: string;
  architecture: readonly string[];
  wcagStandard: string;
  statusLabel: string;
  proofLinks: readonly ProofLink[];
  verifiedHighlights: readonly string[];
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

export interface PromptChip {
  id: string;
  question: string;
  keywords: readonly string[];
  localAnswer: string;
}

export const REFUSAL_MESSAGE =
  "That detail is not recorded in this portfolio. Contact François directly at francois@localmarkethub.ca or review his career background on LinkedIn.";

export const identityData: IdentityProfile = {
  displayName: "François Forestier",
  primaryTitle: "Systems Architect (dyslexic systems thinking, AI, WCAG 2.2)",
  subtitleShort: "Systems Architect",
  location: "Vancouver, British Columbia, Canada",
  languages: ["English (Bilingual)", "French (Bilingual)"],
  missionStatement:
    "Inaccessible software excludes people with disabilities from full economic participation. I architect WCAG 2.2 Level AA systems and AI workflows that reduce cognitive load and open commercial, municipal, cultural, and consumer tools to more people.",
  heroHeadline: "Systems Architect",
  heroSubheadline:
    "Opening the economy through WCAG 2.2 Level AA, dyslexic systems thinking, and AI.",
  heroThesisSentences: [
    "Standard software blocks people with disabilities through dense interfaces, rigid forms, and high compliance friction.",
    "WCAG 2.2 Level AA engineering, spatial systems logic, and AI workflows remove those barriers across daily economic life.",
    "Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART prove one unified architecture across municipal commerce, physical health, and public culture.",
  ],
  heroChips: [
    "WCAG 2.2 Level AA",
    "Economic Accessibility",
    "3 Live Systems",
    "Vancouver, BC — EN / FR",
  ],
  links: {
    email: "francois@localmarkethub.ca",
    mailto: "mailto:francois@localmarkethub.ca",
    linkedinUrl: "https://www.linkedin.com/in/francois-f",
    linkedinLabel: "Career Background on LinkedIn",
    githubUrl: "https://github.com/localhubmarket-afk",
    githubLabel: "GitHub",
  },
  complianceStatement:
    "Engineered to WCAG 2.2 Level AA baselines: 3px high-visibility focus rings, >= 44x44px interactive targets, keyboard-complete navigation, dyslexia typography toggle, high-contrast overrides, and reduced-motion parity.",
};

export const systemsData: readonly SystemProject[] = [
  {
    id: "local-market-hub",
    code: "SYS-01",
    name: "Local Market Hub",
    category: "B2B / B2G Municipal & Market Infrastructure",
    bentoSpan: "wide",
    diagramId: "municipal-workflow",
    roleInMission:
      "Opens commercial and municipal market ecosystems to small vendors and operators by replacing complex pen-and-paper compliance with accessible digital workflows.",
    barrierRemoved:
      "Complex paper permits and fragmented spreadsheets exclude neurodivergent vendors and small operators from municipal markets.",
    scope:
      "B2B/B2G permitting, safety compliance, and vendor management platform. V1 platform deployed with Alpha 3 pilot pipeline conversion.",
    architecture: [
      "Next.js",
      "TypeScript",
      "Supabase (PostgreSQL + RLS)",
      "Stripe",
      "Google Cloud APIs",
    ],
    wcagStandard:
      "Built for WCAG 2.2 Level AA, AODA, Accessible BC Act, bilingual EN/FR workflows, and Canadian data privacy standards.",
    statusLabel: "V1 Deployed • Alpha 3 Pilot Pipeline Converted",
    proofLinks: [
      {
        label: "localmarkethub.ca",
        url: "https://www.localmarkethub.ca/",
      },
    ],
    verifiedHighlights: [
      "Digitizes 1-click insurance and municipal permit checks, interactive market booth maps, and vendor settlement.",
      "Provides live English and French bilingual controls alongside Canadian-hosted data residency.",
      "Includes a WCAG 2.2 AA accessibility toolbar with contrast themes, text scaling, dyslexia font, reading guide ruler, and Read Aloud audio.",
    ],
  },
  {
    id: "7am-gym-app",
    code: "SYS-02",
    name: "7am-gym-app",
    category: "Open-Source Physical Training & Cognitive R&D",
    bentoSpan: "compact",
    diagramId: "cognitive-training",
    roleInMission:
      "Opens science-based physical training tools to neurodivergent users and people with disabilities by removing clutter and cognitive friction.",
    barrierRemoved:
      "Cluttered fitness trackers overload working memory and penalize disabled or neurodivergent users with punitive streak resets.",
    scope:
      "Open-source resistance training and hypertrophy tracking application.",
    architecture: [
      "Web App / TypeScript",
      "Supabase Cloud Sync",
      "Accessible AI Coach",
      "WCAG 2.2 Motor & Sensory Tokens",
    ],
    wcagStandard:
      "Engineered for WCAG 2.2 Level AA and cognitive accessibility adaptations targeting dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
    statusLabel: "Live Deployment • Open-Source Codebase",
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
      "Replaces mental gym math with explicit plus-minus steppers for weights, reps, and rest timers.",
      "Tracks rolling 30-day consistency with zero streak resets and 1-tap low-energy rest swaps.",
      "Delivers Grade 6–8 captioned slow-motion form guides, >= 48x48px motor targets, sensory-calm views, and dyslexia-friendly fonts.",
    ],
  },
  {
    id: "westpacific-local-art",
    code: "SYS-03",
    name: "WestPacific LOCAL ART",
    category: "BC Non-Profit Cultural & Economic Access",
    bentoSpan: "compact",
    diagramId: "cultural-commons",
    roleInMission:
      "Removes financial, language, and digital barriers between Greater Vancouver artists and the public.",
    barrierRemoved:
      "High booth fees, sales commissions, and English-only portals block independent artists and multilingual residents from local art markets.",
    scope:
      "Registered British Columbia non-profit society operating a free Local Artist Directory and organizing upcoming public art markets, exhibitions, concerts, and workshops. Eliminates economic barriers through affordable booth fees, zero sales commission (artists retain 100% of sales), and free public entry funded by commercial sponsorships.",
    architecture: [
      "Vercel Production Web",
      "Accessible Controls Drawer",
      "Multilingual Plain Summaries",
      "Zero-Commission Sponsorship Model",
    ],
    wcagStandard:
      "Ships a dedicated Accessibility & Languages drawer (Esc to close) with High Contrast, Stop Motion, text scaling (100%, 115%, 130%), and multilingual plain-language summaries (English, Français, 中文, ਪੰਜਾਬੀ).",
    statusLabel: "Live BC Non-Profit Deployment • Artist Directory Open",
    proofLinks: [
      {
        label: "westpacific-website.vercel.app",
        url: "https://westpacific-website.vercel.app/",
      },
    ],
    verifiedHighlights: [
      "Operates an open, zero-cost Greater Vancouver Local Artist Directory today.",
      "Funds free public admission and beginner workshops through commercial booth sponsorships while artists retain 100% of sales.",
      "Provides keyboard-closable High Contrast, Stop Motion, text scaling, and four-language plain summaries.",
    ],
  },
  {
    id: "neuro-inclusive-framework",
    code: "SYS-04",
    name: "Neuro-Inclusive Systems Framework",
    category: "Shared Architectural Methodology",
    bentoSpan: "wide",
    diagramId: "shared-blueprint",
    roleInMission:
      "The shared architectural blueprint behind Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART.",
    barrierRemoved:
      "Bolted-on accessibility overlays fail operators with cognitive, sensory, and motor disabilities in real-world workflows.",
    scope:
      "Unites spatial visual mapping, short Subject-Verb-Object copy, low-glare palettes, keyboard operability, and WCAG 2.2 Level AA statutory standards into a repeatable system for accessible economic infrastructure.",
    architecture: [
      "Spatial Visual Mapping",
      "SVO Plain Syntax",
      "Low-Glare Surface Tokens",
      "Keyboard Focus Architecture",
      "WCAG 2.2 AA / AODA / ABCA",
    ],
    wcagStandard:
      "Treats WCAG 2.2 Level AA, Ontario AODA, and Accessible BC Act as primary architectural constraints across every surface.",
    statusLabel: "Active Architectural Blueprint Powering All 3 Live Systems",
    proofLinks: [],
    verifiedHighlights: [
      "Pairs spatial node-and-edge diagrams with structured linear lists for full visual and screen-reader parity.",
      "Enforces short Subject-Verb-Object syntax to minimize decoding fatigue for dyslexic and multilingual users.",
      "Standardizes low-glare #f9f9f7 surfaces, strict #ffffff/#000000 contrast overrides, >= 44px hit areas, and 3px #005fcc focus outlines.",
    ],
  },
];

export const brainClusters: readonly BrainClusterMeta[] = [
  {
    id: "core",
    code: "CORE",
    title: "Center Core",
    summary:
      "Unified thesis connecting dyslexic spatial reasoning and AI synthesis to disability economic inclusion.",
  },
  {
    id: "standards",
    code: "CLUSTER A",
    title: "Structural Standards",
    summary:
      "Statutory accessibility, low-friction cognitive design, and bilingual Canadian privacy baselines.",
  },
  {
    id: "systems",
    code: "CLUSTER B",
    title: "Live Shipped Systems",
    summary:
      "Three live deployments and one shared architectural framework removing real-world participation barriers.",
  },
  {
    id: "stack",
    code: "CLUSTER C",
    title: "Technical Stack",
    summary:
      "Production infrastructure enforcing type safety, row-level data isolation, grounded AI, and edge delivery.",
  },
];

export const brainNodes: readonly BrainNode[] = [
  {
    id: "core-economic-access",
    cluster: "core",
    label: "Economic Access for People with Disabilities",
    shortTag: "Dyslexic Systems Thinking + AI",
    xPercent: 50,
    yPercent: 48,
    purpose:
      "Unites dyslexic spatial reasoning, WCAG 2.2 Level AA engineering, and grounded AI to open economic and daily digital participation.",
    barrierRemoved:
      "Linear, text-heavy software locks neurodivergent and disabled people out of commerce, civic permits, fitness, and local culture.",
    wcagStandard:
      "WCAG 2.2 Level AA, cognitive accessibility parity, and deterministic keyboard navigation.",
    liveProofLabel: "Demonstrated across 3 live production deployments",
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
    shortTag: "AODA • Accessible BC Act",
    xPercent: 20,
    yPercent: 14,
    purpose:
      "Establishes enforceable perceptual, motor, and keyboard baselines as foundational architecture rather than post-launch patches.",
    barrierRemoved:
      "Low contrast, small tap targets, and trapped keyboard focus block users with visual and motor disabilities.",
    wcagStandard:
      "WCAG 2.2 AA (2.4.11 Focus Appearance, 2.5.8 Target Size >= 44px, 1.4.3/1.4.11 Contrast), Ontario AODA, Accessible BC Act.",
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
    shortTag: "SVO Copy • Stepper Controls",
    xPercent: 50,
    yPercent: 13,
    purpose:
      "Replaces dense prose, mental arithmetic, and punitive workflows with spatial hierarchy, short SVO sentences, and explicit steppers.",
    barrierRemoved:
      "Working-memory overload excludes users with dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
    wcagStandard:
      "WCAG 2.2 1.4.12 Text Spacing, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, and dyslexia-friendly typography.",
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
    shortTag: "EN / FR • Plain Summaries",
    xPercent: 80,
    yPercent: 14,
    purpose:
      "Pairs bilingual English/French and community-language summaries with strict Canadian data residency and minimal personal data collection.",
    barrierRemoved:
      "Single-language legal forms and opaque cross-border data exposure deter immigrant, Francophone, and municipal participants.",
    wcagStandard:
      "WCAG 2.2 3.1.1/3.1.2 Language Identification, plain-language summaries, and Canadian privacy compliance.",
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
    shortTag: "B2B / B2G Market Platform",
    xPercent: 16,
    yPercent: 34,
    purpose:
      "Digitizes municipal permitting, insurance verification, booth mapping, and vendor settlement for physical markets and cities.",
    barrierRemoved:
      "Manual paper compliance and spreadsheet administration exclude small and neurodivergent vendors from local markets.",
    wcagStandard:
      "WCAG 2.2 Level AA, AODA, Accessible BC Act, EN/FR bilingual UI, and Canadian data privacy.",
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
    shortTag: "Neuro-Inclusive Training App",
    xPercent: 16,
    yPercent: 51,
    purpose:
      "Delivers open-source resistance training and hypertrophy tracking adapted for neurodivergent users and people with disabilities.",
    barrierRemoved:
      "Visual clutter, manual plate math, and streak penalties create executive-function barriers in consumer fitness software.",
    wcagStandard:
      "WCAG 2.2 Level AA plus adaptations for dyslexia, ADHD, autism, dyspraxia, and dyscalculia.",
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
    shortTag: "BC Non-Profit Cultural Access",
    xPercent: 16,
    yPercent: 68,
    purpose:
      "Connects Greater Vancouver artists and residents through a free artist directory and zero-commission, free-entry public arts programming.",
    barrierRemoved:
      "Costly booth fees, sales commissions, admission tickets, and language barriers exclude independent creators and neighbours.",
    wcagStandard:
      "Keyboard-accessible display drawer (Esc to close) with High Contrast, Stop Motion, text scaling, and 4-language summaries.",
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
    shortTag: "Shared Architectural Blueprint",
    xPercent: 16,
    yPercent: 85,
    purpose:
      "Codifies spatial visual mapping, SVO syntax, low-glare tokens, and keyboard focus discipline across every shipped system.",
    barrierRemoved:
      "Fragmented UI patterns force disabled users to relearn inaccessible controls across different tools.",
    wcagStandard:
      "WCAG 2.2 Level AA, AODA, and Accessible BC Act architectural baseline.",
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
    shortTag: "Strict Static-Shell UI",
    xPercent: 84,
    yPercent: 34,
    purpose:
      "Delivers fast server-prerendered HTML shells, strict compile-time contracts, and semantic accessible DOM structures.",
    barrierRemoved:
      "Heavy client bundles and layout shifts degrade assistive technology reliability on mobile connections.",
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
      "Enforces database-level tenant isolation, structured compliance records, and resilient device-to-cloud state sync.",
    barrierRemoved:
      "Fragile spreadsheet sharing exposes vendor records and loses user progress across devices.",
    wcagStandard:
      "Supports Canadian data privacy governance and non-destructive cloud backup workflows.",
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
    shortTag: "Grounded Low-Latency AI",
    xPercent: 84,
    yPercent: 68,
    purpose:
      "Synthesizes strictly grounded, plain-language SVO answers with low thinking latency and deterministic local fallback.",
    barrierRemoved:
      "Unbounded AI chat interfaces hallucinate facts and overwhelm readers with verbose walls of text.",
    wcagStandard:
      "Plain SVO output, polite ARIA live announcements, and strict refusal outside verified data.",
    liveProofLabel: "Active in Ask the Brain below",
    relatedNodeIds: ["core-economic-access", "std-cognitive-load", "tech-vercel"],
  },
  {
    id: "tech-vercel",
    cluster: "stack",
    label: "Vercel CI/CD",
    shortTag: "Edge Production Delivery",
    xPercent: 84,
    yPercent: 85,
    purpose:
      "Publishes zero-downtime, globally cached production deployments for instant mobile evaluation.",
    barrierRemoved:
      "Slow initial page loads penalize mobile visitors and assistive device users on constrained networks.",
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
    relationship: "Reduces decoding and memory friction",
  },
  {
    id: "e-core-multi",
    source: "core-economic-access",
    target: "std-multilingual-privacy",
    relationship: "Protects language access and Canadian privacy",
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
    relationship: "Opens neuro-inclusive physical training",
  },
  {
    id: "e-core-wp",
    source: "core-economic-access",
    target: "sys-westpacific",
    relationship: "Opens zero-commission cultural participation",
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
    relationship: "Synthesizes grounded SVO answers",
  },
  {
    id: "e-wcag-lmh",
    source: "std-wcag",
    target: "sys-local-market-hub",
    relationship: "Enforces AODA, ABCA, and WCAG 2.2 AA",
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
    relationship: "Powers Esc-closable contrast and motion drawer",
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
    relationship: "Standardizes spatial mapping and SVO copy",
  },
  {
    id: "e-multi-lmh",
    source: "std-multilingual-privacy",
    target: "sys-local-market-hub",
    relationship: "Delivers EN/FR workflows and Canadian residency",
  },
  {
    id: "e-multi-wp",
    source: "std-multilingual-privacy",
    target: "sys-westpacific",
    relationship: "Delivers EN, FR, 中文, and ਪੰਜਾਬੀ plain summaries",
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
    relationship: "Isolates municipal and vendor compliance data",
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

export const promptChips: readonly PromptChip[] = [
  {
    id: "shared-mission",
    question:
      "How do Local Market Hub, 7am-gym-app, and WestPacific LOCAL ART share one mission?",
    keywords: [
      "share",
      "mission",
      "three",
      "together",
      "connect",
      "westpacific",
      "local art",
    ],
    localAnswer:
      "All three deployments remove cognitive, financial, and compliance barriers so people with disabilities can participate fully in daily life. Local Market Hub replaces complex paper permits with WCAG 2.2 Level AA bilingual workflows for small market vendors and cities. 7am-gym-app removes visual clutter, manual gym math, and streak penalties for neurodivergent athletes. WestPacific LOCAL ART removes booth commissions, ticket costs, and single-language barriers for Greater Vancouver artists and residents.",
  },
  {
    id: "economic-strategy",
    question:
      "Why is WCAG 2.2 Level AA an economic access strategy, not just compliance?",
    keywords: [
      "wcag",
      "economic",
      "compliance",
      "strategy",
      "economy",
      "barrier",
      "aoda",
      "abca",
    ],
    localAnswer:
      "Inaccessible software locks qualified vendors, artists, and consumers with disabilities out of markets and public services. WCAG 2.2 Level AA removes those structural bottlenecks through clear focus states, 44px motor targets, low-glare contrast, and predictable keyboard flows. When software lowers cognitive load, municipalities process permits faster, independent vendors trade cleanly, and organisations meet Ontario AODA and Accessible BC Act mandates by design.",
  },
  {
    id: "dyslexic-architecture",
    question:
      "How does dyslexic systems thinking shape the architecture across your live apps?",
    keywords: [
      "dyslexic",
      "dyslexia",
      "thinking",
      "spatial",
      "architecture",
      "shape",
      "framework",
      "svo",
    ],
    localAnswer:
      "Dyslexic systems thinking treats software as a spatial map of relationships rather than a wall of linear prose. Every project applies the Neuro-Inclusive Systems Framework: short Subject-Verb-Object sentences, explicit stepper or 1-click controls, low-glare surfaces, and parallel visual-and-list views. Grounded AI workflows then summarize complex rules without hallucinating unrecorded facts.",
  },
];

export function serializeBrainKnowledge(): string {
  return JSON.stringify(
    {
      identity: identityData,
      systems: systemsData,
      clusters: brainClusters,
      nodes: brainNodes.map((n) => ({
        id: n.id,
        cluster: n.cluster,
        label: n.label,
        purpose: n.purpose,
        barrierRemoved: n.barrierRemoved,
        wcagStandard: n.wcagStandard,
        liveProofLabel: n.liveProofLabel,
        liveProofUrl: n.liveProofUrl ?? null,
      })),
    },
    null,
    2
  );
}

const UNRECORDED_TOPIC_PATTERNS: readonly RegExp[] = [
  /\b(resume|cv|employment|job history|work history|career timeline|retail|salary|compensation|degree|university|college|school|diploma|education|phone|telephone|cell|age|birthday|married|cofounder|co-founder|marche|marché)\b/i,
];

export function answerFromLocalBrain(rawQuestion: string): string {
  const normalized = rawQuestion.trim().toLowerCase();
  if (!normalized) {
    return REFUSAL_MESSAGE;
  }

  for (const pattern of UNRECORDED_TOPIC_PATTERNS) {
    if (pattern.test(normalized)) {
      return REFUSAL_MESSAGE;
    }
  }

  // Exact or near-exact prompt chip match first
  for (const chip of promptChips) {
    if (chip.question.toLowerCase() === normalized) {
      return chip.localAnswer;
    }
  }

  // Project-specific deterministic matching
  if (
    normalized.includes("local market hub") ||
    normalized.includes("permit") ||
    normalized.includes("municipal") ||
    normalized.includes("vendor")
  ) {
    const lmh = systemsData[0];
    return `${lmh.name} digitizes B2B and B2G permitting, safety compliance, and vendor management on Next.js, TypeScript, Supabase RLS, Stripe, and Google Cloud APIs. The V1 platform converted its Alpha 3 pilot pipeline and aligns with WCAG 2.2 Level AA, AODA, Accessible BC Act, bilingual EN/FR workflows, and Canadian data privacy. Verify the live system at https://www.localmarkethub.ca/.`;
  }

  if (
    normalized.includes("7am") ||
    normalized.includes("gym") ||
    normalized.includes("fitness") ||
    normalized.includes("hypertrophy") ||
    normalized.includes("adhd") ||
    normalized.includes("dyscalculia") ||
    normalized.includes("autism") ||
    normalized.includes("dyspraxia")
  ) {
    const gym = systemsData[1];
    return `${gym.name} is an open-source resistance training and hypertrophy tracker engineered for WCAG 2.2 Level AA and cognitive accessibility across dyslexia, ADHD, autism, dyspraxia, and dyscalculia. The interface uses explicit plus-minus steppers, rolling 30-day zero-streak-reset tracking, and captioned slow-motion form guides. Inspect the live app at https://7am-gym-app.vercel.app/ and code at https://github.com/localhubmarket-afk/7am-gym-app.`;
  }

  if (
    normalized.includes("westpacific") ||
    normalized.includes("west pacific") ||
    normalized.includes("local art") ||
    normalized.includes("artist") ||
    normalized.includes("non-profit") ||
    normalized.includes("nonprofit")
  ) {
    const wp = systemsData[2];
    return `${wp.name} is a registered British Columbia non-profit society connecting Greater Vancouver artists and residents through a free Local Artist Directory and upcoming zero-commission, free-entry markets, concerts, and workshops. The live Vercel site ships an Esc-closable Accessibility & Languages drawer with High Contrast, Stop Motion, text scaling, and English, Français, 中文, and ਪੰਜਾਬੀ plain summaries at https://westpacific-website.vercel.app/.`;
  }

  if (
    normalized.includes("contact") ||
    normalized.includes("email") ||
    normalized.includes("reach") ||
    normalized.includes("location") ||
    normalized.includes("vancouver") ||
    normalized.includes("language") ||
    normalized.includes("french")
  ) {
    return `${identityData.displayName} operates from ${identityData.location} in English and French (Bilingual). Reach him directly at ${identityData.links.email} or review ${identityData.links.linkedinLabel} at ${identityData.links.linkedinUrl}.`;
  }

  if (
    normalized.includes("stack") ||
    normalized.includes("next.js") ||
    normalized.includes("supabase") ||
    normalized.includes("gemini") ||
    normalized.includes("ai") ||
    normalized.includes("vercel")
  ) {
    return " François Forestier builds accessible systems with Next.js, strict TypeScript, Supabase PostgreSQL with Row-Level Security, Vercel CI/CD, and grounded Gemini AI workflows. Every layer enforces WCAG 2.2 Level AA focus states, low-glare tokens, and deterministic fallbacks.".trim();
  }

  // Keyword score across prompt chips
  let bestChip: PromptChip | null = null;
  let bestScore = 0;
  for (const chip of promptChips) {
    let score = 0;
    for (const kw of chip.keywords) {
      if (normalized.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestChip = chip;
    }
  }

  if (bestChip && bestScore > 0) {
    return bestChip.localAnswer;
  }

  if (
    normalized.includes("who") ||
    normalized.includes("francois") ||
    normalized.includes("françois") ||
    normalized.includes("architect") ||
    normalized.includes("disability") ||
    normalized.includes("disabilities") ||
    normalized.includes("accessible") ||
    normalized.includes("accessibility")
  ) {
    return `${identityData.displayName} is a ${identityData.primaryTitle} in ${identityData.location}. ${identityData.missionStatement}`;
  }

  return REFUSAL_MESSAGE;
}
