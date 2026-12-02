"use client";

import { useState } from "react";
import {
  ARCHIVE_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from "../data/portfolio";

export default function ProjectArchive() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="archive"
      className="mx-auto max-w-6xl border-b border-[#1e1e1c] px-6 py-24 sm:px-10 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#1e1e1c] pb-8 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-xs font-light uppercase tracking-[0.28em] text-[#8d8b84]">
            02 / WORK ARCHIVE
          </h2>
          <p className="mt-3 font-display text-2xl font-light tracking-[0.01em] text-[#eae7e0]">
            All Verified Repositories
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="flex flex-wrap gap-x-4 gap-y-3 lg:flex-nowrap lg:gap-x-5"
        >
          {ARCHIVE_FILTERS.map((filter) => {
            const count =
              filter === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(filter)).length;
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap border-b pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? "border-[#bdd964] text-[#eae7e0]"
                    : "border-transparent text-[#666560] hover:text-[#eae7e0]"
                }`}
              >
                {filter} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[#1a1a18]">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
          >
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#666560]">
                  {project.index}
                </span>
                <h3 className="font-display text-xl font-light text-[#eae7e0]">
                  {project.title}
                </h3>
              </div>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7d7c78]">
                {project.categories.join(" · ")}
              </p>
            </div>

            <div className="space-y-2 lg:col-span-6">
              <p className="text-sm font-light leading-relaxed text-[#9a9891]">
                {project.problemSolution}
              </p>
              <p className="text-xs font-light leading-relaxed text-[#7d7c78]">
                {project.contribution}
              </p>
              <p className="pt-1 font-mono text-[11px] text-[#666560]">
                {project.stack.join(" · ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[11px] font-light uppercase tracking-[0.18em] lg:col-span-2 lg:justify-end">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#2c2c29] pb-0.5 text-[#eae7e0] transition-colors hover:border-[#eae7e0]"
              >
                GitHub ↗
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#eae7e0]/50 pb-0.5 text-[#eae7e0] transition-colors hover:border-[#eae7e0]"
                >
                  Live ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
