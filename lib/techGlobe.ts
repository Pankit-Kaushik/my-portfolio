export const TECH_GLOBE_SKILLS = [
  "Next.js",
  "React.js",
  "Node.js",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "Google AI Studio",
  "Cursor",
  "Claude Code",
  "Vercel v0",
  "Git",
  "GitHub",
] as const;

export type TechGlobeSkill = (typeof TECH_GLOBE_SKILLS)[number];

export const TECH_GLOBE_FONT =
  "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.18/files/inter-latin-700-normal.woff";

export const COLORS = {
  muted: "#94A3B8",
  cyan: "#00F2FE",
  violet: "#7F00FF",
  particle: "#00F2FE",
} as const;

/**
 * Fibonacci (golden-angle) sphere — evenly distributes N points on a sphere
 * without polar clumping. y ∈ [-1, 1], θ advances by golden angle each step.
 */
export function fibonacciSpherePoints(
  count: number,
  radius: number
): [number, number, number][] {
  if (count < 1) return [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: [number, number, number][] = [];

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const y = 1 - 2 * t;
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * ringRadius;
    const z = Math.sin(theta) * ringRadius;
    points.push([x * radius, y * radius, z * radius]);
  }

  return points;
}

export function fibonacciSpherePositionsFloat32(
  count: number,
  radius: number
): Float32Array {
  const pts = fibonacciSpherePoints(count, radius);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = pts[i][0];
    arr[i * 3 + 1] = pts[i][1];
    arr[i * 3 + 2] = pts[i][2];
  }
  return arr;
}
