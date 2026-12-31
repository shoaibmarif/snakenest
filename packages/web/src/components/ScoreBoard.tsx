'use client';

import React from 'react';
import type { GameSettings, GameState } from '@project/core';

interface ScoreBoardProps {
  gameState: GameState;
  settings: GameSettings;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ gameState, settings }) => {
  const isTimed = settings.gameMode === 'time-challenge';
  const isRecord = gameState.isNewHighScore && gameState.score > 0;
  const isLowTime = isTimed && gameState.timeRemainingSeconds <= 10;

  const cells = [
    { label: 'Score', value: gameState.score },
    { label: isRecord ? 'New best' : 'Best', value: gameState.highScore, tone: isRecord ? 'text-accent' : '' },
    isTimed
      ? { label: 'Time left', value: `${gameState.timeRemainingSeconds}s`, tone: isLowTime ? 'text-danger' : '' }
      : { label: 'Apples', value: gameState.foodCount },
    { label: 'Level', value: gameState.level },
  ];

  return (
    <dl className="grid w-full max-w-[min(100%,460px)] grid-cols-4 divide-x divide-line rounded-lg border border-line bg-panel lg:max-w-none">
      {cells.map(({ label, value, tone = '' }) => (
        <div key={label} className="px-3 py-2.5 sm:px-4">
          <dt className="text-xs text-muted sm:text-sm">{label}</dt>
          <dd className={`font-heading text-xl font-bold tabular-nums sm:text-2xl ${tone}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
};
