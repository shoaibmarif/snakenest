'use client';

import React, { useSyncExternalStore } from 'react';
import type { GameStatistics } from '@project/core';

interface HighScorePanelProps {
  statistics: GameStatistics;
}

const noSubscription = () => () => {};

export const HighScorePanel: React.FC<HighScorePanelProps> = ({ statistics }) => {
  // Saved stats only exist in the browser, so the first render has to match the prerendered zeros.
  const isClient = useSyncExternalStore(noSubscription, () => true, () => false);
  const { bestScores } = statistics;

  const groups = [
    {
      title: 'Best scores',
      rows: [
        ['Classic', bestScores.classic],
        ['Endless', bestScores.endless],
        ['Time Challenge', bestScores['time-challenge']],
        ['Obstacles', bestScores.obstacles],
      ],
    },
    {
      title: 'All time',
      rows: [
        ['Games played', statistics.totalGamesPlayed],
        ['Food eaten', statistics.totalFoodCollected],
        ['Longest snake', statistics.longestSnakeLength],
      ],
    },
  ] as const;

  return (
    <div>
      <h2 className="text-lg font-bold">Your records</h2>
      <p className="mt-1 text-sm text-muted">Saved in this browser only.</p>
      <div className="mt-3 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {groups.map(({ title, rows }) => (
          <div key={title}>
            <h3 className="text-sm font-semibold text-muted">{title}</h3>
            <dl className="mt-1 divide-y divide-line text-sm">
              {rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2">
                  <dt>{label}</dt>
                  <dd className="font-semibold tabular-nums">{isClient ? value || 0 : 0}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
};
