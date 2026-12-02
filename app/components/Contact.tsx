import { PROFILE } from "../data/portfolio";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="border-b border-[#1e1e1c] pb-6">
        <h2 className="font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
          06 / CONTACT
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-display text-3xl font-extralight leading-snug tracking-[0.01em] text-[#eae7e0] sm:text-4xl">
            Open to software engineering internships, backend/AI roles, and
            technical conversations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-8">
            <a
              href={`mailto:${PROFILE.email}`}
              className="border-b border-[#bdd964] pb-1 text-sm font-light tracking-[0.04em] text-[#eae7e0] transition-colors hover:text-white"
            >
              {PROFILE.email}
            </a>
            <CopyEmailButton email={PROFILE.email} />
          </div>
        </div>

        <div className="space-y-4 lg:col-start-9 lg:col-span-4">
          <div className="border-b border-[#1a1a18] pb-3">
            <span className="block text-[10px] font-light uppercase tracking-[0.22em] text-[#7d7c78]">
              GitHub
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-light text-[#eae7e0] transition-colors hover:text-white"
            >
              github.com/rzzant ↗
            </a>
          </div>

          <div className="border-b border-[#1a1a18] pb-3">
            <span className="block text-[10px] font-light uppercase tracking-[0.22em] text-[#7d7c78]">
              LinkedIn
            </span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-light text-[#eae7e0] transition-colors hover:text-white"
            >
              /in/rishant-singh-184923206 ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
