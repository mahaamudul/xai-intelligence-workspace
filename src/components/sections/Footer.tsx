'use client';

import React from 'react';
import { motion } from 'framer-motion';

// ─── Footer ───────────────────────────────────────────────────────────────────
// Minimal professional footer. Thin top border, entrance animation on mount.

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full border-t border-[var(--text-primary)]/[0.06]"
    >
      <div className="theme-container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left — Brand */}
        <div className="flex items-center gap-3">
          <span className="text-[var(--text-primary)] font-bold text-base tracking-tight">
            Xai
          </span>
          <span className="text-[var(--text-muted)] text-xs tracking-wide">
            Intelligence Workspace
          </span>
        </div>

        {/* Center — Links */}
        <div className="flex items-center gap-6">
          {['Documentation', 'API', 'Status'].map((label) => (
            <span
              key={label}
              className="text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300 cursor-pointer select-none"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Right — Copyright */}
        <p className="text-[11px] text-[var(--text-muted)]/60 tracking-wide">
          © 2026 Xai. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}
