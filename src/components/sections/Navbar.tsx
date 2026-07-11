'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Fixed glassmorphism top bar. Slides down on mount, becomes more opaque on scroll.

const NAV_LINKS = [
  { label: 'Workspace', href: '#hero' },
  { label: 'Flow', href: '#insight-flow' },
  { label: 'Dashboard', href: '#dashboard' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      ref={barRef}
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-[100] will-change-transform"
    >
      <div
        className="w-full transition-all duration-500 ease-out"
        style={{
          backdropFilter: 'blur(20px) saturate(1.6)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.6)',
          backgroundColor: scrolled
            ? 'rgba(9, 9, 11, 0.82)'
            : 'rgba(9, 9, 11, 0.4)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        }}
      >
        <div className="theme-container flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#hero"
            className="text-[var(--text-primary)] font-bold text-lg tracking-tight select-none"
          >
            Xai
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium tracking-[0.04em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300 select-none"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#dashboard"
            className="text-[12px] font-medium tracking-[0.06em] uppercase px-4 py-1.5 rounded-md border border-[var(--text-primary)]/[0.12] text-[var(--text-primary)] hover:bg-[var(--text-primary)]/[0.06] transition-all duration-300 select-none"
          >
            Launch
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
