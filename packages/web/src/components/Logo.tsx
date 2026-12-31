import React from 'react';

export const Logo: React.FC = () => (
  <span className="flex items-center gap-2.5">
    <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#14301d" />
      <path
        d="M14 42 Q 14 50 22 50 Q 30 50 30 42 L 30 22 Q 30 14 38 14 Q 46 14 46 22 L 46 30"
        stroke="#4ade80"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="21" r="6" fill="#ef4444" />
    </svg>
    <span className="font-heading text-lg font-bold tracking-tight text-ink">SnakeNest</span>
  </span>
);
