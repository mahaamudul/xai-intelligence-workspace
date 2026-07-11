'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SidebarNav, { SIDEBAR_ITEMS } from '@/components/ui/SidebarNav';
import MetricCard from '@/components/ui/MetricCard';
import MiniChart from '@/components/ui/MiniChart';
import DataTable, { MOCK_INSIGHTS } from '@/components/ui/DataTable';
import { useInView } from '@/hooks/useInView';

// ─── Dashboard ────────────────────────────────────────────────────────────────
// Mock product UI — NOT marketing cards.
// Sidebar navigation + main content panel with tab switching.
// Scroll-triggered entrance animation via IntersectionObserver.

const CHART_DATA = [32, 45, 28, 64, 52, 78, 43, 91, 67, 85, 72, 96, 58, 88, 74, 93, 82, 71, 89, 95, 68, 84, 92, 79, 87, 91, 76, 98, 83, 94];

const METRICS = [
  { label: 'Active Pipelines', value: '12', change: '+3 this week', changeType: 'up' as const },
  { label: 'Models Trained', value: '847', change: '+24 this month', changeType: 'up' as const },
  { label: 'Insights Generated', value: '3.2k', change: '+18% MoM', changeType: 'up' as const },
  { label: 'Avg Latency', value: '42ms', change: '-8ms improved', changeType: 'down' as const },
];

// ── Insights panel data ───────────────────────────────────────────────────────
const INSIGHT_ENTRIES = [
  {
    id: 'RPT-001',
    title: 'Revenue Attribution Anomaly',
    summary: 'Detected 12% deviation in Q3 attribution model. Cross-channel signal suggests organic uplift misclassification.',
    confidence: 96.2,
    priority: 'High' as const,
    timestamp: '14:42',
  },
  {
    id: 'RPT-002',
    title: 'Churn Probability Cluster',
    summary: 'Segment B users show 3.2x higher churn risk. Engagement decay pattern matches historical Q4 behavior.',
    confidence: 91.8,
    priority: 'Medium' as const,
    timestamp: '13:18',
  },
  {
    id: 'RPT-003',
    title: 'Supply Chain Bottleneck',
    summary: 'Predictive model flags 72hr delay risk in Tier 2 supplier nodes. Recommend pre-emptive inventory shift.',
    confidence: 88.4,
    priority: 'High' as const,
    timestamp: '12:05',
  },
  {
    id: 'RPT-004',
    title: 'Sentiment Drift — Product V2',
    summary: 'NLP pipeline detects 8% negative sentiment increase across social channels since V2 launch.',
    confidence: 84.1,
    priority: 'Low' as const,
    timestamp: '11:30',
  },
];

// ── Content panels ────────────────────────────────────────────────────────────

function OverviewPanel() {
  return (
    <div className="space-y-5">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
            Overview
          </h3>
          <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
            Real-time workspace metrics
          </p>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] bg-[var(--text-primary)]/[0.04] px-2.5 py-1 rounded-md">
          Live
        </span>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {METRICS.map((m, i) => (
          <MetricCard key={m.label} {...m} delay={0.08 + i * 0.06} />
        ))}
      </div>

      {/* Chart */}
      <MiniChart data={CHART_DATA} height={180} delay={0.35} />

      {/* Table */}
      <DataTable data={MOCK_INSIGHTS} delay={0.5} />
    </div>
  );
}

function InsightsPanel() {
  return (
    <div className="space-y-5">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
            Generated Insights
          </h3>
          <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
            AI-distilled intelligence reports
          </p>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-400/[0.06] px-2.5 py-1 rounded-md">
          {INSIGHT_ENTRIES.length} new
        </span>
      </div>

      {/* Insight cards */}
      <div className="space-y-3">
        {INSIGHT_ENTRIES.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.06 + i * 0.06 }}
            whileHover={{ y: -1 }}
            className="group rounded-xl border border-[var(--text-primary)]/[0.06] bg-[var(--text-primary)]/[0.02] p-4 cursor-default transition-all duration-300 hover:border-[var(--text-primary)]/[0.12]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">{entry.id}</span>
                  <span className="text-[10px] text-[var(--text-muted)]/50">·</span>
                  <span className="text-[10px] text-[var(--text-muted)]">{entry.timestamp}</span>
                  <span className={`
                    ml-auto text-[9px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded
                    ${entry.priority === 'High' ? 'text-red-400 bg-red-400/[0.08]' : ''}
                    ${entry.priority === 'Medium' ? 'text-amber-400 bg-amber-400/[0.08]' : ''}
                    ${entry.priority === 'Low' ? 'text-[var(--text-muted)] bg-[var(--text-primary)]/[0.04]' : ''}
                  `}>
                    {entry.priority}
                  </span>
                </div>
                <h4 className="text-[14px] font-semibold text-[var(--text-primary)] mb-1">
                  {entry.title}
                </h4>
                <p className="text-[12px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                  {entry.summary}
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-[18px] font-bold font-mono text-[var(--text-primary)]">
                  {entry.confidence}%
                </p>
                <p className="text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                  confidence
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PlaceholderPanel({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-center h-64 rounded-xl border border-[var(--text-primary)]/[0.06] border-dashed"
    >
      <p className="text-[var(--text-muted)] text-sm">
        {title} — coming soon
      </p>
    </motion.div>
  );
}

// ─── Dashboard Section ────────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [containerRef, isInView] = useInView<HTMLDivElement>({ threshold: 0.1, rootMargin: '-60px' });

  const renderPanel = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPanel key="overview" />;
      case 'insights':
        return <InsightsPanel key="insights" />;
      case 'pipelines':
        return <PlaceholderPanel key="pipelines" title="Pipelines" />;
      case 'models':
        return <PlaceholderPanel key="models" title="Models" />;
      case 'settings':
        return <PlaceholderPanel key="settings" title="Settings" />;
      default:
        return <OverviewPanel key="overview" />;
    }
  };

  return (
    <section
      id="dashboard"
      className="relative z-10 w-full min-h-screen flex items-center justify-center py-24"
    >
      <div className="theme-container w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase mb-4">
            Intelligence Dashboard
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            Command Center.
          </h2>
          <p className="text-base text-[var(--text-muted)] max-w-lg mx-auto mt-4 leading-relaxed">
            A unified view of your intelligence operations. Monitor pipelines, review AI-generated insights, and track model performance in real time.
          </p>
        </motion.div>

        {/* Dashboard window */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-6xl mx-auto rounded-2xl border border-[var(--text-primary)]/[0.08] bg-[var(--text-primary)]/[0.02] backdrop-blur-sm overflow-hidden"
          style={{ minHeight: '560px' }}
        >
          {/* Window chrome — fake title bar */}
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[var(--text-primary)]/[0.06]">
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/[0.08]" />
            <span className="ml-3 text-[11px] text-[var(--text-muted)]/50 font-mono">
              xai://workspace/dashboard
            </span>
          </div>

          {/* Two-column layout: sidebar + main */}
          <div className="flex min-h-[520px]">
            {/* Sidebar */}
            <div className="hidden md:block w-[200px] flex-shrink-0 border-r border-[var(--text-primary)]/[0.06]">
              <SidebarNav
                items={SIDEBAR_ITEMS}
                activeId={activeTab}
                onSelect={setActiveTab}
              />
            </div>

            {/* Main content */}
            <div className="flex-1 p-5 overflow-y-auto dashboard-scroll">
              <AnimatePresence mode="wait">
                {renderPanel()}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
