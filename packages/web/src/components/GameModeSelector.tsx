'use client';

import React from 'react';
import { Boxes, Infinity as InfinityIcon, ShieldAlert, Timer } from 'lucide-react';
import { GAME_MODES, type GameMode } from '@project/core';

interface GameModeSelectorProps {
  currentMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  disabled?: boolean;
}

const ICONS = {
  classic: ShieldAlert,
  endless: InfinityIcon,
  'time-challenge': Timer,
  obstacles: Boxes,
};

export const GameModeSelector: React.FC<GameModeSelectorProps> = ({ currentMode, onSelectMode, disabled = false }) => (
  <div>
    <h2 className="text-lg font-bold">Game mode</h2>
    <div role="group" aria-label="Game mode" className="mt-3 grid grid-cols-2 gap-2">
      {GAME_MODES.map((mode) => {
        const isActive = currentMode === mode.id;
        const Icon = ICONS[mode.id];
        return (
          <button
            key={mode.id}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            onClick={() => onSelectMode(mode.id)}
            className={`flex flex-col items-start rounded-lg border bg-panel p-3 text-left transition-colors disabled:opacity-60 sm:p-4 ${
              isActive ? 'border-accent ring-1 ring-accent' : 'border-line enabled:hover:border-muted'
            }`}
          >
            <span className="flex items-center gap-2 font-semibold">
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-accent' : 'text-muted'}`} aria-hidden="true" />
              {mode.name}
            </span>
            <span className="mt-1 text-sm leading-snug text-muted">{mode.shortDesc}</span>
          </button>
        );
      })}
    </div>
  </div>
);
