'use client';

import React from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Pause, Play, RotateCcw } from 'lucide-react';
import type { Direction, GameStatus } from '@project/core';
import { soundManager } from '../utils/audio';

interface GameControlsProps {
  status: GameStatus;
  onDirectionChange: (dir: Direction) => void;
  onTogglePause: () => void;
  onRestart: () => void;
}

const PAD: { dir: Direction; label: string; Icon: typeof ChevronUp; cell: string }[] = [
  { dir: 'UP', label: 'Move Up', Icon: ChevronUp, cell: 'col-start-2 row-start-1' },
  { dir: 'LEFT', label: 'Move Left', Icon: ChevronLeft, cell: 'col-start-1 row-start-2' },
  { dir: 'RIGHT', label: 'Move Right', Icon: ChevronRight, cell: 'col-start-3 row-start-2' },
  { dir: 'DOWN', label: 'Move Down', Icon: ChevronDown, cell: 'col-start-2 row-start-3' },
];

const BUTTON =
  'inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold transition-colors enabled:hover:bg-raised disabled:opacity-50';

export const GameControls: React.FC<GameControlsProps> = ({ status, onDirectionChange, onTogglePause, onRestart }) => {
  const isPaused = status === 'paused';

  return (
    <div className="flex w-full max-w-[min(100%,460px)] flex-col items-center gap-5 lg:max-w-none">
      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={onTogglePause}
          disabled={status !== 'playing' && !isPaused}
          className={BUTTON}
          title="Pause or Resume (Spacebar)"
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {isPaused ? 'Resume' : 'Pause'}
        </button>
        <button type="button" onClick={onRestart} className={BUTTON} title="Restart Game (Enter)">
          <RotateCcw className="h-4 w-4" />
          Restart
        </button>
      </div>

      <div className="grid touch-manipulation select-none grid-cols-3 grid-rows-3 gap-1.5 sm:hidden">
        {PAD.map(({ dir, label, Icon, cell }) => (
          <button
            key={dir}
            type="button"
            aria-label={label}
            onClick={() => {
              soundManager.playClick();
              onDirectionChange(dir);
            }}
            className={`${cell} flex h-14 w-14 items-center justify-center rounded-lg border border-line bg-panel active:bg-accent active:text-on-accent`}
          >
            <Icon className="h-7 w-7" />
          </button>
        ))}
      </div>
    </div>
  );
};
