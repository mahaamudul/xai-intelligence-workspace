'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

// ─── InsightFlow · Phase 2 — Data Ingestion ────────────────────────────────────
// Fixed portal overlay that morphs open on a single scroll gesture.
// No vertical scrolling — the section opens like a window over the Hero.

export default function InsightFlow() {
  const portalRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackerRef = useRef<HTMLParagraphElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const portal = portalRef.current;
    const headline = headlineRef.current;
    const tracker = trackerRef.current;
    const subtext = subtextRef.current;
    const pipeline = pipelineRef.current;
    const glow = glowRef.current;

    if (!portal || !headline || !tracker || !subtext || !pipeline || !glow) return;

    // ── State ─────────────────────────────────────────────────────────────────
    let isOpen = false;
    let isAnimating = false;

    // ── Set hidden initial states ─────────────────────────────────────────────
    gsap.set(portal, { clipPath: 'inset(8% round 1.5rem)', opacity: 0 });
    gsap.set(headline, { yPercent: 100 });
    gsap.set(tracker, { opacity: 0, y: 20 });
    gsap.set(subtext, { opacity: 0, y: 24 });
    gsap.set(pipeline, { opacity: 0, x: 60 });
    gsap.set(glow, { opacity: 0, scale: 0.5 });

    // ── Build the master morph timeline (paused) ──────────────────────────────
    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        isAnimating = false;
      },
      onReverseComplete: () => {
        isAnimating = false;
        portal.style.visibility = 'hidden';
        portal.style.pointerEvents = 'none';
        document.body.style.overflow = '';
      },
    });

    // Phase 1 — Portal clip-path morphs from rounded inset → full screen
    tl.to(portal, {
      clipPath: 'inset(0% round 0rem)',
      opacity: 1,
      duration: 0.9,
      ease: 'power3.inOut',
    }, 0);

    // Ambient glow blooms in
    tl.to(glow, {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: 'power2.out',
    }, 0.15);

    // Phase 2 — Content reveals (staggered after portal is mostly open)
    tl.to(tracker, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }, 0.4);

    tl.to(headline, {
      yPercent: 0,
      duration: 0.65,
      ease: 'power2.out',
    }, 0.45);

    tl.to(subtext, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      ease: 'power2.out',
    }, 0.7);

    tl.to(pipeline, {
      opacity: 1,
      x: 0,
      duration: 0.55,
      ease: 'power2.out',
    }, 0.55);

    // ── Wheel handler — one scroll gesture = full morph ───────────────────────
    const handleWheel = (e: WheelEvent) => {
      if (isAnimating) {
        e.preventDefault();
        return;
      }

      // Check if user has scrolled to the bottom of available content
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY >= maxScroll - 5;

      if (e.deltaY > 0 && !isOpen && atBottom) {
        // Scroll down → morph open
        e.preventDefault();
        isAnimating = true;
        isOpen = true;
        portal.style.visibility = 'visible';
        portal.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
        tl.restart();
      } else if (e.deltaY < 0 && isOpen) {
        // Scroll up → morph close
        e.preventDefault();
        isAnimating = true;
        isOpen = false;
        tl.reverse();
      }
    };

    // ── Keyboard support (arrow keys, page up/down) ───────────────────────────
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimating) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY >= maxScroll - 5;

      if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && !isOpen && atBottom) {
        e.preventDefault();
        isAnimating = true;
        isOpen = true;
        portal.style.visibility = 'visible';
        portal.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
        tl.restart();
      } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && isOpen) {
        e.preventDefault();
        isAnimating = true;
        isOpen = false;
        tl.reverse();
      }
    };

    // ── Touch support (swipe up/down) ─────────────────────────────────────────
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 50) return; // ignore tiny swipes

      if (isAnimating) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY >= maxScroll - 5;

      if (deltaY > 0 && !isOpen && atBottom) {
        isAnimating = true;
        isOpen = true;
        portal.style.visibility = 'visible';
        portal.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
        tl.restart();
      } else if (deltaY < 0 && isOpen) {
        isAnimating = true;
        isOpen = false;
        tl.reverse();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      ref={portalRef}
      className="fixed inset-0 z-50 will-change-transform"
      aria-labelledby="insightflow-phase2-title"
      style={{
        visibility: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* ── Layer 0: Opaque base — covers the Hero completely ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[0] pointer-events-none"
        style={{ backgroundColor: '#09090B' }}
      />

      {/* ── Layer 0.5: Grain texture — same as body::before ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[0] pointer-events-none"
        style={{
          backgroundImage: "url('/bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.5,
        }}
      />

      {/* ── Layer 1: Radial vignette — EXACT same as Hero ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 66% 50%, transparent 18%, rgba(9,9,11,0.5) 72%, rgba(9,9,11,0.94) 100%)',
        }}
      />

      {/* ── Layer 2: Left linear fog — EXACT same as Hero ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.5) 38%, transparent 62%)',
        }}
      />

      {/* ── Ambient purple glow ── */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute right-[14%] top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full pointer-events-none blur-[130px] z-[0]"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.13) 0%, transparent 70%)',
        }}
      />

      {/* ── Layer 3: Content ── */}
      <div className="relative z-10 theme-container w-full h-full flex items-center">
        <div className="w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

          {/* ═══ LEFT COLUMN — Premium Typography (≈45%) ═══ */}
          <div className="w-full lg:w-[45%] flex-shrink-0 space-y-6">
            <p
              ref={trackerRef}
              className="font-mono text-xs tracking-[0.25em] text-[#8E8E93] uppercase"
            >
              01 // DATA INGESTION
            </p>

            <div className="overflow-hidden">
              <h2
                id="insightflow-phase2-title"
                ref={headlineRef}
                className="text-4xl md:text-6xl font-bold tracking-tight text-[#FAF9F6]"
              >
                Real-Time Streaming Pipelines.
              </h2>
            </div>

            <p
              ref={subtextRef}
              className="text-lg text-[#8E8E93] max-w-md leading-relaxed"
            >
              Connect live data pipelines instantly. Zero database friction, zero
              configuration latency.
            </p>
          </div>

          {/* ═══ RIGHT COLUMN — Kinetic Data Stream (≈55%) ═══ */}
          <div
            ref={pipelineRef}
            className="w-full lg:w-[55%] flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[640px] flex items-center py-16">
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#A855F7] to-transparent relative opacity-60">
                <motion.div
                  className="absolute top-1/2 left-0 -translate-y-1/2 w-24 h-[2px] bg-white rounded-full blur-[2px] shadow-[0_0_8px_#FAF9F6]"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.7,
                    ease: 'linear',
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}