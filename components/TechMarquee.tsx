"use client";

const TECH = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "AI Tools",
  "Vercel",
];

export default function TechMarquee() {
  const items = [...TECH, ...TECH];

  return (
    <div
      className="relative mt-10 overflow-hidden border-y border-black/5 py-4 dark:border-white/10"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-canvas-light to-transparent dark:from-canvas-dark" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-canvas-light to-transparent dark:from-canvas-dark" />
      <div className="flex w-max animate-marquee gap-8">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="whitespace-nowrap text-sm font-medium text-heading/50 transition-colors hover:text-brand-sky"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
