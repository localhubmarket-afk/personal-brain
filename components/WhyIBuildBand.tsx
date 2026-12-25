import { whyIBuildData } from "@/data/brainData";

export function WhyIBuildBand() {
  return (
    <section
      id="why-i-build"
      aria-labelledby="why-i-build-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)] bg-[var(--surface-stone)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-12">
          <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] mb-2">
            {whyIBuildData.eyebrow}
          </div>

          <h2
            id="why-i-build-heading"
            className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-6"
          >
            {whyIBuildData.heading}
          </h2>

          <div className="text-[1.125rem] text-[var(--text-primary)] leading-[1.6]">
            {whyIBuildData.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* PHASE 2 ASSET SLOT 4/5: Vancouver Farmers' Market Documentary Field Photo (16:10 AVIF/WebP) mounts here once uploaded to public/images/ */}
          {/* PHASE 2 ASSET SLOT 5/5: Spatial Thinking Notebook Desk Sketch (AVIF/WebP) mounts here once uploaded to public/images/ */}
        </div>
      </div>
    </section>
  );
}
