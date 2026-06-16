"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s!));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-indigo focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary"
        className={`nav-pill mx-auto flex max-w-5xl items-center justify-between px-4 transition-all duration-300 ease-out ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <Link
          href="#hero"
          className="group flex items-center gap-2 font-display text-lg font-bold text-heading"
          aria-label="Pankit Kaushik home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary text-sm text-white shadow-glow-sm transition-transform duration-300 group-hover:scale-105">
            PK
          </span>
          <span className="hidden sm:inline gradient-text">Pankit</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                label={link.label}
                active={active === link.href}
              />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className="hidden rounded-xl bg-accent-primary px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:scale-105 sm:inline-flex"
          >
            Hire Me
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-brand-indigo/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-heading text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {open ? (
        <motion.ul
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="nav-pill mx-auto mt-2 max-w-5xl space-y-1 px-4 py-3 md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center rounded-lg px-3 font-medium transition-all duration-300 ${
                  active === link.href
                    ? "bg-brand-indigo/20 text-brand-sky"
                    : "text-heading hover:bg-brand-indigo/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </motion.ul>
      ) : null}
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      style={{ x: offset.x, y: offset.y }}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        setOffset({
          x: Math.max(-6, Math.min(6, x * 0.12)),
          y: Math.max(-6, Math.min(6, y * 0.12)),
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <Link
        href={href}
        className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
          active
            ? "text-brand-sky"
            : "text-heading/80 hover:text-heading"
        }`}
      >
        {active ? (
          <motion.span
            layoutId="nav-active"
            className="absolute inset-0 rounded-lg bg-brand-indigo/15"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        ) : null}
        <span className="relative z-10">{label}</span>
      </Link>
    </motion.div>
  );
}
