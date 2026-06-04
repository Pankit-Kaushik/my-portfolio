"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";
import { useTheme } from "next-themes";

function FloatingRing({
  radius,
  color,
  speed,
  position,
}: {
  radius: number;
  color: string;
  speed: number;
  position: [number, number, number];
}) {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.7;
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.03, 16, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        metalness={0.9}
        roughness={0.2}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function Scene({ primary, secondary }: { primary: string; secondary: string }) {
  const core = useRef<Mesh>(null);

  useFrame((state) => {
    if (!core.current) return;
    core.current.rotation.y = state.clock.elapsedTime * 0.25;
    core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={1.2} color={primary} />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color={secondary} />
      <FloatingRing radius={1.35} color={primary} speed={0.35} position={[0, 0, 0]} />
      <FloatingRing radius={1.05} color={secondary} speed={-0.45} position={[0, 0, 0.1]} />
      <mesh ref={core}>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color={primary}
          wireframe
          emissive={primary}
          emissiveIntensity={0.3}
        />
      </mesh>
    </>
  );
}

export default function ProfileRings3D() {
  const { resolvedTheme } = useTheme();
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    setEnabled(!reduced && !mobile);
  }, []);

  const primary = resolvedTheme === "light" ? "#6366F1" : "#38BDF8";
  const secondary = resolvedTheme === "light" ? "#8B5CF6" : "#6366F1";

  if (!enabled) return null;

  return (
    <div className="absolute inset-0 -z-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Scene primary={primary} secondary={secondary} />
      </Canvas>
    </div>
  );
}
