import { SKILL_GROUPS } from "../data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-b border-[#1e1e1c] px-6 py-24 sm:px-10 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#1e1e1c] pb-6 sm:flex-row sm:items-end">
        <h2 className="font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
          05 / TECHNICAL SKILLS
        </h2>
        <p className="font-mono text-[11px] text-[#666560]">
          6 CORE ENGINEERING DOMAINS
        </p>
      </div>

      {/* 3-Column Editorial Matrix */}
      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="border-t border-[#22221f] pt-5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-base font-light text-[#eae7e0]">
                {group.category}
              </h3>
              <span className="font-mono text-[11px] text-[#bdd964]">
                {group.index}
              </span>
            </div>

            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-[#9a9891]">
              {group.items.map((skill, idx) => (
                <li key={skill} className="inline-flex items-center gap-3">
                  <span>{skill}</span>
                  {idx < group.items.length - 1 && (
                    <span aria-hidden="true" className="text-[#3a3a36]">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
