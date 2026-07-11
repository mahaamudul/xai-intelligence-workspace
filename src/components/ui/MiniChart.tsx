'use client';

import React from 'react';
import { motion } from 'framer-motion';

// ─── MiniChart ────────────────────────────────────────────────────────────────
// SVG-based area chart with animated bars. Pure CSS/SVG, no charting library.

interface MiniChartProps {
  data: number[];
  height?: number;
  delay?: number;
}

export default function MiniChart({ data, height = 200, delay = 0 }: MiniChartProps) {
  const max = Math.max(...data);
  const barWidth = 100 / data.length;
  const padding = barWidth * 0.25;

  // Build SVG path for the area fill
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / max) * 85;
    return `${x},${y}`;
  });
  const areaPath = `M0,100 L${points.join(' L')} L100,100 Z`;
  const linePath = `M${points.join(' L')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      className="w-full rounded-xl border border-[var(--text-primary)]/[0.06] bg-[var(--text-primary)]/[0.02] p-5"
    >
      {/* Chart header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--text-muted)]">
          Pipeline Throughput
        </p>
        <p className="text-[11px] text-[var(--text-muted)]">Last 30 days</p>
      </div>

      {/* SVG Chart */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full overflow-visible"
        style={{ height }}
      >
        {/* Grid lines */}
        {[0, 25, 50, 75].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke="var(--text-primary)"
            strokeOpacity="0.04"
            strokeWidth="0.3"
          />
        ))}

        {/* Area fill — subtle gradient */}
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d={areaPath}
          fill="url(#chartGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: delay + 0.2 }}
        />

        {/* Line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke="var(--text-primary)"
          strokeOpacity="0.3"
          strokeWidth="0.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 }}
        />

        {/* Data points */}
        {data.map((val, i) => {
          const x = (i / (data.length - 1)) * 100;
          const y = 100 - (val / max) * 85;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="0.8"
              fill="var(--text-primary)"
              fillOpacity="0.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: delay + 0.3 + i * 0.03 }}
            />
          );
        })}
      </svg>

      {/* Bottom axis labels */}
      <div className="flex justify-between mt-2">
        <span className="text-[10px] text-[var(--text-muted)]/60">Jun 11</span>
        <span className="text-[10px] text-[var(--text-muted)]/60">Jul 11</span>
      </div>
    </motion.div>
  );
}
