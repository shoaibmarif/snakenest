import React, { useState } from 'react';
import { GAME_MODES, type GameState, type GameSettings } from '@project/core';
import { Play, RotateCcw, Share2, Check } from 'lucide-react';

interface GameOverlayProps {
  gameState: GameState;
  settings: GameSettings;
  onStart: () => void;
  onResume: () => void;
  onRestart: () => void;
}

const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-strong';
const secondary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-5 font-semibold text-ink hover:bg-raised';

export const GameOverlay: React.FC<GameOverlayProps> = ({
  gameState,
  settings,
  onStart,
  onResume,
  onRestart
}) => {
  const [copied, setCopied] = useState(false);

  if (gameState.status === 'playing') return null;

  const handleShare = async () => {
    const text = `🐍 I scored ${gameState.score} points on SnakeNest (${settings.gameMode} mode, ${settings.difficulty} difficulty)! Can you beat me? Play free: https://snakenest.netlify.app/`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'SnakeNest - Classic Retro Snake', text, url: 'https://snakenest.netlify.app/' });
        return;
      } catch {
        // Fallback to clipboard if share was cancelled or failed
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // clipboard access denied
      }
    }
  };

  const summary = (
    <p className="text-sm text-muted">
      {GAME_MODES.find((mode) => mode.id === settings.gameMode)?.name}, <span className="capitalize">{settings.difficulty}</span>
    </p>
  );

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center rounded-xl bg-page/90 p-5">
      <div className="flex w-full max-w-xs flex-col items-center gap-4 text-center">
        {gameState.status === 'game-over' || gameState.status === 'victory' ? (
          <>
            <div>
              <h2 className="font-heading text-lg font-bold">
                {gameState.isNewHighScore ? 'New high score' : gameState.status === 'victory' ? 'You filled the board' : 'Game over'}
              </h2>
              <p
                className={`font-heading text-6xl font-bold tabular-nums ${gameState.isNewHighScore ? 'text-accent' : ''}`}
              >
                {gameState.score}
              </p>
              {summary}
            </div>
            <dl className="grid w-full grid-cols-3 divide-x divide-line border-y border-line py-2">
              {[
                ['Best', gameState.highScore],
                ['Apples', gameState.foodCount],
                ['Time', `${Math.round(gameState.elapsedTimeSeconds)}s`]
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={onRestart} className={primary}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Play again
              </button>
              <button type="button" onClick={handleShare} className={secondary}>
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Share score'}
              </button>
            </div>
          </>
        ) : gameState.status === 'paused' ? (
          <>
            <div>
              <h2 className="font-heading text-2xl font-bold">Paused</h2>
              <p className="text-sm text-muted">Score {gameState.score}, level {gameState.level}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={onResume} className={primary}>
                <Play className="h-4 w-4" aria-hidden="true" />
                Resume
              </button>
              <button type="button" onClick={onRestart} className={secondary}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Restart
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <h2 className="font-heading text-2xl font-bold">Ready to play?</h2>
              <p className="text-sm text-muted">Steer with the arrow keys or WASD. On a phone, swipe the board.</p>
            </div>
            <button type="button" onClick={onStart} className={primary}>
              <Play className="h-4 w-4" aria-hidden="true" />
              Start game
            </button>
            {summary}
          </>
        )}
      </div>
    </div>
  );
};
