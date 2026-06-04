"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { ProjectItem } from "@/lib/types";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const reset = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  const content = (
    <div className="glass-card flex h-full flex-col p-6 transition-all duration-300 ease-out">
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary text-lg font-bold text-white shadow-glow-sm">
          {project.title.charAt(0)}
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {project.live ? (
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
              ● Live
            </span>
          ) : null}
          {project.highlight ? (
            <span className="rounded-full bg-accent-warm px-3 py-1 text-xs font-bold text-canvas-darker">
              {project.highlight}
            </span>
          ) : null}
        </div>
      </div>

      <span className="w-fit rounded-lg bg-brand-indigo/15 px-2.5 py-1 text-xs font-medium text-brand-sky">
        {project.category}
      </span>

      <h3 className="mt-3 font-display text-xl font-bold text-heading">
        {project.title}
      </h3>
      {project.description ? (
        <p className="mt-2 flex-1 text-sm leading-relaxed">{project.description}</p>
      ) : (
        <div className="flex-1" />
      )}
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-md border border-brand-indigo/15 bg-brand-indigo/5 px-2.5 py-1 text-xs font-medium text-heading/80"
          >
            {t}
          </li>
        ))}
      </ul>
      {project.href ? (
        <motion.p
          className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-sky"
          whileHover={{ x: 4 }}
        >
          View live site
          <span aria-hidden>→</span>
        </motion.p>
      ) : null}
    </div>
  );

  const wrapperClass =
    "running-border block h-full rounded-2xl transition-transform duration-300 ease-out";

  const inner = (
    <div ref={cardRef} onMouseMove={handleMove} onMouseLeave={reset} className="h-full">
      {content}
    </div>
  );

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open project: ${project.title}`}
        className={wrapperClass}
      >
        {inner}
      </a>
    );
  }

  return <div className={wrapperClass}>{inner}</div>;
}
