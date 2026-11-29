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

export const metadata: Metadata = {
  title: "François Forestier — Systems Architect | WCAG 2.2, AI & Spatial Systems",
  description:
    "Visual Personal Brain systems portfolio of François Forestier (Vancouver, BC). Opening the economy for people with disabilities through WCAG 2.2 Level AA architecture, dyslexic systems thinking, and AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${atkinsonHyperlegible.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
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
