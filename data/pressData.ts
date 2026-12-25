import { regulatoryCatalysts, type RegulatoryCatalyst } from "@/data/brainData";

export type PressLocale = "en" | "fr";

export interface FactSheetDeployment {
  name: string;
  launchYear: string;
  url: string;
  classification: string;
}

export interface CommentaryBeat {
  code: string;
  title: string;
  summary: string;
  standardsCited: string;
}

export interface BioVariant {
  id: string;
  label: string;
  wordCountLabel: string;
  text: string;
}

export interface AuditDatasetCard {
  id: string;
  title: string;
  description: string;
  statusTag: string;
  href?: string;
  linkLabel?: string;
  placeholderLabel?: string;
}

export interface CoverageLogEntry {
  date: string;
  outlet: string;
  topic: string;
  language: string;
  status: string;
}

export interface PressKitContent {
  locale: PressLocale;
  lastUpdated: string;
  eyebrow: string;
  pageTitle: string;
  pageSubtitle: string;
  langSwitchLabel: string;
  backToHubLabel: string;
  factSheet: {
    sectionTitle: string;
    lastUpdatedLabel: string;
    fields: readonly { term: string; value: string }[];
    deploymentsTitle: string;
    deployments: readonly FactSheetDeployment[];
  };
  beatsSection: {
    sectionTitle: string;
    sectionIntro: string;
    beats: readonly CommentaryBeat[];
    catalystsTitle: string;
    catalystsHeaders: readonly [string, string, string, string];
    catalysts: readonly RegulatoryCatalyst[];
  };
  biosSection: {
    sectionTitle: string;
    sectionIntro: string;
    copyLabel: string;
    copiedLabel: string;
    bios: readonly BioVariant[];
  };
  datasetsSection: {
    sectionTitle: string;
    sectionIntro: string;
    cards: readonly AuditDatasetCard[];
  };
  assetPackSection: {
    sectionTitle: string;
    archivePath: string;
    pendingBadge: string;
    description: string;
    contentsList: readonly string[];
    requestLabel: string;
    requestMailto: string;
  };
  investorGateSection: {
    eyebrow: string;
    sectionTitle: string;
    boundaryNotice: string;
    thesisSummary: string;
    dataRoomItems: readonly string[];
    ctaLabel: string;
    ctaMailto: string;
  };
  coverageLogSection: {
    sectionTitle: string;
    sectionIntro: string;
    headers: readonly [string, string, string, string, string];
    entries: readonly CoverageLogEntry[];
  };
  contactSection: {
    sectionTitle: string;
    emailLabel: string;
    email: string;
    timeZoneLabel: string;
    timeZoneValue: string;
    languagesLabel: string;
    languagesValue: string;
    slaLabel: string;
    slaStatement: string;
  };
}

const FRENCH_CATALYSTS: readonly RegulatoryCatalyst[] = [
  {
    id: "procurement-gate-2026",
    effectiveDate: "2026 (en vigueur)",
    jurisdiction: "Approvisionnement public et privé",
    instrument: "Filtre d'approvisionnement logiciel (B2B / B2G)",
    operationalImpact:
      "83 % des acheteurs numériques exigent une preuve d'accessibilité lors de l'acquisition de logiciels ; les fournisseurs non conformes perdent directement les appels d'offres.",
  },
  {
    id: "france-eu-eaa-2026",
    effectiveDate: "2026 (en vigueur)",
    jurisdiction: "France et Union européenne (EAA)",
    instrument: "Jugement de Caen (Carrefour) et EN 301 549 v4.1.1",
    operationalImpact:
      "Le tribunal de Caen a rejeté le score partiel de 71 % de Carrefour au titre d'une obligation de résultat (astreinte de 500 €/jour) ; les amendes dans l'UE atteignent 100 k€ (Allemagne) à 900 k€ ou 1 % du chiffre d'affaires (Pays-Bas), avec adoption de WCAG 2.2 par EN 301 549 v4.1.1.",
  },
  {
    id: "us-ada-title-ii-2027",
    effectiveDate: "En vigueur + 26 avr. 2027",
    jurisdiction: "États-Unis",
    instrument: "Contentieux fédéral ADA et règle DOJ Title II",
    operationalImpact:
      "3 117 poursuites fédérales visant des sites Web en 2025 ; la règle ADA Title II impose WCAG 2.1 niveau AA aux grandes entités publiques et à leurs logiciels SaaS sous-traités d'ici le 26 avril 2027.",
  },
  {
    id: "quebec-bill96-sgqri-2027",
    effectiveDate: "En vigueur + 1er juin 2027",
    jurisdiction: "Québec, Canada",
    instrument: "Loi 96 (OQLF) et norme SGQRI 008 3.0",
    operationalImpact:
      "Amendes de l'OQLF (exposition de 3 000 $ à 30 000 $/jour en récidive) et droit du client d'annuler les contrats SaaS non conformes, parallèlement aux règles WCAG 2.2 des marchés publics.",
  },
  {
    id: "canada-aca-sor-2025-255",
    effectiveDate: "5 déc. 2027 et 5 déc. 2028",
    jurisdiction: "Canada (fédéral)",
    instrument: "Règlement sur les technologies numériques LCA (DORS/2025-255)",
    operationalImpact:
      "Sanctions administratives pécuniaires jusqu'à 250 000 $ par infraction ; règles Web et formation du secteur public fédéral dès le 5 décembre 2027, étendues au secteur privé (100+ employés : Web, mobile et approvisionnement) le 5 décembre 2028.",
  },
  {
    id: "ontario-aoda-2026-2027",
    effectiveDate: "31 déc. 2026 et 31 déc. 2027",
    jurisdiction: "Ontario, Canada",
    instrument: "Rapports LAPHO / AODA (privé 20+ et secteur public)",
    operationalImpact:
      "Vise le secteur privé (20+ employés) le 31 décembre 2026 et le secteur public le 31 décembre 2027 ; les ordonnances de pénalités provinciales ayant été rares, la véritable friction réside dans l'attestation légale obligatoire signée par un dirigeant plutôt que dans des amendes automatiques.",
  },
];

