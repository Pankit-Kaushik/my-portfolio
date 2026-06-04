"use client";

import GlassCard from "./ui/GlassCard";
import SectionHeading from "./SectionHeading";
import type { ExperienceItem } from "@/lib/types";

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-container"
    >
      <div className="section-divider" aria-hidden />
      <SectionHeading
        id="experience-heading"
        index="01 — Experience"
        title="Work Experience"
        subtitle="Building production-ready web experiences and mentoring peers."
      />
      <ol className="relative space-y-10 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-gradient-to-b before:from-brand-indigo before:via-brand-sky before:to-brand-violet md:before:left-1/2 md:before:-translate-x-px">
        {items.map((item, index) => (
          <li
            key={`${item.company}-${item.period}`}
            className={`relative md:w-[calc(50%-1rem)] ${
              index % 2 === 0 ? "md:mr-auto md:pr-8 md:text-right" : "md:ml-auto md:pl-8"
            }`}
          >
            <span
              className="absolute left-4 top-10 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-brand-sky bg-canvas-dark ring-4 ring-brand-indigo/20 md:left-1/2 dark:bg-canvas-dark"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-sky" />
            </span>
            <div className={index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}>
              <GlassCard as="article" index={index} className="ml-10 md:ml-0">
                <p className="inline-block rounded-lg bg-brand-indigo/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky">
                  {item.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1 font-medium text-brand-violet">{item.company}</p>
                <ul className="mt-5 space-y-3 text-left md:text-inherit">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-indigo to-brand-sky"
                        aria-hidden
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
