'use client';

import React from 'react';
import { useGame } from '../context/GameContext';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { GameBoard } from '../components/GameBoard';
import { ScoreBoard } from '../components/ScoreBoard';
import { GameOverlay } from '../components/GameOverlay';
import { GameControls } from '../components/GameControls';
import { GameModeSelector } from '../components/GameModeSelector';
import { DifficultySelector } from '../components/DifficultySelector';
import { HighScorePanel } from '../components/HighScorePanel';
import { Instructions } from '../components/Instructions';
import Link from 'next/link';
import { GAME_MODES, DEV_TOOLS } from '../config/registry';

export default function HomePage() {
  const {
    gameState,
    settings,
    statistics,
    changeDirection,
    startGame,
    togglePause,
    restartGame,
    setGameMode,
    setDifficulty,
    isSettingsOpen,
  } = useGame();

  // Bind Keyboard Controls
  useKeyboardControls({
    onDirectionChange: changeDirection,
    onTogglePause: togglePause,
    onStartOrRestart: () => {
      if (gameState.status === 'ready' || gameState.status === 'game-over') {
        startGame();
      }
    },
    isEnabled: !isSettingsOpen,
  });

  const isPlaying = gameState.status === 'playing';

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Snake Game Online</h1>
        <p className="mt-2 max-w-xl text-muted">
          Eat the food, grow longer and don&apos;t crash. Four modes, four speeds, nothing to install.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-12">
        <section aria-label="Game Board Arena" className="flex w-full flex-col items-center gap-4">
          <ScoreBoard gameState={gameState} settings={settings} />
          <div className="relative w-full max-w-[min(100%,460px)] lg:max-w-none">
            <GameBoard
              gameState={gameState}
              settings={settings}
              onDirectionChange={changeDirection}
              onTogglePause={togglePause}
              onStartOrRestart={startGame}
            />
            <GameOverlay
              gameState={gameState}
              settings={settings}
              onStart={startGame}
              onResume={togglePause}
              onRestart={restartGame}
            />
          </div>
          <GameControls
            status={gameState.status}
            onDirectionChange={changeDirection}
            onTogglePause={togglePause}
            onRestart={restartGame}
          />
        </section>

        <aside aria-label="Game settings and records" className="w-full space-y-8">
          <section id="mode-selector-section" className="space-y-8">
            <GameModeSelector currentMode={settings.gameMode} onSelectMode={setGameMode} disabled={isPlaying} />
            <DifficultySelector
              currentDifficulty={settings.difficulty}
              onSelectDifficulty={setDifficulty}
              disabled={isPlaying}
            />
          </section>
          <section id="leaderboard">
            <HighScorePanel statistics={statistics} />
          </section>
        </aside>
      </div>

      <div className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
        {[
          { title: 'Game modes', all: 'All game modes', base: '/modes', items: GAME_MODES },
          { title: 'Developer tools', all: 'All developer tools', base: '/tools', items: DEV_TOOLS },
        ].map(({ title, all, base, items }) => (
          <section key={base}>
            <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.slug}>
                  <Link href={`${base}/${item.slug}`} className="group block py-4">
                    <h3 className="font-semibold group-hover:text-accent">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted">{item.shortDesc}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={base}
              className="mt-4 inline-block py-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              {all}
            </Link>
          </section>
        ))}
      </div>

      <section id="how-to-play" className="mt-16 scroll-mt-20 border-t border-line pt-12">
        <Instructions />
      </section>
    </main>
  );
}
