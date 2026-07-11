'use client';

import React, { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

// Dynamic import — DataVortex uses Three.js (client-only)
const DataVortex = dynamic(() => import('@/components/canvas/DataVortex'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

// ─── Signature ────────────────────────────────────────────────────────────────
// WOW moment section. 3D particle vortex morphs from chaos → helix → convergence
// as the user scrolls through. Text overlay rolls in during convergence phase.

export default function Signature() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const trackerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subtext = subtextRef.current;
    const tracker = trackerRef.current;
    if (!section || !headline || !subtext || !tracker) return;

    // Set initial states for text elements
    gsap.set(headline, { yPercent: 100, opacity: 0 });
    gsap.set(subtext, { opacity: 0, y: 20 });
    gsap.set(tracker, { opacity: 0, y: 12 });

    // ScrollTrigger drives the vortex progress (0→1) over 200vh of scroll
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.8,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    // Text reveals at ~60% scroll progress
    const textTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'center center',
        end: 'bottom center',
        scrub: 1,
      },
    });

    textTl
      .to(tracker, { opacity: 1, y: 0, duration: 0.3 }, 0)
      .to(headline, { yPercent: 0, opacity: 1, duration: 0.5 }, 0.1)
      .to(subtext, { opacity: 1, y: 0, duration: 0.4 }, 0.3);

    return () => {
      st.kill();
      textTl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full min-h-[140vh] flex items-center justify-center overflow-hidden"
    >
      {/* 3D Particle Vortex — background */}
      <DataVortex progressRef={progressRef} />

      {/* Radial vignette — frames the vortex */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 20%, rgba(9,9,11,0.6) 70%, rgba(9,9,11,0.95) 100%)',
        }}
      />

      {/* Text overlay — appears during convergence */}
      <div className="relative z-10 text-center theme-container">
        <p
          ref={trackerRef}
          className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase mb-5"
        >
          The Convergence
        </p>
        <div className="overflow-hidden">
          <h2
            ref={headlineRef}
            className="text-4xl md:text-7xl font-bold text-[var(--text-primary)] tracking-tight"
          >
            From noise to clarity.
          </h2>
        </div>
        <p
          ref={subtextRef}
          className="text-lg text-[var(--text-muted)] max-w-md mx-auto mt-6 leading-relaxed"
        >
          Every signal distilled. Every pattern revealed. Intelligence, delivered.
        </p>
      </div>
    </section>
  );
}
