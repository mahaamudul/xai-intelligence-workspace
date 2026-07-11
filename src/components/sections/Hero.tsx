'use client';

import React, { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import HeroCube from '@/components/canvas/HeroCube';

// ─── Hero ─────────────────────────────────────────────────────────────────────

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [assembled, setAssembled] = useState(true);

  const handleAssemblyComplete = useCallback(() => {
    setAssembled(true);
  }, []);

  useGSAP(
    () => {
      const textLines = gsap.utils.toArray<HTMLElement>('.hero-line');

      gsap.set(textLines, {
        yPercent: 100,
        rotateX: 15,
        transformPerspective: 1200,
        transformOrigin: 'top center',
        opacity: 1,
      });

      gsap.set('.hero-tracker-reveal', {
        yPercent: 100,
        rotateX: 15,
        transformPerspective: 1200,
        transformOrigin: 'top center',
        opacity: 1,
      });

      gsap.set('.hero-sub-reveal', {
        yPercent: 100,
        rotateX: 15,
        transformPerspective: 1200,
        transformOrigin: 'top center',
        opacity: 1,
      });

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo('.hero-tracker-reveal', {
          yPercent: 100,
          rotateX: 15,
        }, {
          yPercent: 0,
          rotateX: 0,
          duration: 0.7,
        })
        .fromTo(textLines, {
          yPercent: 100,
          rotateX: 15,
        }, {
          yPercent: 0,
          rotateX: 0,
          duration: 1.0,
          stagger: 0.14,
        }, '+=0.12')
        .fromTo('.hero-sub-reveal', {
          yPercent: 100,
          rotateX: 15,
        }, {
          yPercent: 0,
          rotateX: 0,
          duration: 0.85,
        }, '-=0.05');

      timeline.play(0);
    },
    { scope: sectionRef },
  );

  return (
    <section id="hero" ref={sectionRef} className="relative w-full min-h-screen flex items-center justify-start bg-transparent overflow-hidden">

      {/* Layer 0: 3D canvas — self-positions absolute, z-0 */}
      <HeroCube onAssemblyComplete={handleAssemblyComplete} />

      {/* Layer 1: Radial vignette — darkens edges, cube glows through center */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 66% 50%, transparent 18%, rgba(9,9,11,0.5) 72%, rgba(9,9,11,0.94) 100%)',
        }}
      />

      {/* Layer 2: Left linear fog — text always readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.5) 38%, transparent 62%)',
        }}
      />

      {/* Layer 3: Typography — z-10, always above canvas */}
      <div className="relative z-10 theme-container w-full min-h-screen flex items-center py-16">
        <div className="max-w-[600px] [perspective:1200px] flex flex-col gap-10 md:gap-12">
          <div className="overflow-hidden">
            <p className="hero-tracker-reveal mb-6 font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E8E93]">
              XAI&nbsp;//&nbsp;INTELLIGENCE WORKSPACE
            </p>
          </div>

          <div className="flex flex-col gap-0">
            <div className="overflow-hidden">
              <h1
                className="hero-line text-5xl md:text-7xl font-bold tracking-wide text-gradient-metallic leading-none select-none"
                aria-label="Turn Raw Data Into Executable Intelligence."
              >
                Turn Raw Data
              </h1>
            </div>

            <div className="overflow-hidden">
              <h1 className="hero-line text-5xl md:text-7xl font-bold tracking-wide text-gradient-metallic leading-none select-none">
                Into Executable
              </h1>
            </div>

            <div className="overflow-hidden">
              <h1 className="hero-line text-5xl md:text-7xl font-bold tracking-wide text-gradient-metallic leading-none select-none">
                Intelligence.
              </h1>
            </div>
          </div>

          <div className="overflow-hidden max-w-[420px] mt-6">
            <p className="hero-sub-reveal text-lg text-[#FAF9F6]/60 leading-relaxed">
              A zero-latency optimization engine built for high&#8209;stakes decision makers.
            </p>
          </div>
        </div>
      </div>

      {/* Ambient purple glow — blooms behind cube on assembly */}
      <div
        aria-hidden="true"
        className="absolute right-[14%] top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full pointer-events-none transition-opacity duration-[1200ms] blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.13) 0%, transparent 70%)',
          opacity: assembled ? 1 : 0,
        }}
      />

    </section>
  );
}
