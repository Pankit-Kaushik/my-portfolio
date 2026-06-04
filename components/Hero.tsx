"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import StatsStrip from "./StatsStrip";
import TechMarquee from "./TechMarquee";
import type { Profile, StatItem } from "@/lib/types";

const HeroProfile3D = dynamic(() => import("./HeroProfile3D"), {
  ssr: false,
  loading: () => (
    <div
      className="tech-globe-hero-skeleton mx-auto flex aspect-square w-full max-w-[min(100%,320px)] items-center justify-center sm:max-w-[380px] lg:max-w-[440px]"
      aria-hidden
    >
      <div className="tech-globe-spinner" />
    </div>
  ),
});

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero({
  data,
  stats,
}: {
  data: Profile;
  stats: StatItem[];
}) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <section
      id="hero"
      className="relative overflow-x-hidden px-4 pb-8 pt-28 sm:px-6"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1"
          >
            {data.availability ? (
              <motion.div variants={item} className="mb-6">
                <span className="badge-pulse">{data.availability}</span>
              </motion.div>
            ) : null}

            <motion.p
              variants={item}
              className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky"
            >
              Portfolio · 2026
            </motion.p>

            <motion.h1
              variants={item}
              className="font-display mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              <span className="text-heading">Hi, I&apos;m </span>
              <span className="shimmer-text block sm:inline">{data.name}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 font-display text-lg font-semibold gradient-text sm:text-xl"
            >
              {data.role}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            >
              {data.summary}
            </motion.p>

            {data.techStack?.length ? (
              <motion.div
                variants={item}
                className="mt-6 flex flex-wrap gap-2"
              >
                {data.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-brand-indigo/20 bg-brand-indigo/10 px-3 py-1.5 text-xs font-medium text-heading transition-all duration-300 hover:border-brand-sky/40 hover:bg-brand-sky/10"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            ) : null}

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton href="#projects" aria-label="View my work">
                View My Work
              </MagneticButton>
              <MagneticButton
                href="#contact"
                variant="secondary"
                aria-label="Contact me"
              >
                Contact Me
              </MagneticButton>
              <div className="flex gap-2">
                <SocialLink
                  href={data.linkedin}
                  label="LinkedIn profile"
                  external
                >
                  <LinkedInIcon />
                </SocialLink>
                <SocialLink href={data.email} label="Send email">
                  <EmailIcon />
                </SocialLink>
              </div>
            </motion.div>

            <StatsStrip stats={stats} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.15 }}
            className="relative order-1 flex justify-center overflow-visible lg:order-2 lg:justify-end"
          >
            <div
              className="absolute -inset-8 rounded-full bg-accent-primary opacity-15 blur-3xl"
              aria-hidden
            />
            <HeroProfile3D />
          </motion.div>
        </div>

        <TechMarquee />
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
  external,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-label={label}
      className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-brand-indigo/20 bg-brand-indigo/10 text-heading transition-all duration-300 ease-out hover:scale-110 hover:border-brand-sky/50 hover:bg-brand-sky/15 hover:shadow-glow-sm"
    >
      {children}
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 6h16v12H4z" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}
