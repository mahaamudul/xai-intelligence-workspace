'use client';

import React from 'react';

// ─── SidebarNav ───────────────────────────────────────────────────────────────
// Reusable sidebar navigation for the Dashboard mock product UI.
// Renders navigation items with an animated active indicator.

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarNavProps {
  items: NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

// Minimal inline SVG icons — no icon library dependency
export const SIDEBAR_ITEMS: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1.5" y="1.5" width="5" height="5" rx="1" />
        <rect x="9.5" y="1.5" width="5" height="5" rx="1" />
        <rect x="1.5" y="9.5" width="5" height="5" rx="1" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: 'pipelines',
    label: 'Pipelines',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4h12M2 8h8M2 12h10" />
      </svg>
    ),
  },
  {
    id: 'models',
    label: 'Models',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="8" r="6" />
        <path d="M8 2v6l4 2" />
      </svg>
    ),
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2l2 4 4.5.7-3.3 3.1.8 4.5L8 12.2 3.9 14.3l.8-4.5L1.5 6.7 6 6z" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="8" r="2.5" />
        <path d="M13.3 10a1.2 1.2 0 00.2 1.3l.1.1a1.5 1.5 0 11-2.1 2.1l-.1-.1a1.2 1.2 0 00-1.3-.2 1.2 1.2 0 00-.7 1.1v.2a1.5 1.5 0 01-3 0v-.1a1.2 1.2 0 00-.8-1.1 1.2 1.2 0 00-1.3.2l-.1.1a1.5 1.5 0 11-2.1-2.1l.1-.1a1.2 1.2 0 00.2-1.3 1.2 1.2 0 00-1.1-.7h-.2a1.5 1.5 0 010-3h.1a1.2 1.2 0 001.1-.8 1.2 1.2 0 00-.2-1.3l-.1-.1A1.5 1.5 0 114.3 2.6l.1.1a1.2 1.2 0 001.3.2h.1a1.2 1.2 0 00.7-1.1v-.2a1.5 1.5 0 013 0v.1a1.2 1.2 0 00.7 1.1 1.2 1.2 0 001.3-.2l.1-.1a1.5 1.5 0 112.1 2.1l-.1.1a1.2 1.2 0 00-.2 1.3v.1a1.2 1.2 0 001.1.7h.2a1.5 1.5 0 010 3h-.1a1.2 1.2 0 00-1.1.7z" />
      </svg>
    ),
  },
];

export default function SidebarNav({ items, activeId, onSelect }: SidebarNavProps) {
  return (
    <nav className="flex flex-col gap-0.5 py-4 px-3">
      {/* Brand area */}
      <div className="px-3 pb-5 pt-1 flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-[var(--text-primary)]/[0.08] flex items-center justify-center">
          <span className="text-[10px] font-bold text-[var(--text-primary)]">X</span>
        </div>
        <span className="text-[13px] font-semibold text-[var(--text-primary)] tracking-tight">
          Workspace
        </span>
      </div>

      {/* Nav items */}
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`
              relative flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium
              transition-all duration-200 cursor-pointer select-none text-left w-full
              ${isActive
                ? 'text-[var(--text-primary)] bg-[var(--text-primary)]/[0.06]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--text-primary)]/[0.03]'
              }
            `}
          >
            {/* Active left accent */}
            {isActive && (
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 rounded-full bg-[var(--text-primary)]"
              />
            )}
            <span className="flex-shrink-0 opacity-70">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
