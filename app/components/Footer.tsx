import { PROFILE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl border-t border-[#1e1e1c] px-6 py-10 sm:px-10 lg:px-12">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="font-display text-xs font-light tracking-[0.22em] text-[#eae7e0]">
            RS<span className="text-[#bdd964]">.</span>
          </span>
          <span className="text-xs font-light tracking-[0.1em] text-[#666560]">
            {PROFILE.name} · Pune, India
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[11px] font-light uppercase tracking-[0.2em] text-[#666560]">
          <a href="#home" className="transition-colors hover:text-[#eae7e0]">
            Home
          </a>
          <a href="#work" className="transition-colors hover:text-[#eae7e0]">
            Work
          </a>
          <a href="#archive" className="transition-colors hover:text-[#eae7e0]">
            Archive
          </a>
          <a href="#about" className="transition-colors hover:text-[#eae7e0]">
            About
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-[#eae7e0]"
          >
            Experience
          </a>
          <a href="#contact" className="transition-colors hover:text-[#eae7e0]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
