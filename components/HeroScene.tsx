"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";
import { useTheme } from "next-themes";

function AgenticCore({ color }: { color: string }) {
  const mesh = useRef<Mesh>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!mesh.current) return;
    const { x, y } = state.pointer;
    target.current.x += (y * 0.4 - target.current.x) * 0.05;
    target.current.y += (x * 0.4 - target.current.y) * 0.05;
    mesh.current.rotation.x = target.current.x;
    mesh.current.rotation.y = target.current.y;
    mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshPhysicalMaterial
        wireframe
        roughness={0.2}
        metalness={0.8}
        transmission={0.6}
        thickness={0.5}
        color={color}
      />
    </mesh>
  );
}

export default function HeroScene() {
  const { resolvedTheme } = useTheme();
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 640px)").matches;
    setEnabled(!reduced && !mobile);
  }, []);

  const color = resolvedTheme === "light" ? "#6366F1" : "#38BDF8";

  if (!enabled) {
    return (
      <div
        className="flex h-64 w-full items-center justify-center rounded-2xl border border-black/5 bg-white/40 dark:border-white/10 dark:bg-white/5 sm:h-80 lg:h-96"
        aria-hidden
      >
        <div className="h-32 w-32 rounded-full bg-accent-primary opacity-30 blur-3xl" />
      </div>
    );
  }

  return (
    <div className="h-64 w-full sm:h-80 lg:h-96" aria-hidden>
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <AgenticCore color={color} />
      </Canvas>
    </div>
  );
}
