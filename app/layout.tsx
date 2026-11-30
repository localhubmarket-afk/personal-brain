import type { Metadata } from "next";
import { Inter, Atkinson_Hyperlegible, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  variable: "--font-dyslexic",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://francoisforestier.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "François Forestier — Principal Accessibility Systems Architect & Commercial Operator",
    template: "%s | François Forestier",
  },
  description:
    "Signal-firewalled systems hub of François Forestier (Vancouver, BC). Principal Accessibility Systems Architect & Commercial Operator building systems engineered to WCAG 2.2 Level AA, W3C COGA, and zero-PII AI.",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL.replace(/\/$/, "")}/#person`,
  url: SITE_URL,
  name: "François Forestier",
  jobTitle:
    "Principal Accessibility Systems Architect & Commercial Operator",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  knowsLanguage: ["en", "fr"],
  knowsAbout: [
    "WCAG 2.2 Level AA",
    "Cognitive Accessibility (W3C COGA)",
    "CAN-ASC-3.1:2025 Plain Language",
    "EN 301 549 v4.1.1",
    "Municipal GovTech Systems",
  ],
  sameAs: [
    "https://www.linkedin.com/in/francois-f",
    "https://github.com/localhubmarket-afk",
    "https://www.localmarkethub.ca/",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${atkinsonHyperlegible.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:px-4 focus:py-2 focus:font-semibold focus:bg-[var(--surface-elevated)] focus:text-[var(--text-primary)] focus:border-2 focus:border-[var(--accent-focus)]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
