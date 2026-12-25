import { verifiableProofItems } from "@/data/brainData";

export function VerifiableProofStrip() {
  return (
    <section
      id="verifiable-proof"
      aria-label="Verifiable operational and deployment proof"
      className="border-b border-[var(--border-card)] bg-[var(--surface-sand)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {verifiableProofItems.map((item) => (
            <div
              key={item.id}
              className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-5"
            >
              <div className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug mb-2">
                {item.metric}
              </div>
              <div className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.55]">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
