'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

// ─── InsightFlow · Phase 2 + Phase 3 + Phase 4 ──────────────────────────────
// Fixed portal overlay with a multi-layer morph engine.
// Phase 2 (Data Ingestion) morphs open on first scroll.
// Phase 3 (Synthesis) layers on top via a second scroll gesture.
// Phase 4 (Insight Generation) layers on top via a third scroll gesture.
// No vertical scrolling — seamless layer morphs over the same canvas.

export default function InsightFlow() {
  // ── Refs: Portal shell ──────────────────────────────────────────────────────
  const portalRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // ── Refs: Phase 2 (Layer 2 — Ingestion) ─────────────────────────────────────
  const layer2Ref = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackerRef = useRef<HTMLParagraphElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);

  // ── Refs: Phase 3 (Layer 3 — Synthesis) ─────────────────────────────────────
  const layer3Ref = useRef<HTMLDivElement>(null);
  const synthTrackerRef = useRef<HTMLParagraphElement>(null);
  const synthHeadlineRef = useRef<HTMLHeadingElement>(null);
  const synthSubtextRef = useRef<HTMLParagraphElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ── Refs: Phase 4 (Layer 4 — Insight Generation) ───────────────────────────
  const layer4Ref = useRef<HTMLDivElement>(null);
  const insightTrackerRef = useRef<HTMLParagraphElement>(null);
  const insightHeadlineRef = useRef<HTMLHeadingElement>(null);
  const insightSubtextRef = useRef<HTMLParagraphElement>(null);
  const insightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const portal = portalRef.current;
    const glow = glowRef.current;
    const layer2 = layer2Ref.current;
    const headline = headlineRef.current;
    const tracker = trackerRef.current;
    const subtext = subtextRef.current;
    const pipeline = pipelineRef.current;
    const layer3 = layer3Ref.current;
    const synthTracker = synthTrackerRef.current;
    const synthHeadline = synthHeadlineRef.current;
    const synthSubtext = synthSubtextRef.current;
    const matrix = matrixRef.current;
    const nodes = nodeRefs.current.filter(Boolean) as HTMLDivElement[];
    const layer4 = layer4Ref.current;
    const insightTracker = insightTrackerRef.current;
    const insightHeadline = insightHeadlineRef.current;
    const insightSubtext = insightSubtextRef.current;
    const insightCard = insightCardRef.current;

    if (
      !portal || !glow || !layer2 || !headline || !tracker ||
      !subtext || !pipeline || !layer3 || !synthTracker ||
      !synthHeadline || !synthSubtext || !matrix ||
      !layer4 || !insightTracker || !insightHeadline ||
      !insightSubtext || !insightCard
    ) return;

    // ── Quad-state machine: closed → phase2 → phase3 → phase4 ─────────────────
    type Phase = 'closed' | 'phase2' | 'phase3' | 'phase4';
    let phase: Phase = 'closed';
    let isAnimating = false;

    // ── Set hidden initial states — Phase 2 ───────────────────────────────────
    gsap.set(portal, { clipPath: 'inset(8% round 1.5rem)', opacity: 0 });
    gsap.set(headline, { yPercent: 100 });
    gsap.set(tracker, { opacity: 0, y: 20 });
    gsap.set(subtext, { opacity: 0, y: 24 });
    gsap.set(pipeline, { opacity: 0, x: 60 });
    gsap.set(glow, { opacity: 0, scale: 0.5 });

    // ── Set hidden initial states — Phase 3 ───────────────────────────────────
    gsap.set(layer3, { yPercent: 40, opacity: 0, visibility: 'hidden' });
    gsap.set(synthTracker, { opacity: 0, y: 20 });
    gsap.set(synthHeadline, { yPercent: 100 });
    gsap.set(synthSubtext, { opacity: 0, y: 24 });
    gsap.set(matrix, { opacity: 0, x: 60 });
    gsap.set(nodes, { scale: 0 });

    // ── Set hidden initial states — Phase 4 ───────────────────────────────────
    gsap.set(layer4, { yPercent: 40, opacity: 0, visibility: 'hidden' });
    gsap.set(insightTracker, { opacity: 0, y: 20 });
    gsap.set(insightHeadline, { yPercent: 100 });
    gsap.set(insightSubtext, { opacity: 0, y: 24 });
    gsap.set(insightCard, { opacity: 0, x: 60 });

    // ═════════════════════════════════════════════════════════════════════════════
    // TIMELINE 1 — Phase 2 portal morph open
    // ═════════════════════════════════════════════════════════════════════════════
    const tl1 = gsap.timeline({
      paused: true,
      onComplete: () => { isAnimating = false; },
      onReverseComplete: () => {
        isAnimating = false;
        portal.style.visibility = 'hidden';
        portal.style.pointerEvents = 'none';
        document.body.style.overflow = '';
      },
    });

    tl1.to(portal, {
      clipPath: 'inset(0% round 0rem)',
      opacity: 1,
      duration: 0.9,
      ease: 'power3.inOut',
    }, 0);

    tl1.to(glow, {
      opacity: 1, scale: 1,
      duration: 0.7, ease: 'power2.out',
    }, 0.15);

    tl1.to(tracker, {
      opacity: 1, y: 0,
      duration: 0.5, ease: 'power2.out',
    }, 0.4);

    tl1.to(headline, {
      yPercent: 0,
      duration: 0.65, ease: 'power2.out',
    }, 0.45);

    tl1.to(subtext, {
      opacity: 1, y: 0,
      duration: 0.45, ease: 'power2.out',
    }, 0.7);

    tl1.to(pipeline, {
      opacity: 1, x: 0,
      duration: 0.55, ease: 'power2.out',
    }, 0.55);

    // ═════════════════════════════════════════════════════════════════════════════
    // TIMELINE 2 — Phase 2→3 layer morph
    // ═════════════════════════════════════════════════════════════════════════════
    const tl2 = gsap.timeline({
      paused: true,
      onStart: () => { gsap.set(layer3, { visibility: 'visible' }); },
      onComplete: () => {
        isAnimating = false;
        gsap.set(layer2, { visibility: 'hidden' });
      },
      onReverseComplete: () => {
        isAnimating = false;
        gsap.set(layer2, { visibility: 'visible' });
        gsap.set(layer3, { visibility: 'hidden' });
      },
    });

    tl2.to(layer2, { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0);
    tl2.fromTo(layer3,
      { yPercent: 40, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
    0);
    tl2.to(synthTracker, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.2);
    tl2.to(synthHeadline, { yPercent: 0, duration: 0.55, ease: 'power2.out' }, 0.25);
    tl2.to(synthSubtext, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.4);
    tl2.to(matrix, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 0.25);

    if (nodes.length > 0) {
      tl2.to(nodes, {
        scale: 1, duration: 0.35, stagger: 0.02, ease: 'power2.out',
      }, 0.35);
    }

    // ═════════════════════════════════════════════════════════════════════════════
    // TIMELINE 3 — Phase 3→4 layer morph
    // ═════════════════════════════════════════════════════════════════════════════
    const tl3 = gsap.timeline({
      paused: true,
      onStart: () => { gsap.set(layer4, { visibility: 'visible' }); },
      onComplete: () => {
        isAnimating = false;
        gsap.set(layer3, { visibility: 'hidden' });
      },
      onReverseComplete: () => {
        isAnimating = false;
        gsap.set(layer3, { visibility: 'visible' });
        gsap.set(layer4, { visibility: 'hidden' });
      },
    });

    tl3.to(layer3, { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0);
    tl3.fromTo(layer4,
      { yPercent: 40, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
    0);
    tl3.to(insightTracker, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.2);
    tl3.to(insightHeadline, { yPercent: 0, duration: 0.55, ease: 'power2.out' }, 0.25);
    tl3.to(insightSubtext, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.4);
    tl3.to(insightCard, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 0.3);

    // ═════════════════════════════════════════════════════════════════════════════
    // Interaction handlers — quad-state scroll machine
    // ═════════════════════════════════════════════════════════════════════════════

    const scrollForward = () => {
      if (isAnimating) return;

      if (phase === 'closed') {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const atBottom = window.scrollY >= maxScroll - 5;
        if (!atBottom) return;

        isAnimating = true;
        phase = 'phase2';
        portal.style.visibility = 'visible';
        portal.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
        tl1.restart();
      } else if (phase === 'phase2') {
        isAnimating = true;
        phase = 'phase3';
        tl2.restart();
      } else if (phase === 'phase3') {
        isAnimating = true;
        phase = 'phase4';
        tl3.restart();
      } else if (phase === 'phase4') {
        // Exit portal — unlock scroll and close everything
        isAnimating = true;
        phase = 'closed';
        // Reverse all timelines in sequence
        const exitTl = gsap.timeline({
          onComplete: () => {
            isAnimating = false;
            portal.style.visibility = 'hidden';
            portal.style.pointerEvents = 'none';
            document.body.style.overflow = '';
            // Reset all layer states for next open
            gsap.set(layer2, { visibility: 'visible', yPercent: 0, opacity: 1 });
            gsap.set(layer3, { visibility: 'hidden', yPercent: 40, opacity: 0 });
            gsap.set(layer4, { visibility: 'hidden', yPercent: 40, opacity: 0 });
            // Reset phase 3 & 4 content
            gsap.set(synthTracker, { opacity: 0, y: 20 });
            gsap.set(synthHeadline, { yPercent: 100 });
            gsap.set(synthSubtext, { opacity: 0, y: 24 });
            gsap.set(matrix, { opacity: 0, x: 60 });
            gsap.set(nodes, { scale: 0 });
            gsap.set(insightTracker, { opacity: 0, y: 20 });
            gsap.set(insightHeadline, { yPercent: 100 });
            gsap.set(insightSubtext, { opacity: 0, y: 24 });
            gsap.set(insightCard, { opacity: 0, x: 60 });
          },
        });
        exitTl.to(layer4, { opacity: 0, yPercent: -20, duration: 0.4, ease: 'power2.in' }, 0);
        exitTl.to(portal, { clipPath: 'inset(8% round 1.5rem)', opacity: 0, duration: 0.6, ease: 'power3.inOut' }, 0.15);
      }
    };

    const scrollBackward = () => {
      if (isAnimating) return;

      if (phase === 'phase4') {
        isAnimating = true;
        phase = 'phase3';
        tl3.reverse();
      } else if (phase === 'phase3') {
        isAnimating = true;
        phase = 'phase2';
        tl2.reverse();
      } else if (phase === 'phase2') {
        isAnimating = true;
        phase = 'closed';
        tl1.reverse();
      }
    };

    // ── Wheel handler ─────────────────────────────────────────────────────────
    const handleWheel = (e: WheelEvent) => {
      if (phase !== 'closed') {
        e.preventDefault();
      }
      if (isAnimating) {
        e.preventDefault();
        return;
      }
      if (e.deltaY > 0) {
        if (phase === 'closed') {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const atBottom = window.scrollY >= maxScroll - 5;
          if (atBottom) e.preventDefault();
        }
        scrollForward();
      } else if (e.deltaY < 0) {
        scrollBackward();
      }
    };

    // ── Keyboard support ──────────────────────────────────────────────────────
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimating) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        if (phase !== 'closed' || (phase === 'closed' && window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 5)) {
          e.preventDefault();
          scrollForward();
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (phase !== 'closed') {
          e.preventDefault();
          scrollBackward();
        }
      }
    };

    // ── Touch support ─────────────────────────────────────────────────────────
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 50) return;
      if (isAnimating) return;
      if (deltaY > 0) {
        scrollForward();
      } else if (deltaY < 0) {
        scrollBackward();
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
      tl1.kill();
      tl2.kill();
      tl3.kill();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      id="insight-flow"
      ref={portalRef}
      className="fixed inset-0 z-50 will-change-transform"
      aria-labelledby="insightflow-phase2-title"
      style={{
        visibility: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* ── Layer 0: Opaque base ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[0] pointer-events-none"
        style={{ backgroundColor: '#09090B' }}
      />

      {/* ── Layer 0.5: Grain texture ── */}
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

      {/* ── Layer 1: Radial vignette ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 66% 50%, transparent 18%, rgba(9,9,11,0.5) 72%, rgba(9,9,11,0.94) 100%)',
        }}
      />

      {/* ── Layer 2: Left linear fog ── */}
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

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* ══ LAYER 2 — Phase 2: Data Ingestion ═════════════════════════════════ */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 z-10 flex items-center will-change-transform"
      >
        <div className="theme-container w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          <div className="w-full lg:w-[45%] flex-shrink-0 space-y-6">
            <p
              ref={trackerRef}
              className="font-mono text-xs tracking-[0.25em] text-[var(--text-muted)] uppercase"
            >
              01 // DATA INGESTION
            </p>
            <div className="overflow-hidden">
              <h2
                id="insightflow-phase2-title"
                ref={headlineRef}
                className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)]"
              >
                Real-Time Streaming Pipelines.
              </h2>
            </div>
            <p
              ref={subtextRef}
              className="text-lg text-[var(--text-muted)] max-w-md leading-relaxed"
            >
              Connect live data pipelines instantly. Zero database friction, zero
              configuration latency.
            </p>
          </div>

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

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* ══ LAYER 3 — Phase 3: Synthesis ══════════════════════════════════════ */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div
        ref={layer3Ref}
        className="absolute inset-0 z-20 flex items-center will-change-transform"
        style={{ visibility: 'hidden' }}
      >
        <div className="theme-container w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          <div className="w-full lg:w-[45%] flex-shrink-0 space-y-6">
            <p
              ref={synthTrackerRef}
              className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase"
            >
              02 // SYNTHESIS
            </p>
            <div className="overflow-hidden">
              <h2
                id="insightflow-phase3-title"
                ref={synthHeadlineRef}
                className="tracking-wide text-4xl md:text-6xl font-bold text-[var(--text-primary)]"
              >
                Context Extraction Engine.
              </h2>
            </div>
            <p
              ref={synthSubtextRef}
              className="text-lg text-[var(--text-muted)] max-w-md mt-6 leading-relaxed"
            >
              Neural parsing at scale. Distill unstructured noise into clean,
              actionable intelligence.
            </p>
          </div>

          <div
            ref={matrixRef}
            className="w-full lg:w-[55%] flex items-center justify-center lg:justify-end"
          >
            <div className="grid grid-cols-4 gap-8 p-8 border border-[var(--text-primary)]/[0.06] rounded-xl backdrop-blur-sm bg-[var(--text-primary)]/[0.01]">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="flex items-center justify-center">
                  <div
                    ref={(el) => { nodeRefs.current[i] = el; }}
                    className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)]/[0.4]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* ══ LAYER 4 — Phase 4: Insight Generation ════════════════════════════ */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div
        ref={layer4Ref}
        className="absolute inset-0 z-30 flex items-center will-change-transform"
        style={{ visibility: 'hidden' }}
      >
        <div className="theme-container w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* ═══ LEFT COLUMN — Typography ═══ */}
          <div className="w-full lg:w-[45%] flex-shrink-0 space-y-6">
            <p
              ref={insightTrackerRef}
              className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase"
            >
              03 // INSIGHT GENERATION
            </p>
            <div className="overflow-hidden">
              <h2
                id="insightflow-phase4-title"
                ref={insightHeadlineRef}
                className="tracking-wide text-4xl md:text-6xl font-bold text-[var(--text-primary)]"
              >
                Actionable Intelligence.
              </h2>
            </div>
            <p
              ref={insightSubtextRef}
              className="text-lg text-[var(--text-muted)] max-w-md mt-6 leading-relaxed"
            >
              Decision-ready outputs, delivered in real time. From raw signal to
              executive clarity in milliseconds.
            </p>
          </div>

          {/* ═══ RIGHT COLUMN — Insight Card ═══ */}
          <div
            ref={insightCardRef}
            className="w-full lg:w-[55%] flex items-center justify-center lg:justify-end"
          >
            <div className="w-full max-w-[420px] rounded-xl border border-[var(--text-primary)]/[0.08] bg-[var(--text-primary)]/[0.02] backdrop-blur-sm p-6 space-y-5">
              {/* Card header */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-[var(--text-muted)] uppercase">
                  Insight Report
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-400/[0.1] text-emerald-400">
                  Live
                </span>
              </div>

              {/* Primary metric */}
              <div className="text-center py-4">
                <p className="text-5xl font-bold font-mono text-[var(--text-primary)] tracking-tight">
                  94.7%
                </p>
                <p className="text-[11px] text-[var(--text-muted)] mt-2 tracking-wider uppercase">
                  Confidence Score
                </p>
              </div>

              {/* Mini sparkline (CSS-only) */}
              <div className="flex items-end gap-[3px] h-8 px-2">
                {[35, 42, 58, 45, 67, 72, 64, 78, 85, 71, 89, 94, 88, 92, 96, 91, 95, 93, 97, 94].map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-[var(--text-primary)]/[0.15] transition-all duration-300"
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>

              {/* Meta rows */}
              <div className="space-y-2 pt-2 border-t border-[var(--text-primary)]/[0.06]">
                {[
                  { label: 'Model', value: 'Xai-V3.2 Transformer' },
                  { label: 'Latency', value: '42ms' },
                  { label: 'Sources Analyzed', value: '1,847' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)]">{row.label}</span>
                    <span className="text-[11px] font-mono text-[var(--text-primary)]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}