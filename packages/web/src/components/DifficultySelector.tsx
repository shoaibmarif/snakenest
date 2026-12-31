'use client';

import React from 'react';
import type { Difficulty } from '@project/core';

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

const DIFFICULTIES: { id: Difficulty; label: string; multiplier: string }[] = [
  { id: 'easy', label: 'Easy', multiplier: '1.0×' },
  { id: 'normal', label: 'Normal', multiplier: '1.25×' },
  { id: 'hard', label: 'Hard', multiplier: '1.5×' },
  { id: 'expert', label: 'Expert', multiplier: '2.0×' },
];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  onSelectDifficulty,
  disabled = false,
}) => (
  <div>
    <h2 className="text-lg font-bold">Difficulty</h2>
    <p className="mt-1 text-sm text-muted">Faster snakes earn more points per apple.</p>
    <div role="group" aria-label="Difficulty" className="mt-3 grid grid-cols-4 gap-1 rounded-lg bg-raised p-1">
      {DIFFICULTIES.map(({ id, label, multiplier }) => {
        const isActive = currentDifficulty === id;
        return (
          <button
            key={id}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            onClick={() => onSelectDifficulty(id)}
            className={`rounded-md px-1 py-2 text-sm font-semibold transition-colors disabled:opacity-60 ${
              isActive ? 'bg-accent text-on-accent' : 'text-ink enabled:hover:bg-panel'
            }`}
          >
            {label}
            <span className={`block text-xs font-normal ${isActive ? '' : 'text-muted'}`}>{multiplier}</span>
          </button>
        );
      })}
    </div>
  </div>
);
