'use client';

import React, { useRef, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import * as THREE from 'three';

// ─── Constants ────────────────────────────────────────────────────────────────

const FRAGMENT_COUNT  = 60;
const SCATTER_RANGE   = 8;
const GRID_COLS       = 4;
const GRID_STEP       = 0.53;     // 30% larger than 0.405
const ASSEMBLY_TOTAL  = 2.5;
const STAGGER_AMOUNT  = 1.2;
const BASE_TWEEN_DUR  = ASSEMBLY_TOTAL - STAGGER_AMOUNT; // 1.3 s

// Float — calmer, slower
const FLOAT_AMP       = 0.05;    // reduced from 0.1
const FLOAT_SPEED     = 0.35;    // reduced from 1.5
const ROT_SPEED       = 0.05;
const GROUP_OFFSET_X  = 2.0;

// Hover physics — organic random-drift
const HOVER_DRIFT_MAX = 0.72;    // proportionally bigger with cube
const LERP_ON         = 0.07;    // dreamy engagement
const LERP_OFF        = 0.09;    // smooth return
const WAVE_AMP        = 0.14;    // breathing amplitude in broken state
const CURSOR_EXTRA    = 0.32;    // extra local push from cursor
const CURSOR_RADIUS   = 1.5;     // scaled up with cube

// ─── Grid builder (4×4×4 shell → 56, padded to 60) ───────────────────────────

function buildTargetPositions(): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  const half = ((GRID_COLS - 1) * GRID_STEP) / 2;

  for (let x = 0; x < GRID_COLS; x++) {
    for (let y = 0; y < GRID_COLS; y++) {
      for (let z = 0; z < GRID_COLS; z++) {
        const onShell =
          x === 0 || x === GRID_COLS - 1 ||
          y === 0 || y === GRID_COLS - 1 ||
          z === 0 || z === GRID_COLS - 1;
        if (onShell && out.length < FRAGMENT_COUNT) {
          out.push(new THREE.Vector3(
            x * GRID_STEP - half,
            y * GRID_STEP - half,
            z * GRID_STEP - half,
          ));
        }
      }
    }
  }

  // Fill to 60 with interior voxels
  outer:
  for (let x = 1; x < GRID_COLS - 1; x++) {
    for (let y = 1; y < GRID_COLS - 1; y++) {
      for (let z = 1; z < GRID_COLS - 1; z++) {
        if (out.length >= FRAGMENT_COUNT) break outer;
        const h = ((GRID_COLS - 1) * GRID_STEP) / 2;
        out.push(new THREE.Vector3(
          x * GRID_STEP - h,
          y * GRID_STEP - h,
          z * GRID_STEP - h,
        ));
      }
    }
  }

  return out;
}

// Deterministic per-fragment noise — no Math.random, stable across renders
function seededNoise(i: number, salt: number): number {
  return Math.sin(i * salt + i * 0.7152) * 2 - 1;
}

// ─── FragmentedCube ───────────────────────────────────────────────────────────

interface FragmentedCubeProps {
  onAssemblyComplete: () => void;
}

