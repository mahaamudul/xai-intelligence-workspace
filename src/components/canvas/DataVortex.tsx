'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─── DataVortex ───────────────────────────────────────────────────────────────
// 3D particle field that morphs from scattered chaos → helix vortex → single point.
// Driven by a progress value (0–1) passed from the parent via scrollProgress ref.

const PARTICLE_COUNT = 180;
const SCATTER_RADIUS = 6;
const HELIX_RADIUS = 2.2;
const HELIX_TURNS = 3;
const HELIX_HEIGHT = 5;

interface DataVortexSceneProps {
  progressRef: React.RefObject<number>;
}

function Particles({ progressRef }: DataVortexSceneProps) {
  const pointsRef = useRef<THREE.Points>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  // Pre-compute per-particle data
  const { positions, scatterPositions, helixPositions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const scatter = new Float32Array(PARTICLE_COUNT * 3);
    const helix = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Scattered (chaos) positions — uniformly distributed sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = SCATTER_RADIUS * (0.3 + Math.random() * 0.7);
      scatter[i3] = r * Math.sin(phi) * Math.cos(theta);
      scatter[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      scatter[i3 + 2] = r * Math.cos(phi);

      // Helix (vortex) positions — parametric helix
      const t = i / PARTICLE_COUNT;
      const angle = t * Math.PI * 2 * HELIX_TURNS;
      const helixR = HELIX_RADIUS * (0.4 + t * 0.6);
      helix[i3] = Math.cos(angle) * helixR;
      helix[i3 + 1] = (t - 0.5) * HELIX_HEIGHT;
      helix[i3 + 2] = Math.sin(angle) * helixR;

      // Initial positions = scattered
      pos[i3] = scatter[i3];
      pos[i3 + 1] = scatter[i3 + 1];
      pos[i3 + 2] = scatter[i3 + 2];

      // Colors — purple to white gradient
      const hue = 0.75 + t * 0.08; // purple range
      const sat = 0.6 - t * 0.4;
      const light = 0.5 + t * 0.4;
      const color = new THREE.Color().setHSL(hue, sat, light);
      col[i3] = color.r;
      col[i3 + 1] = color.g;
      col[i3 + 2] = color.b;

      // Sizes — slight variation
      sz[i] = 2.5 + Math.random() * 2;
    }

    return {
      positions: pos,
      scatterPositions: scatter,
      helixPositions: helix,
      colors: col,
      sizes: sz,
    };
  }, []);

  const posAttr = useRef<THREE.BufferAttribute>(null!);

  useFrame((state) => {
    if (!pointsRef.current || !posAttr.current) return;

    const progress = progressRef.current ?? 0;
    const t = state.clock.getElapsedTime();
    const posArray = posAttr.current.array as Float32Array;

    // Phase boundaries: 0–0.5 = scatter→helix, 0.5–1.0 = helix→convergence
    const helixProgress = Math.min(progress * 2, 1); // 0→1 over first half
    const convergeProgress = Math.max((progress - 0.5) * 2, 0); // 0→1 over second half

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Phase 1: Scatter → Helix
      let x = THREE.MathUtils.lerp(scatterPositions[i3], helixPositions[i3], helixProgress);
      let y = THREE.MathUtils.lerp(scatterPositions[i3 + 1], helixPositions[i3 + 1], helixProgress);
      let z = THREE.MathUtils.lerp(scatterPositions[i3 + 2], helixPositions[i3 + 2], helixProgress);

      // Phase 2: Helix → Convergence (all to center)
      if (convergeProgress > 0) {
        x = THREE.MathUtils.lerp(x, 0, convergeProgress);
        y = THREE.MathUtils.lerp(y, 0, convergeProgress);
        z = THREE.MathUtils.lerp(z, 0, convergeProgress);
      }

      // Add subtle ambient floating
      const noise = Math.sin(t * 0.4 + i * 0.7) * 0.08 * (1 - convergeProgress);
      const noiseY = Math.cos(t * 0.3 + i * 1.1) * 0.06 * (1 - convergeProgress);

      posArray[i3] = x + noise;
      posArray[i3 + 1] = y + noiseY;
      posArray[i3 + 2] = z + noise * 0.5;
    }

    posAttr.current.needsUpdate = true;

    // Slow group rotation — accelerates during convergence
    if (groupRef.current) {
      groupRef.current.rotation.y = t * (0.08 + convergeProgress * 0.3);
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            ref={posAttr}
            attach="attributes-position"
            args={[positions, 3]}
            count={PARTICLE_COUNT}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
            count={PARTICLE_COUNT}
            array={colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[sizes, 1]}
            count={PARTICLE_COUNT}
            array={sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={3}
          sizeAttenuation
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Center glow orb — visible during convergence */}
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial
          color="#A855F7"
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}

// ─── Exported Canvas wrapper ──────────────────────────────────────────────────

interface DataVortexProps {
  progressRef: React.RefObject<number>;
}

export default function DataVortex({ progressRef }: DataVortexProps) {
  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Canvas
        frameloop="always"
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
        camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 100 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 0, 0]} intensity={8} color="#A855F7" distance={12} decay={2} />
        <pointLight position={[3, 3, 3]} intensity={1.5} color="#e0d4ff" distance={15} decay={2} />
        <Particles progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
