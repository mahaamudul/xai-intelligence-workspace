'use client';

import React from 'react';
import { motion } from 'framer-motion';

// ─── DataTable ────────────────────────────────────────────────────────────────
// Mock insight data table for Dashboard. Staggered row entrances.

interface InsightRow {
  id: string;
  timestamp: string;
  source: string;
  confidence: number;
  status: 'Active' | 'Pending' | 'Completed';
}

interface DataTableProps {
  data: InsightRow[];
  delay?: number;
}

export const MOCK_INSIGHTS: InsightRow[] = [
  { id: 'INS-0847', timestamp: '2026-07-11 14:32', source: 'Pipeline Alpha', confidence: 94.7, status: 'Active' },
  { id: 'INS-0846', timestamp: '2026-07-11 14:18', source: 'Cluster B-9', confidence: 91.2, status: 'Completed' },
  { id: 'INS-0845', timestamp: '2026-07-11 13:55', source: 'Stream Ingest', confidence: 87.9, status: 'Active' },
  { id: 'INS-0844', timestamp: '2026-07-11 13:41', source: 'Model V3.2', confidence: 96.1, status: 'Completed' },
  { id: 'INS-0843', timestamp: '2026-07-11 13:22', source: 'Pipeline Beta', confidence: 82.3, status: 'Pending' },
];

export default function DataTable({ data, delay = 0 }: DataTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      className="w-full rounded-xl border border-[var(--text-primary)]/[0.06] bg-[var(--text-primary)]/[0.02] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-3 border-b border-[var(--text-primary)]/[0.06] flex items-center justify-between">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--text-muted)]">
          Recent Insights
        </p>
        <p className="text-[11px] text-[var(--text-muted)]">{data.length} results</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[var(--text-primary)]/[0.04]">
              {['ID', 'Timestamp', 'Source', 'Confidence', 'Status'].map((col) => (
                <th
                  key={col}
                  className="px-5 py-2.5 text-[10px] font-medium tracking-[0.08em] uppercase text-[var(--text-muted)]/60"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <motion.tr
                key={row.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 + i * 0.05 }}
                className="border-b border-[var(--text-primary)]/[0.03] last:border-0 hover:bg-[var(--text-primary)]/[0.02] transition-colors duration-200 cursor-default"
              >
                <td className="px-5 py-3 text-[12px] font-mono text-[var(--text-muted)]">{row.id}</td>
                <td className="px-5 py-3 text-[12px] text-[var(--text-muted)]">{row.timestamp}</td>
                <td className="px-5 py-3 text-[12px] text-[var(--text-primary)]">{row.source}</td>
                <td className="px-5 py-3 text-[12px] font-mono text-[var(--text-primary)]">{row.confidence}%</td>
                <td className="px-5 py-3">
                  <span className={`
                    inline-block px-2 py-0.5 rounded-full text-[10px] font-medium tracking-wide
                    ${row.status === 'Active' ? 'text-emerald-400 bg-emerald-400/[0.08]' : ''}
                    ${row.status === 'Completed' ? 'text-[var(--text-muted)] bg-[var(--text-primary)]/[0.06]' : ''}
                    ${row.status === 'Pending' ? 'text-amber-400 bg-amber-400/[0.08]' : ''}
                  `}>
                    {row.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
