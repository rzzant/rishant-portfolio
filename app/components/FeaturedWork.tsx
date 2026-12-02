import { PROJECTS, type ProjectItem } from "../data/portfolio";
import ProjectVisual from "./ProjectVisual";

function EditorialProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-6 text-xs font-light uppercase tracking-[0.18em]">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-[#32322e] pb-1 text-[#eae7e0] transition-colors hover:border-[#eae7e0] hover:text-white"
      >
        GitHub ↗
      </a>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-[#bdd964]/70 pb-1 text-[#eae7e0] transition-colors hover:border-[#bdd964] hover:text-white"
        >
          Live Demo ↗
        </a>
      )}
    </div>
  );
}

export default function FeaturedWork() {
  const primaryProject = PROJECTS.find((p) => p.primaryFeatured);
  const secondaryFeatured = PROJECTS.filter(
    (p) => p.featured && !p.primaryFeatured
  );

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-b border-[#1e1e1c] px-6 py-24 sm:px-10 sm:py-28 lg:px-12"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1e1e1c] pb-8 md:flex-row md:items-end">
        <h2 className="inline-flex items-center gap-2.5 font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#bdd964]" aria-hidden="true" />
          <span>01 / SELECTED WORK</span>
        </h2>
        <p className="max-w-md text-xs font-light leading-relaxed text-[#7d7c78]">
          Verified engineering projects across ML uncertainty research, grounded RAG
          systems, distributed simulations, and C++ packet inspection.
        </p>
      </div>

      {/* Primary Spotlight — RetinaGate */}
      {primaryProject && (
        <article
          id={`project-${primaryProject.id}`}
          className="border-b border-[#1e1e1c] py-14 sm:py-16"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-xs text-[#666560]">
                {primaryProject.index}
              </span>
              <h3 className="font-display text-3xl font-light tracking-[0.02em] text-[#eae7e0] sm:text-5xl">
                {primaryProject.title}
              </h3>
            </div>
            <EditorialProjectLinks project={primaryProject} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-light uppercase tracking-[0.2em] text-[#7d7c78]">
            <span className="text-[#c7a96b]">Research Prototype</span>
            <span>·</span>
            <span>{primaryProject.categories.join(" / ")}</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-base font-light leading-relaxed text-[#eae7e0]">
                {primaryProject.tagline}.
              </p>

              <div className="space-y-4 text-sm font-light leading-relaxed text-[#9a9891]">
                <div>
                  <h4 className="mb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#7d7c78]">
                    Problem &amp; Approach
                  </h4>
                  <p>{primaryProject.problemSolution}</p>
                </div>

                <div>
                  <h4 className="mb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#7d7c78]">
                    Engineering Contribution
                  </h4>
                  <p>{primaryProject.contribution}</p>
                </div>
              </div>

              {primaryProject.limitations && (
                <div className="border-l border-[#c7a96b]/50 pl-4">
                  <h4 className="text-[10px] font-light uppercase tracking-[0.22em] text-[#c7a96b]">
                    Research Limitations
                  </h4>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#9a9891]">
                    {primaryProject.limitations}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <ProjectVisual
                type={primaryProject.visualType}
                title={primaryProject.title}
              />

              <div className="space-y-4 border-t border-[#1c1c1a] pt-5">
                <ul className="space-y-2 text-xs font-light text-[#9a9891]">
                  {primaryProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#bdd964]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-[11px] leading-relaxed text-[#666560]">
                  {primaryProject.stack.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Curated Featured Works List */}
      <div className="divide-y divide-[#1e1e1c]">
        {secondaryFeatured.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-12"
          >
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-[#666560]">
                    {project.index}
                  </span>
                  <h3 className="font-display text-2xl font-light tracking-[0.02em] text-[#eae7e0] sm:text-3xl">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-2 text-[11px] font-light uppercase tracking-[0.2em] text-[#7d7c78]">
                  {project.badge} · {project.categories.join(" / ")}
                </p>

                <p className="mt-5 text-sm font-light leading-relaxed text-[#d2cfc7]">
                  {project.problemSolution}
                </p>

                <p className="mt-4 text-xs font-light leading-relaxed text-[#8d8b84]">
                  <span className="uppercase tracking-[0.18em] text-[#7d7c78]">
                    Contribution:{" "}
                  </span>
                  {project.contribution}
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <p className="font-mono text-[11px] leading-relaxed text-[#666560]">
                  {project.stack.join(" · ")}
                </p>
                <EditorialProjectLinks project={project} />
              </div>
            </div>

            <div className="lg:col-span-6 lg:self-center">
              <ProjectVisual type={project.visualType} title={project.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
