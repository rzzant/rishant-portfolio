import { PROFILE } from "../data/portfolio";

const PILLARS = [
  {
    title: "Backend Architecture",
    detail:
      "REST API contracts, PostgreSQL/MongoDB modeling, RBAC/JWT auth, and transactional reliability.",
  },
  {
    title: "Grounded AI",
    detail:
      "RAG indexing with traceable citations and uncertainty-aware ML models that abstain when uncertain.",
  },
  {
    title: "Systems Rigor",
    detail:
      "Concurrency, 5-tuple flow tracking, idempotent claims, and reproducible builds from C++17 to Docker.",
  },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-b border-[#1e1e1c] px-6 py-24 sm:px-10 sm:py-28 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Section Heading + Education Ledger */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
            03 / ABOUT
          </h2>
          <p className="mt-4 font-display text-2xl font-extralight leading-snug text-[#eae7e0] sm:text-3xl">
            Engineering systems built around clarity and restraint.
          </p>

          <dl className="mt-10 space-y-5 border-t border-[#1e1e1c] pt-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#181816] pb-3">
              <dt className="text-[10px] font-light uppercase tracking-[0.2em] text-[#7d7c78]">
                Institution
              </dt>
              <dd className="text-right text-xs font-light text-[#eae7e0]">
                {PROFILE.education.institution}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-[#181816] pb-3">
              <dt className="text-[10px] font-light uppercase tracking-[0.2em] text-[#7d7c78]">
                Degree
              </dt>
              <dd className="text-right text-xs font-light text-[#9a9891]">
                {PROFILE.education.degree}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[10px] font-light uppercase tracking-[0.2em] text-[#7d7c78]">
                Graduation
              </dt>
              <dd className="font-mono text-xs text-[#bdd964]">
                {PROFILE.education.graduation}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Narrative + Engineering Pillars */}
        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-5">
            <p className="text-base font-light leading-relaxed text-[#eae7e0] sm:text-lg">
              I&apos;m a Computer Science &amp; Engineering undergraduate focused
              on backend services, retrieval-grounded AI applications, and
              practical software systems.
            </p>
            <p className="text-sm font-light leading-relaxed text-[#9a9891] sm:text-base">
              Across internship and independent work, I prefer starting from the
              underlying architecture—explicit failure modes, validated APIs,
              deterministic data flows, and reproducible verification—rather than
              surface complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#1e1e1c] pt-8 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-[11px] font-light uppercase tracking-[0.18em] text-[#eae7e0]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-[#8d8b84]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
