"use client";

export default function GradientMesh() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      <div
        className="absolute -left-32 top-1/4 h-96 w-96 rounded-full blur-[100px] animate-float"
        style={{ background: "var(--orb-1)" }}
      />
      <div
        className="absolute -right-24 top-1/3 h-80 w-80 rounded-full blur-[90px] animate-float-delayed"
        style={{ background: "var(--orb-2)" }}
      />
      <div
        className="absolute bottom-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-[80px] animate-pulse-soft"
        style={{ background: "var(--orb-3)" }}
      />
    </div>
  );
}
