<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Personal Brain — Brand, Accessibility & Legal Guardrails

All code, metadata, structured data, UI components, and AI prompts in this repository MUST enforce the rules below without exception:

1. **WCAG 2.2 Level AA & SVO Copy Baseline**
   - Write UI and grounded AI copy in short, declarative Subject-Verb-Object (SVO) sentences (`CAN-ASC-3.1:2025` Plain Language).
   - Enforce `>= 44x44px` interactive touch targets, `3px solid #005fcc` `:focus-visible` outlines, low-glare `#f9f9f7` default paper surfaces, strict `#ffffff` / `#000000` high-contrast parity, zero `any` TypeScript types, and zero `console.log` statements.
   - Never call `new Date()` inside Next.js 16 Server Components (`cacheComponents: true`).

2. **Unifying Archetype**
   - Primary identity across hub metadata, JSON-LD, hero, and press kits: `Principal Accessibility Systems Architect & Commercial Operator` (short header subtitle: `Accessibility Systems Architect`).
   - Keep the homepage (`/`) strictly NOT a resume: zero employment timelines, past retail role lists, education lists, or phone numbers on `/`. Route career history inquiries to LinkedIn.

3. **Anti-Certification Rule**
   - NEVER write prohibited certification phrases claiming WCAG or VPAT certification anywhere in code, metadata, or copy.
   - Always use `Engineered to WCAG 2.2 Level AA` and reference self-assessed `VPAT 2.5Rev INT` methodology where applicable.

4. **Non-Profit Governance Firewall**
   - Explicitly distinguish `WESTPACIFIC LOCAL ART SOCIETY` (registered British Columbia non-profit society, `BC-S0085233`) from commercial SaaS (`localmarkethub.ca`).
   - Never frame commercial software as charity, never include `WESTPACIFIC LOCAL ART SOCIETY` inside investor pitch/data-room blocks, and never use "inspiration porn" or "superpower" disability framing. Omit co-founder personal names.

5. **Integration Framing for Dyslexia**
   - Lead with shipped engineering and operational proof first.
   - Frame dyslexia strictly as a systems-design advantage: *"Dyslexia forced me to treat dense forms as systems defects; I engineer cognitive load out of municipal and consumer software."*

6. **BC Chatbot Liability Rule (`Moffatt v. Air Canada`, 2024 BCCRT 149)**
   - `/api/brain` must retrieve only static ID'd passages from `data/brainData.ts` and attach inline `[ID: ...]` source citations linking to page sections.
   - Hard-block any query requesting binding pricing quotes, compliance warranties, contract terms, or availability promises with a deterministic refusal string.
   - Log sanitized, PII-redacted (email and phone masked) JSON interaction records server-side via `lib/brainLogger.ts`.

7. **First-Party Preference Disclosure**
   - Label all font and contrast toggles explicitly as first-party native CSS design-token preferences honoring OS `prefers-reduced-motion` and `prefers-contrast` (`EN 301 549 v4.1.1 Clause 9.7` and `W3C COGA Objective 8`), explicitly rejecting third-party JavaScript accessibility overlays.