function FragmentedCube({ onAssemblyComplete }: FragmentedCubeProps) {
  const groupRef  = useRef<THREE.Group>(null!);
  const meshRefs  = useRef<THREE.Mesh[]>([]);
  const isHovered = useRef(false);
  const assembled = useRef(false);
  const expandT   = useRef(0); // 0 = locked, 1 = fully broken

  // Per-fragment stable data
  const fragments = useMemo(() => {
    const targets = buildTargetPositions();
    return Array.from({ length: FRAGMENT_COUNT }, (_, i) => {
      const target = targets[i] ?? new THREE.Vector3();
      return {
        scatter: new THREE.Vector3(
          (Math.random() * 2 - 1) * SCATTER_RANGE,
          (Math.random() * 2 - 1) * SCATTER_RANGE,
          (Math.random() * 2 - 1) * SCATTER_RANGE,
        ),
        rotInit: new THREE.Euler(
          (Math.random() - 0.5) * Math.PI * 4,
          (Math.random() - 0.5) * Math.PI * 4,
          (Math.random() - 0.5) * Math.PI * 4,
        ),
        target,
        // Unique drift direction — fully random per fragment, seeded by index
        driftX:    seededNoise(i, 127.1) * HOVER_DRIFT_MAX,
        driftY:    seededNoise(i, 311.7) * HOVER_DRIFT_MAX,
        driftZ:    seededNoise(i, 74.7)  * HOVER_DRIFT_MAX,
        // Each fragment oscillates at its own speed + phase
        waveSpeed: 0.5 + Math.abs(seededNoise(i, 53.3)) * 1.0,  // 0.5–1.5 Hz
        wavePhase: seededNoise(i, 17.3) * Math.PI,
        // Some fragments move far, some barely — partial breaking feel
        driftScale: 0.4 + Math.abs(seededNoise(i, 191.5)) * 0.6, // 0.4–1.0
      };
    });
  }, []);

  // Scratch vectors — pre-allocated, reused every frame (zero GC pressure)
  const _tgt    = useMemo(() => new THREE.Vector3(), []);
  const _cursor = useMemo(() => new THREE.Vector3(), []);
  const _toFrag = useMemo(() => new THREE.Vector3(), []);

  // ── GSAP staggered assembly ────────────────────────────────────────────────
  useGSAP(
    () => {
      const meshes = meshRefs.current.filter(Boolean);
      if (!meshes.length) return;

      // Scatter instantly before first frame
      meshes.forEach((mesh, i) => {
        const { scatter, rotInit } = fragments[i];
        mesh.position.set(scatter.x, scatter.y, scatter.z);
        mesh.rotation.set(rotInit.x, rotInit.y, rotInit.z);
      });

      // Fisher-Yates shuffle → unique random stagger rank per fragment
      const rank = Array.from({ length: FRAGMENT_COUNT }, (_, i) => i);
      for (let i = rank.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rank[i], rank[j]] = [rank[j], rank[i]];
      }
      // Fragment with rank 59 = last to arrive → fires onComplete
      const lastIdx = rank.indexOf(FRAGMENT_COUNT - 1);

      meshes.forEach((mesh, i) => {
        const delay = (rank[i] / (FRAGMENT_COUNT - 1)) * STAGGER_AMOUNT;
        const { target } = fragments[i];

        gsap.to(mesh.position, {
          x: target.x, y: target.y, z: target.z,
          duration: BASE_TWEEN_DUR,
          ease: 'power1.out',
          delay,
        });

        gsap.to(mesh.rotation, {
          x: 0, y: 0, z: 0,
          duration: BASE_TWEEN_DUR,
          ease: 'power1.out',
          delay,
          ...(i === lastIdx ? {
            onComplete: () => {
              assembled.current = true;
              onAssemblyComplete();
            },
          } : {}),
        });
      });
    },
    { scope: groupRef, dependencies: [fragments, onAssemblyComplete] },
  );

  // Safety: force assembled after max possible animation time
  useEffect(() => {
    const id = setTimeout(() => {
      if (!assembled.current) {
        assembled.current = true;
        onAssemblyComplete();
      }
    }, (ASSEMBLY_TOTAL + STAGGER_AMOUNT + 0.5) * 1000);
    return () => clearTimeout(id);
  }, [onAssemblyComplete]);

  // ── useFrame ───────────────────────────────────────────────────────────────
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // 1. Group float + slow rotation
    groupRef.current.position.y = Math.sin(t * FLOAT_SPEED) * FLOAT_AMP;
    groupRef.current.rotation.y = t * ROT_SPEED;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.015;

    if (!assembled.current) return;

    // ── 2. Manual raycaster hover detection ───────────────────────────────
    //
    // This is the ONLY reliable hover detection method in R3F.
    // state.raycaster is already configured by R3F with the current camera
    // and pointer position — we just ask it which of our meshes it hits.
    //
    // Why not use onPointerOver on the group/sphere?
    //   - visible={false} disables raycasting (documented Three.js behaviour)
    //   - Group-level event bubbling is unreliable for dense mesh clusters
    //   - Manual check runs guaranteed every frame, zero edge cases
    //
    const meshPool = meshRefs.current.filter(Boolean);
    const hit = state.raycaster.intersectObjects(meshPool, false).length > 0;

    if (hit !== isHovered.current) {
      isHovered.current = hit;
      document.body.style.cursor = hit ? 'pointer' : 'auto';
    }

    // 3. Smooth global expand factor (0 → 1 on hover, 1 → 0 on leave)
    expandT.current = THREE.MathUtils.lerp(
      expandT.current,
      isHovered.current ? 1 : 0,
      isHovered.current ? LERP_ON : LERP_OFF,
    );
    const expand = expandT.current;
    if (expand < 0.001 && !isHovered.current) return; // nothing to do

    // 4. Cursor → group-local space
    const hw = state.viewport.width  * 0.5;
    const hh = state.viewport.height * 0.5;
    _cursor.set(
      state.pointer.x * hw - GROUP_OFFSET_X,
      state.pointer.y * hh - groupRef.current.position.y,
      0,
    );

    // 5. Per-fragment organic drift + cursor nudge + lerp
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const frag = fragments[i];
      const base = frag.target;

      // Drift: each fragment has a unique direction, oscillating slowly
      const wave       = Math.sin(t * frag.waveSpeed + frag.wavePhase) * WAVE_AMP;
      const driftAmt   = expand * frag.driftScale;
      const tgtX = base.x + frag.driftX * driftAmt + frag.driftX * wave * expand;
      const tgtY = base.y + frag.driftY * driftAmt + frag.driftY * wave * expand;
      const tgtZ = base.z + frag.driftZ * driftAmt + frag.driftZ * wave * expand;

      // Extra cursor nudge on fragments close to the pointer
      let nudgeX = 0, nudgeY = 0;
      if (expand > 0.03) {
        _toFrag.set(base.x - _cursor.x, base.y - _cursor.y, 0);
        const d = Math.sqrt(_toFrag.x * _toFrag.x + _toFrag.y * _toFrag.y);
        if (d < CURSOR_RADIUS && d > 0.0001) {
          const f   = (1 - d / CURSOR_RADIUS) ** 2;
          const str = f * CURSOR_EXTRA * expand;
          nudgeX = (_toFrag.x / d) * str;
          nudgeY = (_toFrag.y / d) * str;
        }
      }

      _tgt.set(tgtX + nudgeX, tgtY + nudgeY, tgtZ);

      const spd = isHovered.current ? LERP_ON : LERP_OFF;
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, _tgt.x, spd);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, _tgt.y, spd);
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, _tgt.z, spd);
    });
  });

  return (
    <group ref={groupRef} position={[GROUP_OFFSET_X, 0, 0]}>
      {fragments.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) meshRefs.current[i] = el; }}
        >
          {/* 30% larger: was [0.3, 0.3, 0.045] */}
          <boxGeometry args={[0.39, 0.39, 0.059]} />
          <meshPhysicalMaterial
            color="#FAF9F6"
            roughness={0.15}
            metalness={0.8}
            transmission={0.5}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            ior={1.5}
            reflectivity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

