"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Float, OrbitControls, Text } from "@react-three/drei";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import * as THREE from "three";
import {
  COLORS,
  TECH_GLOBE_FONT,
  TECH_GLOBE_SKILLS,
  fibonacciSpherePoints,
  fibonacciSpherePositionsFloat32,
} from "@/lib/techGlobe";

const IDLE_ROT_Y = 0.18;
const IDLE_ROT_X = 0.06;
const HOVER_SCALE = 1.35;
const SCALE_LERP = 12;
const COLOR_LERP = 8;
const INTRO_DURATION = 1.4;

type SkillNodeProps = {
  label: string;
  position: [number, number, number];
  fontSize: number;
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  introRef: MutableRefObject<number>;
};

function SkillNode({
  label,
  position,
  fontSize,
  index,
  hoveredIndex,
  setHoveredIndex,
  introRef,
}: SkillNodeProps) {
  const textRef = useRef<THREE.Mesh>(null);
  const scaleRef = useRef(0);
  const colorRef = useRef(new THREE.Color(COLORS.muted));
  const isHovered = hoveredIndex === index;
  const stagger = index / TECH_GLOBE_SKILLS.length;

  useFrame((_, delta) => {
    const hoverTarget = isHovered ? HOVER_SCALE : 1;
    const introTarget = introRef.current > stagger ? 1 : 0;
    const introScale = THREE.MathUtils.smoothstep(introTarget, 0, 1);
    const target = hoverTarget * introScale;

    scaleRef.current = THREE.MathUtils.lerp(
      scaleRef.current,
      target,
      Math.min(1, delta * SCALE_LERP)
    );
    if (textRef.current) {
      textRef.current.scale.setScalar(Math.max(0.001, scaleRef.current));
    }

    const targetColor = new THREE.Color(
      isHovered ? (index % 2 === 0 ? COLORS.cyan : COLORS.violet) : COLORS.muted
    );
    colorRef.current.lerp(targetColor, Math.min(1, delta * COLOR_LERP));
    const mat = textRef.current?.material;
    if (mat && "color" in mat && mat.color instanceof THREE.Color) {
      mat.color.copy(colorRef.current);
    }
  });

  return (
    <Billboard position={position} follow>
      <Text
        ref={textRef}
        font={TECH_GLOBE_FONT}
        fontSize={fontSize}
        color={COLORS.muted}
        anchorX="center"
        anchorY="middle"
        maxWidth={fontSize * 7}
        textAlign="center"
        outlineWidth={isHovered ? 0.02 : 0.01}
        outlineColor={isHovered ? COLORS.cyan : "#020617"}
        outlineOpacity={0.85}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredIndex(index);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredIndex(null);
          document.body.style.cursor = "";
        }}
      >
        {label}
      </Text>
    </Billboard>
  );
}

function ParticleShell({
  count,
  radius,
  particleSize,
}: {
  count: number;
  radius: number;
  particleSize: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(
    () => fibonacciSpherePositionsFloat32(count, radius),
    [count, radius]
  );
  const breath = useRef(1);

  useFrame((state, delta) => {
    if (!ref.current) return;
    breath.current = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
    ref.current.scale.setScalar(breath.current);
    ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={particleSize}
        color={COLORS.particle}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CoreGlow({ radius }: { radius: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.06;
    ref.current.scale.setScalar(pulse);
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    ref.current.rotation.x = state.clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[radius * 0.22, 1]} />
      <meshStandardMaterial
        color={COLORS.cyan}
        emissive={COLORS.cyan}
        emissiveIntensity={0.9}
        wireframe
        transparent
        opacity={0.35}
        toneMapped={false}
      />
    </mesh>
  );
}

function OrbitalRings({ radius }: { radius: number }) {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringA.current) {
      ringA.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.15;
      ringA.current.rotation.z += delta * 0.25;
    }
    if (ringB.current) {
      ringB.current.rotation.y = t * 0.35;
      ringB.current.rotation.x = 0.6 + Math.cos(t * 0.4) * 0.2;
    }
    if (ringC.current) {
      ringC.current.rotation.z += delta * -0.18;
      ringC.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.1;
    }
  });

  return (
    <>
      <mesh ref={ringA}>
        <torusGeometry args={[radius * 1.05, 0.008, 8, 120]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[radius * 0.88, 0.006, 8, 96]} />
        <meshBasicMaterial color={COLORS.violet} transparent opacity={0.28} />
      </mesh>
      <mesh ref={ringC}>
        <torusGeometry args={[radius * 1.2, 0.004, 6, 80]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.15} />
      </mesh>
    </>
  );
}