export const pressKitEn: PressKitContent = {
  locale: "en",
  lastUpdated: "2026-12-25",
  eyebrow: "UNAUTHENTICATED MEDIA KIT • EN / FR",
  pageTitle: "Press Kit & Factual Reference",
  pageSubtitle:
    "On-the-record technical commentary, dated fact sheet, copy-paste bios, and audit proof for journalists and conference producers.",
  langSwitchLabel: "Switch language between English and French press kits",
  backToHubLabel: "← Back to Systems Hub",
  factSheet: {
    sectionTitle: "01 / Dated One-Page Fact Sheet",
    lastUpdatedLabel: "Last Updated",
    fields: [
      { term: "Full Name", value: "François Forestier" },
      {
        term: "Pronunciation (EN / FR)",
        value: "frahn-SWAH foh-res-TYAY  •  IPA: [fʁɑ̃.swa fɔ.ʁɛs.tje]",
      },
      {
        term: "Primary Title",
        value: "Principal Accessibility Systems Architect & Commercial Operator",
      },
      {
        term: "Base & Time Zone",
        value: "Vancouver, British Columbia, Canada — Pacific Time (PT / UTC-8)",
      },
      {
        term: "Interview Languages",
        value: "English (Bilingual) and French (Bilingual)",
      },
      {
        term: "Governance Firewall",
        value:
          "Local Market Hub operates as commercial Canadian SaaS; WESTPACIFIC LOCAL ART SOCIETY (BC-S0085233) operates as a separately governed BC non-profit society.",
      },
    ],
    deploymentsTitle: "Verified Live Deployments",
    deployments: [
      {
        name: "Local Market Hub",
        launchYear: "2026 (V1 Deployed)",
        url: "https://www.localmarkethub.ca/",
        classification:
          "Commercial Sovereign Canadian B2B/B2G Permitting & Market Operations Platform (Engineered to WCAG 2.2 Level AA)",
      },
      {
        name: "7am-gym-app",
        launchYear: "2026 (Public Beta)",
        url: "https://7am-gym-app.vercel.app/",
        classification:
          "Open-Source WCAG 2.2 Level AA & W3C COGA 8-Objectives Reference Architecture",
      },
      {
        name: "WestPacific LOCAL ART",
        launchYear: "2026 (Directory Open)",
        url: "https://westpacific-website.vercel.app/",
        classification:
          "Independent BC Non-Profit Society (BC-S0085233) — Zero-Commission Greater Vancouver Artist Directory (English, Français, 中文, ਪੰਜਾਬੀ)",
      },
    ],
  },
  beatsSection: {
    sectionTitle: "02 / Five On-the-Record Commentary Beats",
    sectionIntro:
      "Available for technical backgrounders, regulatory deadline analysis, and product architecture teardowns across five beats:",
    beats: [
      {
        code: "BEAT A",
        title: "Federal ACA SOR/2025-255 ($250K AMPs) vs. Ontario AODA Executive Attestation",
        summary:
          "Separating real commercial enforcement from paperwork filings: federal SOR/2025-255 carries Administrative Monetary Penalties up to $250,000 per violation across Dec 5, 2027 (public) and Dec 5, 2028 (private 100+ staff), whereas Ontario AODA (Dec 31, 2026 private 20+; Dec 31, 2027 public) creates friction primarily through mandatory senior-officer legal sign-off.",
        standardsCited: "Canada ACA SOR/2025-255 • Ontario AODA • Accessible BC Act",
      },
      {
        code: "BEAT B",
        title: "Technical Failure Modes of Third-Party Accessibility Overlays",
        summary:
          "How injected third-party JavaScript widgets collide with screen-reader accessibility trees, fail WebAIM's 95.9% homepage benchmark, and violate EN 301 549 v4.1.1 Clause 9.7 compared with native CSS design tokens.",
        standardsCited: "EN 301 549 v4.1.1 Clause 9.7 • WCAG 2.2 AA • Self-Assessed VPAT 2.5Rev INT",
      },
      {
        code: "BEAT C",
        title: "Cognitive Accessibility (W3C COGA) in Consumer & Fitness Software",
        summary:
          "Engineering software for dyslexia, ADHD, autism, dyspraxia, and dyscalculia by replacing manual plate math, dense prose, and punitive streak resets with steppers, 48px motor targets, and captioned slow-motion guides.",
        standardsCited: "W3C COGA 8 Objectives • CAN-ASC-3.1:2025 Plain Language",
      },
      {
        code: "BEAT D",
        title: "Cross-Border SaaS Gaps: Quebec SGQRI 008 3.0, Bill 96 & France EAA / RGAA 5",
        summary:
          "Where North American SaaS vendors fail bilingual French parity and statutory accessibility across Quebec public procurement (SGQRI 008 3.0, Bill 96) and European Accessibility Act / RGAA enforcement.",
        standardsCited: "Quebec SGQRI 008 3.0 • Bill 96 • EU EAA / France RGAA",
      },
      {
        code: "BEAT E",
        title: "Zero-PII, Human-in-the-Loop Municipal AI & Chatbot Liability",
        summary:
          "Preventing negligent misrepresentation (Moffatt v. Air Canada) and US CLOUD Act exposure in municipal software through static passage citations, zero personal ID storage, and 100% human clerk sign-off.",
        standardsCited: "CAN-ASC-6.2:2025 Equitable AI • Moffatt v. Air Canada (2024 BCCRT 149)",
      },
    ],
    catalystsTitle: "2026–2028 Commercial Procurement & Enforcement Catalysts",
    catalystsHeaders: ["Timeline", "Jurisdiction / Scope", "Instrument / Ruling", "Commercial & Enforcement Teeth"],
    catalysts: regulatoryCatalysts,
  },
  biosSection: {
    sectionTitle: "03 / Copy-Paste Bilingual Bios",
    sectionIntro:
      "Approved plain-text biographies for podcast hosts, journalists, and conference programs. Use verbatim without prior sign-off.",
    copyLabel: "Copy bio",
    copiedLabel: "Copied to clipboard",
    bios: [
      {
        id: "bio-50-en",
        label: "50-Word Podcast & Panel Intro",
        wordCountLabel: "~50 Words",
        text: "François Forestier is a Vancouver-based Principal Accessibility Systems Architect and Commercial Operator working in English and French. He builds sovereign municipal GovTech at Local Market Hub and open-source W3C COGA reference software engineered to WCAG 2.2 Level AA, replacing dense forms and fragile overlays with low-cognitive-load digital systems.",
      },
      {
        id: "bio-120-en",
        label: "120-Word Editorial & Press Bio",
        wordCountLabel: "~120 Words",
        text: "François Forestier is a Principal Accessibility Systems Architect and Commercial Operator based in Vancouver, British Columbia, operating bilingually in English and French. Combining over a decade of commercial and field operations leadership with systems engineering, he designs digital infrastructure engineered to WCAG 2.2 Level AA, EN 301 549 v4.1.1, and W3C COGA cognitive accessibility standards. He founded Local Market Hub, a sovereign Canadian B2B/B2G permitting and vendor compliance platform built on zero-PII data minimization, and maintains 7am-gym-app, an open-source reference application addressing dyslexia, ADHD, autism, dyspraxia, and dyscalculia. Separately, he serves on the board of WestPacific LOCAL ART Society (BC-S0085233), an independent British Columbia non-profit expanding zero-commission cultural access in Greater Vancouver.",
      },
      {
        id: "bio-250-en",
        label: "250-Word Keynote & Conference Bio",
        wordCountLabel: "~250 Words",
        text: "François Forestier is a Principal Accessibility Systems Architect and Commercial Operator based in Vancouver, British Columbia, working across English and French markets. After more than ten years leading commercial and field operations, he focused his engineering practice on a structural defect in modern software: 95.9% of top websites still fail baseline accessibility checks while statutory mandates—including Ontario's AODA, Canada's federal SOR/2025-255 regulations, U.S. ADA Title II, and the European Accessibility Act—converge across public and commercial procurement. Dyslexia forced Forestier to treat dense forms and multi-step portals as systems defects rather than user errors. He architected Local Market Hub, a sovereign Canadian B2B/B2G workflow platform that digitizes municipal permitting, insurance verification, and market booth operations using Next.js, TypeScript, Supabase Row-Level Security, zero-PII data minimization, and human-in-the-loop AI aligned with CAN-ASC-6.2:2025. To advance public research in cognitive accessibility, he also maintains 7am-gym-app, an open-source resistance training application implementing W3C COGA's eight objectives, explicit stepper controls, sensory-calm tokens, and zero-streak-reset tracking for neurodivergent users. All of his interfaces use first-party native CSS design tokens honoring OS motion and contrast settings under EN 301 549 v4.1.1 Clause 9.7, rejecting third-party JavaScript overlays. Outside his commercial SaaS work, Forestier contributes to WestPacific LOCAL ART Society (BC-S0085233), a separately governed British Columbia non-profit operating a free multilingual artist directory and zero-commission community arts initiatives.",
      },
    ],
  },
  datasetsSection: {
    sectionTitle: "04 / Original Audit Datasets & Live Proof",
    sectionIntro:
      "Primary engineering artifacts, self-assessed conformance documentation, and structured slots for upcoming empirical datasets.",
    cards: [
      {
        id: "proof-lmh-acr",
        title: "Local Market Hub — WCAG 2.2 AA & Self-Assessed VPAT 2.5Rev INT Architecture",
        description:
          "Live bilingual Canadian B2B/B2G permitting platform demonstrating first-party CSS accessibility preferences, reading guide ruler, Read Aloud audio, and zero-PII workflow gates.",
        statusTag: "LIVE PRODUCTION PROOF",
        href: "https://www.localmarkethub.ca/",
        linkLabel: "Inspect localmarkethub.ca",
      },
      {
        id: "proof-gym-coga",
        title: "7am-gym-app — GitHub W3C COGA Matrix & CI/CD Pipeline",
        description:
          "Open-source repository indexing W3C COGA 8-Objectives mappings, >= 48x48px motor ergonomics, plus CI/CD axe-core/Playwright and NASA-TLX cognitive load documentation slots.",
        statusTag: "OPEN-SOURCE REPOSITORY",
        href: "https://github.com/localhubmarket-afk/7am-gym-app",
        linkLabel: "Open GitHub Repository",
      },
      {
        id: "dataset-csv-slot",
        title: "Canadian Municipal & Market Portal Accessibility Teardown CSV",
        description:
          "Structured empirical dataset auditing keyboard traps, overlay script failures, and language-tag defects across public vendor permitting forms.",
        statusTag: "DATASET SLOT",
        placeholderLabel: "[PLACEHOLDER: Upload CSV / 60s Captioned Clip]",
      },
      {
        id: "dataset-video-slot",
        title: "60-Second Captioned Screen-Reader & Stepper Comparison Clip",
        description:
          "Side-by-side NVDA/VoiceOver and keyboard walkthrough comparing dense legacy forms against CAN-ASC-3.1:2025 SVO and stepper workflows.",
        statusTag: "MEDIA CLIP SLOT",
        placeholderLabel: "[PLACEHOLDER: Upload CSV / 60s Captioned Clip]",
      },
    ],
  },
  assetPackSection: {
    sectionTitle: "05 / Single-Click Editorial Asset Pack",
    archivePath: "/press/francois-forestier-press-kit.zip",
    pendingBadge: "[PENDING ASSET UPLOAD]",
    description:
      "Archive path reserved at /press/francois-forestier-press-kit.zip. Direct download link remains disabled until the verified asset bundle is placed in public/press/ so automated crawlers and editors never hit a 404.",
    contentsList: [
      "Print & web architectural portraits (300 DPI + WebP with IPTC caption metadata)",
      "Vector system diagrams (SVG / PNG, low-glare & high-contrast variants)",
      "Dated EN / FR One-Page Fact Sheet PDF",
    ],
    requestLabel: "Request Immediate Press Stills via Email",
    requestMailto:
      "mailto:francois@localmarkethub.ca?subject=Press%20Kit%20Asset%20Request%20%E2%80%94%20Fran%C3%A7ois%20Forestier",
  },
  investorGateSection: {
    eyebrow: "SEPARATED COMMERCIAL GOVERNANCE GATE",
    sectionTitle: "06 / For Venture & Strategic Partners",
    boundaryNotice:
      "Commercial SaaS Scope Only — Covers Local Market Hub B2B/B2G GovTech operations exclusively.",
    thesisSummary:
      "Local Market Hub addresses a converging North American and European municipal procurement requirement: replacing fragmented spreadsheets and non-compliant vendor portals with sovereign, under-direct-award-threshold B2B/B2G permitting and market operations software engineered to WCAG 2.2 Level AA and zero-PII Canadian data residency. V1 is deployed with Alpha 3 pilot pipeline conversion.",
    dataRoomItems: [
      "1-Page Commercial Traction Teaser & Direct-Award Procurement Economics",
      "Municipal, BIA & Physical Market Pilot Pipeline Summary",
      "Pre-Completed Municipal PIA-in-a-Box & Zero-PII Security Architecture",
      "Proprietary Neuro-Inclusive Systems & IP Summary",
    ],
    ctaLabel: "Request Gated Investor Data Room",
    ctaMailto:
      "mailto:francois@localmarkethub.ca?subject=Investor%20Data%20Room%20Request%20%E2%80%94%20Local%20Market%20Hub",
  },
  coverageLogSection: {
    sectionTitle: "07 / Press Coverage & Speaking Log",
    sectionIntro:
      "Chronological index of published interviews, technical panels, and regulatory briefings.",
    headers: ["Date", "Outlet / Forum", "Topic / Beat", "Language", "Status"],
    entries: [
      {
        date: "2026-11",
        outlet: "Press & Podcast Desk Open",
        topic:
          "2026–2027 AODA / ACA Digital Accessibility Deadlines & W3C COGA Engineering",
        language: "EN / FR",
        status: "Available for Booking — Chronological Log Active",
      },
    ],
  },
  contactSection: {
    sectionTitle: "08 / Direct Media Contact & Response SLA",
    emailLabel: "Direct Editorial Email",
    email: "francois@localmarkethub.ca",
    timeZoneLabel: "Time Zone",
    timeZoneValue: "Pacific Time (PT / UTC-8) — Vancouver, BC",
    languagesLabel: "Broadcast & Print Languages",
    languagesValue: "English and French (same-day availability)",
    slaLabel: "Media Response SLA",
    slaStatement:
      "Media inquiries answered within 4 business hours; EN/FR print and broadcast interviews available same-day.",
  },
};

