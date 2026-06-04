"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import type { ProjectItem } from "@/lib/types";

const CATEGORIES = ["All", "Full Stack", "AI & Tools", "Next.js/Frontend"] as const;

export default function Projects({ items }: { items: ProjectItem[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return items;
    return items.filter((p) => p.category === active);
  }, [active, items]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-container"
    >
      <div className="section-divider" aria-hidden />
      <SectionHeading
        id="projects-heading"
        index="02 — Projects"
        title="Featured Work"
        subtitle="Selected work across full-stack, AI tooling, and Next.js frontends."
      />

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-12 flex flex-wrap justify-center gap-2"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={`relative min-h-12 overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky ${
              active === cat
                ? "bg-accent-primary text-white shadow-glow-sm scale-105"
                : "glass-card text-heading hover:scale-[1.02]"
            }`}
          >
            {active === cat ? (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 bg-accent-primary"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            ) : null}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
