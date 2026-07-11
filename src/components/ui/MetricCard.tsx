'use client';

import React from 'react';
import { motion } from 'framer-motion';

// ─── MetricCard ───────────────────────────────────────────────────────────────
// Stat card for the Dashboard overview. Subtle hover lift + border glow.

interface MetricCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  delay?: number;
}

export default function MetricCard({
  label,
  value,
  change,
  changeType = 'neutral',
  delay = 0,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={{ y: -2 }}
      className="group relative rounded-xl border border-[var(--text-primary)]/[0.06] bg-[var(--text-primary)]/[0.02] p-5 cursor-default transition-all duration-300 hover:border-[var(--text-primary)]/[0.12] hover:bg-[var(--text-primary)]/[0.04]"
    >
      {/* Label */}
      <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--text-muted)] mb-3">
        {label}
      </p>

      {/* Value */}
      <p className="text-2xl font-bold text-[var(--text-primary)] tracking-tight leading-none">
        {value}
      </p>

      {/* Change indicator */}
      {change && (
        <p className={`
          mt-2 text-[12px] font-medium tracking-wide
          ${changeType === 'up' ? 'text-emerald-400' : ''}
          ${changeType === 'down' ? 'text-red-400' : ''}
          ${changeType === 'neutral' ? 'text-[var(--text-muted)]' : ''}
        `}>
          {changeType === 'up' && '↑ '}
          {changeType === 'down' && '↓ '}
          {change}
        </p>
      )}
    </motion.div>
  );
}
