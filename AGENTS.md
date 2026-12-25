<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Personal Brain — Brand, Accessibility & Legal Guardrails

All code, metadata, structured data, UI components, and AI prompts in this repository MUST enforce the rules below without exception:

1. **Warm Editorial Palette, Typography & WCAG 2.2 Level AA/AAA Baseline**
   - Load `Source_Serif_4` (`H1` and `H2` display headings), `Lexend` (`1.125rem` / `18px` minimum body text, `1.6` default line-height, `65ch` max prose measure, strict left alignment, zero italics on body copy), and `Geist_Mono` (strictly confined to colophon metadata and collapsed `<details>` technical drawers) via `next/font/google`.
   - Apply Warm Editorial tokens: Warm Paper `#FAF8F4`, Warm Sand `#F2EFE9`, Warm Stone `#EAE4DA`, `1px` Warm Umber Gray `#767066` borders, Warm Charcoal `#1C1B19` ink (`16.23:1` AAA), Warm Slate `#54504A` secondary ink (`7.55:1` AAA), Refined Editorial Cobalt `#145199` (`7.42:1` AAA links/CTAs and `3px solid #145199` `:focus-visible` outlines), Deep Pacific Pine `#1B5E44` (`7.25:1` AAA sovereignty/compliance tags), and Warm Terracotta `#9E3B1F` (`6.39:1` AA eyebrows), plus strict `#ffffff` / `#000000` High-Contrast parity.
   - Enforce `>= 44x44px` interactive touch targets, `CAN-ASC-3.1:2025` plain-language active-voice sentences (zero exclamation marks), zero `any` TypeScript types, zero `console.log` statements, and zero `new Date()` calls inside Next.js 16 Server Components (`cacheComponents: true`).

2. **Economic Access Positioning, Non-Resume Hub & Jargon Triage**
   - Lead on `/` with plain-language commercial and civic outcomes backed by `"commercial and field operations"` experience (never use `"retail and B2B operations"`, employment timelines, past retail role lists, education lists, phone numbers, `For Employers` cards, or unapproved award claims such as NVBC).
   - Keep the 12-node SVG Spatial System Map on the dedicated static `/map` route rather than `/`.
   - Collapse statutory and technical acronyms (`WCAG 2.2 AA`, `W3C COGA`, `VPAT 2.5Rev INT`, `FOIPPA/MFIPPA`, `CRA RC4049`, `NFPA 96`) into native `<details>` `"Technical & Compliance Proof"` drawers on each project card.
   - Keep `https://www.linkedin.com/in/francois-f` strictly as a neutral `LinkedIn` link in `SiteFooter.tsx` and inside the `Person` JSON-LD `sameAs` array.

3. **Deferred Documentary Photography Rule**
   - Never render empty photo frames, broken `<img>` tags, stock photography, or AI-generated headshots. Maintain a clean typography-led layout and mark the 5 planned `AVIF`/`WebP` documentary mount points solely with `{/* PHASE 2 ASSET SLOT */}` code comments until real assets exist in `public/images/`.

4. **Anti-Certification Rule & Two-Layer WCAG Label**
   - NEVER write `"Certified"` (`"WCAG Certified"`, `"VPAT Certified"`, etc.) anywhere in code, metadata, or copy.
   - Use the short two-layer WCAG label (`WCAG 2.2 AA — Self-Assessed (Nov 2026)` + `Accessibility report` link) alongside `Engineered to WCAG 2.2 Level AA` and self-assessed `VPAT 2.5Rev INT` methodology inside technical drawers.

5. **Non-Profit Governance Firewall**
   - Explicitly distinguish `WESTPACIFIC LOCAL ART SOCIETY` (registered British Columbia non-profit society, `BC-S0085233`) from commercial SaaS (`localmarkethub.ca`).
   - Never frame commercial software as charity, never include `WESTPACIFIC LOCAL ART SOCIETY` inside investor pitch/data-room blocks, and never use "inspiration porn" or "superpower" disability framing. Omit co-founder personal names.

6. **3-Beat Operational Origin & Dyslexia Diagnostic Framing**
   - Confine personal narrative on `/` to the ~120-word `"Why I Build This"` band (`Warm Stone #EAE4DA`), including the verified anchor `"My grandfather farmed with dyslexia, and I am dyslexic too."` Frame dyslexia strictly as a real-world usability diagnostic: when a capable operator gets stuck on a form, the form is broken.

7. **BC Chatbot Liability Rule (`Moffatt v. Air Canada`, 2024 BCCRT 149)**
   - `/api/brain` (`gemini-4-hydrogen`, lowest `ThinkingLevel`) must retrieve only static ID'd passages from `data/brainData.ts` and attach inline `[ID: ...]` source citations linking to page sections.
   - Hard-block any query requesting binding pricing quotes, compliance warranties, contract terms, or availability promises with a deterministic refusal string, and log PII-redacted (email and phone masked) JSON interaction records via `lib/brainLogger.ts`.

8. **First-Party Preference Disclosure**
   - Keep `Expanded Spacing` (`data-spacing="expanded"`, WCAG 1.4.12 benchmarks: `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `line-height: 1.65`, paragraph spacing `2em`) and `High Contrast` toggles in `HeaderBar.tsx` (desktop-only sticky `md:sticky md:top-0`; zero `"Dyslexic Font"` toggle), disclosed as first-party native CSS design-token preferences honoring OS `prefers-reduced-motion` and `prefers-contrast` (`EN 301 549 v4.1.1 Clause 9.7` and `W3C COGA Objective 8`), explicitly rejecting third-party JavaScript overlays.
