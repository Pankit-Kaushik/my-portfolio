"use client";

import { motion } from "framer-motion";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./SectionHeading";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Achievements({
  highlights,
  certifications,
}: {
  highlights: string[];
  certifications: string[];
}) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-container"
    >
      <div className="section-divider" aria-hidden />
      <SectionHeading
        id="achievements-heading"
        index="04 — Recognition"
        title="Achievements & Certifications"
        subtitle="Creative awards and industry recognitions."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard index={0} as="article">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-heading">
            <span className="text-2xl" aria-hidden>
              🏆
            </span>
            Highlights
          </h3>
          <ul className="mt-5 space-y-4">
            {highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                whileHover={{ scale: 1.01 }}
                className="rounded-xl border border-brand-violet/25 bg-gradient-to-r from-brand-indigo/15 to-brand-violet/10 px-4 py-4 text-sm font-semibold text-heading"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard index={1} as="article">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-heading">
            <span className="text-2xl" aria-hidden>
              📜
            </span>
            Certifications
          </h3>
          <ul className="mt-5 space-y-3">
            {certifications.map((cert, i) => (
              <motion.li
                key={cert}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="flex gap-3 rounded-lg border border-transparent px-2 py-2 text-sm leading-relaxed transition-all duration-300 hover:border-brand-indigo/20 hover:bg-brand-indigo/5"
              >
                <span
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-sky"
                  aria-hidden
                />
                {cert}
              </motion.li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}
