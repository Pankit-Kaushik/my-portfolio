"use client";

import { motion } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  index?: number;
  as?: "div" | "article";
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function GlassCard({
  children,
  className = "",
  index = 0,
  as = "div",
}: GlassCardProps) {
  const Component = motion[as];
  const xOffset = index % 2 === 0 ? -48 : 48;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mouse-x", `${x}%`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <Component
      initial={{ opacity: 0, x: xOffset, y: 28 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.65, ease }}
      whileHover={{ y: -4 }}
      onMouseMove={onMove}
      className={`spotlight-card glass-card p-6 ${className}`}
    >
      {children}
    </Component>
  );
}
