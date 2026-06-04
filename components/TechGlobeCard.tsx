"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

function TechGlobeSkeleton() {
  return (
    <div
      className="tech-globe-skeleton flex h-full w-full items-center justify-center"
      aria-hidden
    >
      <div className="relative flex items-center justify-center">
        <div className="tech-globe-spinner" />
        <div className="tech-globe-spinner-orbit absolute h-20 w-20 rounded-full border border-cyan-400/20" />
      </div>
    </div>
  );
}

const TechGlobeCanvas = dynamic(() => import("./TechGlobe"), {
  ssr: false,
  loading: () => <TechGlobeSkeleton />,
});

const ease = [0.16, 1, 0.3, 1] as const;

export default function TechGlobeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease }}
      className="tech-globe-stage group relative h-full w-full"
      aria-label="Interactive 3D tech skill globe. Drag to rotate. Hover skills to highlight."
    >
      <div className="tech-globe-aurora pointer-events-none absolute inset-0" aria-hidden />
      <div className="tech-globe-orb tech-globe-orb--cyan pointer-events-none" aria-hidden />
      <div className="tech-globe-orb tech-globe-orb--violet pointer-events-none" aria-hidden />

      <motion.div
        className="tech-globe-viewport relative h-full w-full cursor-grab transition-all duration-500 ease-out active:cursor-grabbing group-hover:scale-[1.02]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.9, ease }}
      >
        <TechGlobeCanvas />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6, ease }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 text-center font-mono text-[9px] tracking-widest text-slate-500/80 transition-all duration-300 group-hover:text-cyan-400/90 sm:text-[10px]"
      >
        drag · hover
      </motion.p>
    </motion.div>
  );
}
