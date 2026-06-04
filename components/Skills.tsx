"use client";

import { motion } from "framer-motion";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./SectionHeading";
import type { SkillsGroups } from "@/lib/types";

const ease = [0.16, 1, 0.3, 1] as const;

const ICONS: Record<string, string> = {
  Frontend: "⚡",
  "Backend & DB": "🗄️",
  "AI & Agentic Development": "🤖",
  "Creative & Tools": "🎨",
};

export default function Skills({ groups }: { groups: SkillsGroups }) {
  const entries = Object.entries(groups);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-container"
    >
      <div className="section-divider" aria-hidden />
      <SectionHeading
        id="skills-heading"
        index="03 — Skills"
        title="Skills & Tools"
        subtitle="Technologies I use to design, build, and ship modern web products."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {entries.map(([group, skills], index) => (
          <GlassCard key={group} index={index}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-indigo/20 text-xl">
                {ICONS[group] ?? "✦"}
              </span>
              <h3 className="font-display text-lg font-bold text-heading">{group}</h3>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {skills.map((skill, skillIndex) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: skillIndex * 0.04, duration: 0.4, ease }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex items-center gap-2 rounded-xl border border-brand-indigo/10 bg-brand-indigo/5 px-3 py-2.5 text-sm font-medium text-heading/90 transition-colors duration-300 hover:border-brand-sky/30 hover:bg-brand-sky/10"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-indigo to-brand-sky"
                    aria-hidden
                  />
                  {skill}
                </motion.li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
