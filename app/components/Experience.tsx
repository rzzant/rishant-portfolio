import { EXPERIENCE } from "../data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-b border-[#1e1e1c] px-6 py-24 sm:px-10 lg:px-12"
    >
      <div className="border-b border-[#1e1e1c] pb-6">
        <h2 className="font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
          04 / EXPERIENCE
        </h2>
      </div>

      {/* Vertical Timeline Layout */}
      <div className="mt-12 border-l border-[#1e1e1c] pl-6 sm:pl-10">
        {EXPERIENCE.map((item) => (
          <article key={`${item.company}-${item.period}`} className="relative pb-4">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[29px] h-2 w-2 rounded-full bg-[#bdd964] sm:-left-[45px]"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-[#bdd964]">{item.period}</p>
                <h3 className="mt-2 font-display text-2xl font-light text-[#eae7e0]">
                  {item.company}
                </h3>
                <p className="mt-1 text-xs font-light uppercase tracking-[0.18em] text-[#8d8b84]">
                  {item.role}
                </p>
              </div>

              <div className="space-y-5 lg:col-span-8">
                <ul className="space-y-3.5 text-sm font-light leading-relaxed text-[#9a9891]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#666560]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="border-t border-[#181816] pt-4 font-mono text-[11px] text-[#666560]">
                  {item.stack.join(" · ")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
