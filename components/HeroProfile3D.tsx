"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import {
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const TechGlobeCard = dynamic(() => import("./TechGlobeCard"), {
  ssr: false,
  loading: () => (
    <div className="tech-globe-hero-skeleton flex aspect-square w-full items-center justify-center">
      <div className="tech-globe-spinner" />
    </div>
  ),
});

const FLOAT_BADGES = [
  { label: "Full Stack", style: "top-[8%] left-0 sm:left-2", delay: 0 },
  { label: "Next.js", style: "top-[38%] -right-1 sm:right-0", delay: 0.12 },
  { label: "AI Dev", style: "bottom-[18%] left-0 sm:left-2", delay: 0.24 },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export default function HeroProfile3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tiltEnabled, setTiltEnabled] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setTiltEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!tiltEnabled) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      x.set((e.clientX - rect.left) / rect.width - 0.5);
      y.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [tiltEnabled, x, y]
  );

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <div
      ref={containerRef}
      className="tech-globe-hero-wrap relative mx-auto w-full max-w-[min(100%,320px)] sm:max-w-[380px] lg:max-w-[440px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-indigo/20 blur-[72px] transition-all duration-700"
        aria-hidden
      />

      <motion.div
        className="tech-globe-hero relative aspect-square w-full transition-all duration-500"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.1 }}
      >
        {FLOAT_BADGES.map((badge) => (
          <motion.span
            key={badge.label}
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5 + badge.delay, duration: 0.65, ease }}
            whileHover={{ scale: 1.08 }}
            className={`absolute ${badge.style} z-20 rounded-full border border-cyan-400/25 bg-slate-950/50 px-3 py-1.5 text-xs font-bold text-heading shadow-[0_0_20px_rgba(0,242,254,0.2)] backdrop-blur-md transition-all duration-300 hover:border-violet-500/40 hover:shadow-[0_0_24px_rgba(127,0,255,0.35)]`}
          >
            {badge.label}
          </motion.span>
        ))}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-full w-full transition-all duration-500"
        >
          <TechGlobeCard />
        </motion.div>
      </motion.div>
    </div>
  );
}