export const pressKitFr: PressKitContent = {
  locale: "fr",
  lastUpdated: "2026-12-25",
  eyebrow: "DOSSIER DE PRESSE SANS AUTHENTIFICATION • FR / EN",
  pageTitle: "Dossier de presse et fiche factuelle",
  pageSubtitle:
    "Analyses techniques officielles, fiche factuelle datée, biographies prêtes à copier et preuves d'audit pour journalistes et organisateurs de conférences.",
  langSwitchLabel: "Basculer entre le dossier de presse anglais et français",
  backToHubLabel: "← Retour au portail systèmes",
  factSheet: {
    sectionTitle: "01 / Fiche factuelle datée (sans adjectifs promotionnels)",
    lastUpdatedLabel: "Dernière mise à jour",
    fields: [
      { term: "Nom complet", value: "François Forestier" },
      {
        term: "Prononciation (FR / EN)",
        value: "[fʁɑ̃.swa fɔ.ʁɛs.tje]  •  EN : frahn-SWAH foh-res-TYAY",
      },
      {
        term: "Titre principal",
        value:
          "Architecte principal de systèmes d'accessibilité et opérateur commercial",
      },
      {
        term: "Localisation et fuseau horaire",
        value:
          "Vancouver, Colombie-Britannique, Canada — Heure du Pacifique (PT / UTC-8)",
      },
      {
        term: "Langues d'entrevue",
        value: "Français (bilingue) et anglais (bilingue)",
      },
      {
        term: "Cloisonnement de gouvernance",
        value:
          "Local Market Hub est une plateforme SaaS commerciale canadienne ; WESTPACIFIC LOCAL ART SOCIETY (BC-S0085233) est un organisme sans but lucratif indépendant régi séparément.",
      },
    ],
    deploymentsTitle: "Déploiements en production vérifiés",
    deployments: [
      {
        name: "Local Market Hub",
        launchYear: "2026 (V1 déployée)",
        url: "https://www.localmarkethub.ca/",
        classification:
          "Plateforme SaaS souveraine canadienne B2B/B2G de permis municipaux et gestion de marchés (conçue selon WCAG 2.2 niveau AA)",
      },
      {
        name: "7am-gym-app",
        launchYear: "2026 (Bêta publique)",
        url: "https://7am-gym-app.vercel.app/",
        classification:
          "Architecture de référence open source conçue selon WCAG 2.2 niveau AA et les 8 objectifs W3C COGA",
      },
      {
        name: "WestPacific LOCAL ART",
        launchYear: "2026 (Répertoire ouvert)",
        url: "https://westpacific-website.vercel.app/",
        classification:
          "Société sans but lucratif indépendante de C.-B. (BC-S0085233) — Répertoire d'artistes sans commission du Grand Vancouver (English, Français, 中文, ਪੰਜਾਬੀ)",
      },
    ],
  },
  beatsSection: {
    sectionTitle: "02 / Cinq axes d'analyse et de commentaire",
    sectionIntro:
      "Disponible pour décryptages techniques, échéances réglementaires et analyses d'architecture logicielle sur cinq sujets :",
    beats: [
      {
        code: "AXE A",
        title: "Règlement fédéral LCA DORS/2025-255 (250 k$ SAP) face à l'attestation dirigeant LAPHO",
        summary:
          "Distinguer les sanctions financières réelles des dépôts déclaratifs : le règlement fédéral DORS/2025-255 prévoit jusqu'à 250 000 $ de sanctions par infraction (5 déc. 2027 secteur public ; 5 déc. 2028 privé 100+ employés), tandis que la LAPHO ontarienne (31 déc. 2026 privé 20+ ; 31 déc. 2027 public) agit surtout par l'obligation d'attestation légale signée par un dirigeant.",
        standardsCited: "LCA DORS/2025-255 • LAPHO (AODA) Ontario • Accessible BC Act",
      },
      {
        code: "AXE B",
        title: "Défaillances techniques des surcouches JavaScript d'accessibilité",
        summary:
          "Pourquoi les widgets tiers injectés perturbent l'arbre d'accessibilité des lecteurs d'écran, échouent face au constat WebAIM (95,9 % d'échecs) et contreviennent à la clause 9.7 de la norme EN 301 549 v4.1.1 par rapport aux jetons CSS natifs.",
        standardsCited: "EN 301 549 v4.1.1 clause 9.7 • WCAG 2.2 AA • VPAT 2.5Rev INT auto-évalué",
      },
      {
        code: "AXE C",
        title: "Accessibilité cognitive (W3C COGA) dans les applications grand public et sportives",
        summary:
          "Concevoir pour la dyslexie, le TDAH, l'autisme, la dyspraxie et la dyscalculie en remplaçant le calcul mental, les textes denses et les pénalités de séries par des contrôles incrémentaux, des cibles de 48 px et des guides vidéo ralentis sous-titrés.",
        standardsCited: "8 objectifs W3C COGA • Langage clair CAN-ASC-3.1:2025",
      },
      {
        code: "AXE D",
        title: "Écarts SaaS transfrontaliers : Québec SGQRI 008 3.0, Loi 96 et France EAA / RGAA 5",
        summary:
          "Les angles morts des éditeurs SaaS nord-américains face au bilinguisme intégral et aux normes publiques québécoises (SGQRI 008 3.0, Loi 96) ainsi qu'à l'Acte européen sur l'accessibilité et au RGAA en France.",
        standardsCited: "Québec SGQRI 008 3.0 • Loi 96 • UE EAA / France RGAA",
      },
      {
        code: "AXE E",
        title: "IA municipale sans données personnelles (zéro PII) et responsabilité juridique des chatbots",
        summary:
          "Prévenir les risques de déclaration inexacte négligente (Moffatt c. Air Canada) et l'exposition au CLOUD Act américain grâce aux citations statiques vérifiables, à l'absence de stockage d'identifiants personnels et à la validation humaine obligatoire.",
        standardsCited: "IA équitable CAN-ASC-6.2:2025 • Moffatt c. Air Canada (2024 BCCRT 149)",
      },
    ],
    catalystsTitle: "Catalyseurs commerciaux et d'application réglementaire (2026–2028)",
    catalystsHeaders: ["Échéance", "Juridiction / Périmètre", "Instrument / Décision", "Levier commercial et sanctions"],
    catalysts: FRENCH_CATALYSTS,
  },
  biosSection: {
    sectionTitle: "03 / Biographies prêtes à copier (FR)",
    sectionIntro:
      "Biographies approuvées en français pour animateurs de balados, journalistes et comités de programmation. Reproduction autorisée telle quelle.",
    copyLabel: "Copier la biographie",
    copiedLabel: "Biographie copiée",
    bios: [
      {
        id: "bio-50-fr",
        label: "Introduction balado et table ronde (50 mots)",
        wordCountLabel: "~50 mots",
        text: "Basé à Vancouver, François Forestier est architecte principal de systèmes d'accessibilité et opérateur commercial bilingue français-anglais. Fondateur de la plateforme municipale Local Market Hub et auteur du projet open source 7am-gym-app, il conçoit des logiciels selon WCAG 2.2 niveau AA et W3C COGA qui éliminent la surcharge cognitive.",
      },
      {
        id: "bio-120-fr",
        label: "Biographie presse et rédaction (120 mots)",
        wordCountLabel: "~120 mots",
        text: "François Forestier est architecte principal de systèmes d'accessibilité et opérateur commercial établi à Vancouver, en Colombie-Britannique, travaillant en français et en anglais. Alliant plus de dix ans de direction d'opérations commerciales et de terrain à l'architecture logicielle, il conçoit des infrastructures numériques conformes aux principes d'ingénierie WCAG 2.2 niveau AA, EN 301 549 v4.1.1 et W3C COGA. Il dirige Local Market Hub, plateforme canadienne souveraine B2B/B2G de permis municipaux et de conformité des marchands reposant sur la minimisation zéro PII, et développe 7am-gym-app, application open source adaptée à la dyslexie, au TDAH, à l'autisme, à la dyspraxie et à la dyscalculie. Il siège séparément au conseil de WestPacific LOCAL ART Society (BC-S0085233), organisme culturel sans but lucratif indépendant.",
      },
      {
        id: "bio-250-fr",
        label: "Biographie conférence et allocution principale (250 mots)",
        wordCountLabel: "~250 mots",
        text: "François Forestier est architecte principal de systèmes d'accessibilité et opérateur commercial basé à Vancouver, en Colombie-Britannique, actif sur les marchés francophones et anglophones. Après plus d'une décennie à piloter des opérations commerciales et de terrain, il consacre sa pratique d'ingénierie à un défaut structurel du logiciel contemporain : 95,9 % des principaux sites Web échouent encore aux vérifications de base alors que les échéances légales — LAPHO en Ontario, règlement fédéral DORS/2025-255 au Canada, SGQRI 008 3.0 au Québec, ADA Title II aux États-Unis et Acte européen sur l'accessibilité — transforment les achats publics et privés. La dyslexie l'a conduit à traiter les formulaires denses comme des défauts d'architecture plutôt que comme des erreurs humaines. Il a conçu Local Market Hub, plateforme canadienne souveraine B2B/B2G qui numérise la vérification des permis municipaux, des assurances et des emplacements de marchés avec Next.js, TypeScript, Supabase RLS, minimisation zéro PII et supervision humaine selon la norme CAN-ASC-6.2:2025. En recherche ouverte, il maintient 7am-gym-app, application d'entraînement musculaire appliquant les huit objectifs W3C COGA, des contrôles incrémentaux explicites et un suivi sur 30 jours sans pénalité de série. Toutes ses interfaces utilisent des jetons CSS natifs respectant prefers-reduced-motion et prefers-contrast (EN 301 549 v4.1.1 clause 9.7), rejetant les surcouches JavaScript tierces. Parallèlement et sous gouvernance distincte, il contribue à WestPacific LOCAL ART Society (BC-S0085233), société sans but lucratif britanno-colombienne dédiée à l'accès artistique gratuit et sans commission.",
      },
    ],
  },
  datasetsSection: {
    sectionTitle: "04 / Jeux de données d'audit et preuves en production",
    sectionIntro:
      "Preuves techniques vérifiables, documentation d'auto-évaluation et emplacements réservés aux prochains relevés empiriques.",
    cards: [
      {
        id: "proof-lmh-acr-fr",
        title: "Local Market Hub — Ingénierie WCAG 2.2 AA et méthodologie VPAT 2.5Rev INT",
        description:
          "Plateforme canadienne bilingue FR/EN en production démontrant les préférences CSS natives, la règle de lecture, la synthèse vocale et la minimisation zéro PII.",
        statusTag: "PREUVE EN PRODUCTION",
        href: "https://www.localmarkethub.ca/",
        linkLabel: "Consulter localmarkethub.ca",
      },
      {
        id: "proof-gym-coga-fr",
        title: "7am-gym-app — Matrice GitHub W3C COGA et pipeline CI/CD",
        description:
          "Dépôt open source documentant les 8 objectifs W3C COGA, les cibles motrices >= 48x48 px ainsi que les emplacements CI/CD axe-core/Playwright et charge cognitive NASA-TLX.",
        statusTag: "DÉPÔT OPEN SOURCE",
        href: "https://github.com/localhubmarket-afk/7am-gym-app",
        linkLabel: "Ouvrir le dépôt GitHub",
      },
      {
        id: "dataset-csv-slot-fr",
        title: "Audit CSV des portails municipaux et formulaires de permis",
        description:
          "Jeu de données structuré relevant les pièges clavier, défaillances de surcouches tierces et erreurs d'attributs de langue sur les portails publics.",
        statusTag: "EMPLACEMENT DONNÉES",
        placeholderLabel: "[PLACEHOLDER: Upload CSV / 60s Captioned Clip]",
      },
      {
        id: "dataset-video-slot-fr",
        title: "Capsule vidéo sous-titrée de 60 s — Lecteur d'écran et contrôles COGA",
        description:
          "Comparaison côte à côte NVDA/VoiceOver et navigation clavier entre un formulaire dense classique et une interface SVO CAN-ASC-3.1:2025.",
        statusTag: "EMPLACEMENT VIDÉO",
        placeholderLabel: "[PLACEHOLDER: Upload CSV / 60s Captioned Clip]",
      },
    ],
  },
  assetPackSection: {
    sectionTitle: "05 / Trousse média éditoriale en un clic",
    archivePath: "/press/francois-forestier-press-kit.zip",
    pendingBadge: "[PENDING ASSET UPLOAD]",
    description:
      "Chemin réservé à /press/francois-forestier-press-kit.zip. Le téléchargement direct demeure désactivé tant que l'archive vérifiée n'est pas déposée dans public/press/ afin d'éviter tout lien brisé 404.",
    contentsList: [
      "Portraits haute définition presse et Web (300 DPI + WebP avec métadonnées IPTC)",
      "Schémas d'architecture vectoriels (SVG / PNG, versions papier et contraste élevé)",
      "Fiche factuelle bilingue FR / EN datée au format PDF",
    ],
    requestLabel: "Demander les visuels presse par courriel",
    requestMailto:
      "mailto:francois@localmarkethub.ca?subject=Demande%20trousse%20m%C3%A9dia%20%E2%80%94%20Fran%C3%A7ois%20Forestier",
  },
  investorGateSection: {
    eyebrow: "CLOISONNEMENT DE GOUVERNANCE COMMERCIALE",
    sectionTitle: "06 / Pour investisseurs et partenaires stratégiques",
    boundaryNotice:
      "Périmètre SaaS commercial uniquement — Couvre exclusivement les activités GovTech B2B/B2G de Local Market Hub.",
    thesisSummary:
      "Local Market Hub répond à une obligation convergente des marchés publics nord-américains et européens : remplacer les tableurs fragmentés et les portails non conformes par une infrastructure canadienne souveraine B2B/B2G de permis et d'exploitation de marchés, calibrée sous les seuils d'attribution directe et conçue selon WCAG 2.2 niveau AA avec résidence des données zéro PII au Canada. La V1 est déployée avec conversion du pipeline pilote Alpha 3.",
    dataRoomItems: [
      "Note exécutive d'une page (Traction commerciale et économie d'attribution directe)",
      "Synthèse du pipeline pilote (municipalités, SDC/BIA et marchés publics)",
      "Trousse EFVP / PIA-in-a-Box municipale préremplie et architecture zéro PII",
      "Synthèse de propriété intellectuelle et référentiel neuro-inclusif",
    ],
    ctaLabel: "Demander l'accès à la Data Room investisseurs",
    ctaMailto:
      "mailto:francois@localmarkethub.ca?subject=Demande%20Data%20Room%20Investisseurs%20%E2%80%94%20Local%20Market%20Hub",
  },
  coverageLogSection: {
    sectionTitle: "07 / Revue de presse et interventions publiques",
    sectionIntro:
      "Registre chronologique des entrevues publiées, tables rondes techniques et allocutions réglementaires.",
    headers: ["Date", "Média / Forum", "Sujet / Axe", "Langue", "Statut"],
    entries: [
      {
        date: "2026-11",
        outlet: "Bureau de presse ouvert",
        topic:
          "Échéances d'accessibilité numérique 2026–2027 (LAPHO, LCA, EAA) et ingénierie W3C COGA",
        language: "FR / EN",
        status: "Disponible sur demande — Registre chronologique actif",
      },
    ],
  },
  contactSection: {
    sectionTitle: "08 / Contact médias direct et engagement de réponse (SLA)",
    emailLabel: "Courriel direct rédaction",
    email: "francois@localmarkethub.ca",
    timeZoneLabel: "Fuseau horaire",
    timeZoneValue: "Heure du Pacifique (PT / UTC-8) — Vancouver, C.-B.",
    languagesLabel: "Langues d'entrevue (presse écrite et audiovisuelle)",
    languagesValue: "Français et anglais (disponibilité le jour même)",
    slaLabel: "Délai de réponse garanti (SLA)",
    slaStatement:
      "Media inquiries answered within 4 business hours; EN/FR print and broadcast interviews available same-day. — Réponse aux demandes médias sous 4 heures ouvrables ; entrevues FR/EN disponibles le jour même.",
  },
};
