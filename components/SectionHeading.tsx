"use client";

import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  subtitle?: string;
  index?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function SectionHeading({ id, title, subtitle, index }: Props) {
  return (
    <motion.header
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease }}
      className="mb-12 text-center md:mb-14"
    >
      {index ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full border border-brand-indigo/30 bg-brand-indigo/10 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.25em] text-brand-sky"
        >
          {index}
        </motion.span>
      ) : null}
      <h2 className="font-display text-3xl font-bold text-heading md:text-4xl lg:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-primary" aria-hidden />
      {subtitle ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.header>
  );
}
