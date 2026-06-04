"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  "aria-label"?: string;
};

export default function MagneticButton({
  href,
  children,
  variant = "primary",
  ...a11y
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    const clamp = (v: number) => Math.max(-15, Math.min(15, v * 0.25));
    setOffset({ x: clamp(x), y: clamp(y) });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const base =
    "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-xl px-7 py-3 font-semibold transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky";

  const variants =
    variant === "primary"
      ? "bg-accent-primary text-white shadow-glow-sm hover:shadow-glow"
      : "border-2 border-brand-indigo/30 bg-transparent text-heading hover:border-brand-sky/50 hover:bg-brand-indigo/10";

  return (
    <motion.div
      style={{ x: offset.x, y: offset.y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      <Link ref={ref} href={href} className={`${base} ${variants}`} {...a11y}>
        {variant === "primary" ? (
          <span
            className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-indigo via-brand-sky to-brand-violet opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          />
        ) : null}
        <span
          className="absolute inset-0 -z-10 scale-100 rounded-xl bg-brand-sky opacity-0 blur-xl transition-all duration-300 group-hover:opacity-40"
          aria-hidden
        />
        <motion.span whileHover={{ scale: 1.04 }} className="relative z-10 flex items-center gap-2">
          {children}
          {variant === "primary" ? (
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          ) : null}
        </motion.span>
      </Link>
    </motion.div>
  );
}