// ─── Scene ────────────────────────────────────────────────────────────────────

interface SceneProps { onAssemblyComplete: () => void; }

function Scene({ onAssemblyComplete }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]}   intensity={2.5} color="#ffffff" />
      <directionalLight position={[-4, -4, -4]} intensity={0.8} color="#FAF9F6" />
      <pointLight position={[GROUP_OFFSET_X, 0, 0]} intensity={10} color="#A855F7" distance={9}  decay={2} />
      <pointLight position={[5, 3, -2]}              intensity={2.5} color="#7c3aed"  distance={12} decay={2} />
      <pointLight position={[-1, 1, 3]}              intensity={1.5} color="#e0d4ff"  distance={10} decay={2} />
      <FragmentedCube onAssemblyComplete={onAssemblyComplete} />
    </>
  );
}

// ─── HeroCube ─────────────────────────────────────────────────────────────────

interface HeroCubeProps { onAssemblyComplete?: () => void; }

export default function HeroCube({ onAssemblyComplete }: HeroCubeProps) {
  const handleComplete = useCallback(() => { onAssemblyComplete?.(); }, [onAssemblyComplete]);

  return (
    <div className="absolute inset-0 w-full h-full min-h-screen z-0 overflow-hidden">
      <Canvas
        frameloop="always"
        dpr={[1, 1.5]}
        gl={{
          antialias:             true,
          alpha:                 true,
          powerPreference:       'high-performance',
          preserveDrawingBuffer: false,
        }}
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 100 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Scene onAssemblyComplete={handleComplete} />
      </Canvas>
    </div>
  );
}
