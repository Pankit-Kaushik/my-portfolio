"use client";

import { motion } from "framer-motion";
import type { StatItem } from "@/lib/types";

const ease = [0.16, 1, 0.3, 1] as const;

export default function StatsStrip({ stats }: { stats: StatItem[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.5 }}
      className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease }}
          className="glass-card group px-4 py-4 text-center sm:px-5"
        >
          <p className="font-display text-2xl font-bold gradient-text sm:text-3xl">
            {stat.value}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-heading/60">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
