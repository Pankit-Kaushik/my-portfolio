"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import type { Profile } from "@/lib/types";

const quickLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
];

export default function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative mt-8 px-4 pb-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-brand-indigo/25 bg-gradient-to-br from-brand-indigo/20 via-brand-violet/10 to-brand-sky/15 p-8 text-center shadow-glow sm:p-12"
      >
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-brand-sky/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-brand-violet/20 blur-3xl" aria-hidden />
        <p className="relative font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky">
          Let&apos;s build something great
        </p>
        <h2 className="relative mt-3 font-display text-3xl font-bold text-heading sm:text-4xl">
          Ready to collaborate?
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-base">
          Open to internships, freelance projects, and entrepreneurial collaborations.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-4">
          <MagneticButton href={profile.email} aria-label="Email Jatin Attri">
            Email Me
          </MagneticButton>
          <MagneticButton
            href={profile.linkedin}
            variant="secondary"
            aria-label="Connect on LinkedIn"
          >
            LinkedIn
          </MagneticButton>
        </div>
      </motion.div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 border-t border-brand-indigo/15 pt-12 md:grid-cols-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-heading">{profile.name}</h2>
          <p className="mt-2 text-sm leading-relaxed">{profile.role}</p>
          <p className="mt-4 text-sm leading-relaxed italic opacity-90">
            {profile.careerGoal}
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-sky">
            Quick links
          </h3>
          <ul className="mt-4 space-y-1">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm transition-all duration-300 hover:translate-x-1 hover:text-brand-sky"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-sky">
            Built with
          </h3>
          <p className="mt-4 text-sm leading-relaxed">
            Next.js · TypeScript · Tailwind · Framer Motion · React Three Fiber
          </p>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl text-center text-xs opacity-70">
        © {year} {profile.name}. Crafted with passion for clean code and great UX.
      </p>
    </footer>
  );
}
