import { PROFILE } from "../data/portfolio";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center border-b border-[#1e1e1c] px-6 py-16 sm:px-10 sm:py-24 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-light uppercase tracking-[0.26em] text-[#7d7c78]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#bdd964]" aria-hidden="true" />
            <span>Backend Systems · AI Applications</span>
          </p>

          <h1 className="mt-7 font-display text-[clamp(3.15rem,9vw,6.75rem)] font-extralight uppercase leading-[0.92] tracking-[0.04em] text-[#eae7e0]">
            <span className="block">RISHANT</span>
            <span className="block">SINGH</span>
          </h1>

          <p className="mt-7 text-xs font-light uppercase tracking-[0.32em] text-[#9a9891] sm:text-sm">
            SOFTWARE ENGINEER
          </p>

          <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-[#9a9891] sm:text-base">
            Building practical backend services, retrieval-grounded AI systems,
            and systems software. B.Tech Computer Science &amp; Engineering at{" "}
            <span className="text-[#eae7e0]">MIT World Peace University, Pune</span>{" "}
            (expected 2027).
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-xs font-light tracking-[0.12em] text-[#8d8b84]">
            <a
              href="#work"
              className="border-b border-[#bdd964] pb-1 uppercase tracking-[0.2em] text-[#eae7e0] transition-colors hover:text-white"
            >
              View My Work
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="border-b border-[#2a2a27] pb-1 transition-colors hover:border-[#eae7e0] hover:text-[#eae7e0]"
            >
              {PROFILE.email}
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#2a2a27] pb-1 uppercase tracking-[0.18em] transition-colors hover:border-[#eae7e0] hover:text-[#eae7e0]"
            >
              GitHub
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#2a2a27] pb-1 uppercase tracking-[0.18em] transition-colors hover:border-[#eae7e0] hover:text-[#eae7e0]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