function GlobeScene({ isMobile }: { isMobile: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const draggingRef = useRef(false);
  const introStart = useRef<number | null>(null);
  const introRef = useRef(0);

  const skillRadius = isMobile ? 1.6 : 2.1;
  const fontSize = isMobile ? 0.12 : 0.15;
  const particleCount = isMobile ? 280 : 640;
  const shellRadius = skillRadius * 1.2;

  const skillPositions = useMemo(
    () => fibonacciSpherePoints(TECH_GLOBE_SKILLS.length, skillRadius),
    [skillRadius]
  );

  useFrame((state, delta) => {
    if (introStart.current === null) introStart.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - introStart.current;
    introRef.current = Math.min(1, elapsed / INTRO_DURATION);

    if (!globeRef.current || draggingRef.current) return;
    globeRef.current.rotation.y += delta * IDLE_ROT_Y;
    globeRef.current.rotation.x += delta * IDLE_ROT_X;
  });

  const onControlsStart = useCallback(() => {
    draggingRef.current = true;
  }, []);

  const onControlsEnd = useCallback(() => {
    draggingRef.current = false;
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 5]} intensity={1.25} color={COLORS.cyan} />
      <pointLight position={[-4, -2, 4]} intensity={0.75} color={COLORS.violet} />
      <pointLight position={[0, -3, 2]} intensity={0.4} color="#ffffff" />

      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
        <group ref={globeRef}>
          <CoreGlow radius={skillRadius} />
          <ParticleShell
            count={particleCount}
            radius={shellRadius}
            particleSize={isMobile ? 0.02 : 0.032}
          />
          <OrbitalRings radius={shellRadius} />

          {TECH_GLOBE_SKILLS.map((label, index) => (
            <SkillNode
              key={label}
              label={label}
              position={skillPositions[index]}
              fontSize={fontSize}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              introRef={introRef}
            />
          ))}
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={isMobile ? 0.9 : 0.7}
        minPolarAngle={0.4}
        maxPolarAngle={Math.PI - 0.4}
        onStart={onControlsStart}
        onEnd={onControlsEnd}
      />
    </>
  );
}

function ResizeHandler({
  isMobileRef,
}: {
  isMobileRef: MutableRefObject<boolean>;
}) {
  const { camera, size } = useThree();

  useEffect(() => {
    const mobile = isMobileRef.current;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.position.set(0, 0, mobile ? 5.4 : 4.8);
      camera.fov = mobile ? 50 : 44;
      camera.updateProjectionMatrix();
    }
  }, [camera, size, isMobileRef]);

  return null;
}

export default function TechGlobe() {
  const [isMobile, setIsMobile] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const isMobileRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      const mobile = mq.matches;
      setIsMobile(mobile);
      isMobileRef.current = mobile;
      setEnabled(!reduced);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!enabled) {
    return (
      <ul className="flex h-full flex-wrap content-center justify-center gap-2 p-6">
        {TECH_GLOBE_SKILLS.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-cyan-400/20 bg-slate-950/40 px-3 py-1.5 text-[10px] font-semibold text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-300 sm:text-xs"
          >
            {skill}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Canvas
      className="touch-none !bg-transparent"
      camera={{ position: [0, 0, isMobile ? 5.4 : 4.8], fov: isMobile ? 50 : 44 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
    >
      <ResizeHandler isMobileRef={isMobileRef} />
      <GlobeScene isMobile={isMobile} />
    </Canvas>
  );
}
