import React, { useEffect, useRef, useCallback } from 'react';
import type { GameState, GameSettings, Direction } from '@project/core';
import { useSwipeControls } from '../hooks/useSwipeControls';

interface GameBoardProps {
  gameState: GameState;
  settings: GameSettings;
  onDirectionChange: (dir: Direction) => void;
  onTogglePause: () => void;
  onStartOrRestart: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  gameState,
  settings,
  onDirectionChange
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Bind swipe controls directly to the container element
  useSwipeControls(containerRef, {
    onDirectionChange,
    isEnabled: settings.swipeEnabled && gameState.status === 'playing'
  });

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Set internal canvas resolution to high-DPI
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const isDark = settings.theme === 'dark';
    const gridSize = settings.gridSize;
    const cellSize = width / gridSize;
    const now = performance.now();

    // 1. Draw Arena Background
    ctx.fillStyle = isDark ? '#191d1a' : '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // 2. Draw grid dots
    if (settings.showGridLines) {
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.09)';
      const dotRadius = Math.max(0.75, cellSize * 0.04);
      for (let x = 1; x < gridSize; x++) {
        for (let y = 1; y < gridSize; y++) {
          ctx.beginPath();
          ctx.arc(x * cellSize, y * cellSize, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Very faint coordinate grid
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(15, 23, 42, 0.03)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, width, height);
    }

    // 3. Draw obstacles
    if (gameState.obstacles.length > 0) {
      for (const obs of gameState.obstacles) {
        const x = obs.x * cellSize;
        const y = obs.y * cellSize;
        const pad = cellSize * 0.08;
        const size = cellSize - pad * 2;

        ctx.fillStyle = isDark ? '#5b665d' : '#8b958d';
        ctx.beginPath();
        ctx.roundRect(x + pad, y + pad, size, size, cellSize * 0.2);
        ctx.fill();
      }
    }

    // 4. Draw food
    for (const item of gameState.food) {
      const centerX = (item.position.x + 0.5) * cellSize;
      const centerY = (item.position.y + 0.5) * cellSize;
      const baseRadius = cellSize * 0.38;

      // Smooth pulsing effect
      const pulse = settings.reducedMotion ? 1 : 1 + Math.sin(now / 220) * 0.09;
      const radius = baseRadius * pulse;

      ctx.save();
      ctx.translate(centerX, centerY);

      if (item.type === 'normal') {
        // Apple
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, radius * 0.1, radius * 0.9, 0, Math.PI * 2);
        ctx.fill();

        // Stem and leaf
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = cellSize * 0.08;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.7);
        ctx.quadraticCurveTo(radius * 0.15, -radius * 1.1, radius * 0.3, -radius * 1.05);
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.ellipse(radius * 0.35, -radius * 0.9, radius * 0.35, radius * 0.18, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === 'bonus') {
        // Star fruit
        const rot = settings.reducedMotion ? 0 : now / 800;
        ctx.rotate(rot);

        const spikes = 5;
        const outerR = radius * 1.15;
        const innerR = radius * 0.55;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        for (let s = 0; s < spikes * 2; s++) {
          const r = s % 2 === 0 ? outerR : innerR;
          const angle = (s * Math.PI) / spikes - Math.PI / 2;
          const sx = Math.cos(angle) * r;
          const sy = Math.sin(angle) * r;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();
      } else if (item.type === 'special') {
        // Gem
        const rot = settings.reducedMotion ? 0 : -now / 1000;
        ctx.rotate(rot);

        const sides = 6;
        const r = radius * 1.15;
        ctx.beginPath();
        for (let s = 0; s < sides; s++) {
          const angle = (s * Math.PI * 2) / sides;
          const sx = Math.cos(angle) * r;
          const sy = Math.sin(angle) * r;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();

        ctx.fillStyle = '#a855f7';
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.8);
        ctx.lineTo(r * 0.7, 0);
        ctx.lineTo(0, r * 0.8);
        ctx.lineTo(-r * 0.7, 0);
        ctx.closePath();
        ctx.stroke();
      }

      ctx.restore();
    }

    // 5. Draw snake
    const snake = gameState.snake;
    if (snake.length > 0) {
      const bodyWidth = cellSize * 0.78;

      ctx.save();
      ctx.strokeStyle = isDark ? '#22c55e' : '#16a34a';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = bodyWidth;

      for (let i = snake.length - 1; i >= 1; i--) {
        const curr = snake[i];
        const next = snake[i - 1];

        // Skip connection if wrapping around border in endless mode
        const isWrapping =
          Math.abs(curr.x - next.x) > 1 || Math.abs(curr.y - next.y) > 1;

        const x1 = (curr.x + 0.5) * cellSize;
        const y1 = (curr.y + 0.5) * cellSize;
        const x2 = (next.x + 0.5) * cellSize;
        const y2 = (next.y + 0.5) * cellSize;

        if (!isWrapping) {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else {
          // Just draw individual segment circle if wrapping
          ctx.fillStyle = ctx.strokeStyle;
          ctx.beginPath();
          ctx.arc(x1, y1, bodyWidth * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Head
      const head = snake[0];
      const hx = (head.x + 0.5) * cellSize;
      const hy = (head.y + 0.5) * cellSize;
      const headRadius = cellSize * 0.42;

      ctx.save();
      ctx.translate(hx, hy);

      // Rotate head canvas to active direction
      let angle = 0;
      if (gameState.direction === 'DOWN') angle = Math.PI / 2;
      else if (gameState.direction === 'LEFT') angle = Math.PI;
      else if (gameState.direction === 'UP') angle = -Math.PI / 2;
      ctx.rotate(angle);

      ctx.fillStyle = isDark ? '#4ade80' : '#15803d';
      ctx.beginPath();
      ctx.roundRect(-headRadius * 0.85, -headRadius, headRadius * 1.85, headRadius * 2, headRadius * 0.7);
      ctx.fill();

      // Cute tongue flick animation (every 3 seconds for 250ms)
      const tongueCycle = now % 3000;
      if (gameState.status === 'playing' && tongueCycle < 250) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = cellSize * 0.08;
        ctx.lineCap = 'round';
        const tongueLength = headRadius * 0.8;
        ctx.beginPath();
        ctx.moveTo(headRadius, 0);
        ctx.lineTo(headRadius + tongueLength, 0);
        // Forked tongue tip
        ctx.lineTo(headRadius + tongueLength + cellSize * 0.1, -cellSize * 0.08);
        ctx.moveTo(headRadius + tongueLength, 0);
        ctx.lineTo(headRadius + tongueLength + cellSize * 0.1, cellSize * 0.08);
        ctx.stroke();
      }

      // Expressive Visor Eyes
      const eyeOffsetX = headRadius * 0.25;
      const eyeOffsetY = headRadius * 0.52;
      const eyeR = cellSize * 0.14;
      const pupilR = cellSize * 0.07;

      // Sclera (Whites of eyes)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(eyeOffsetX, -eyeOffsetY, eyeR, 0, Math.PI * 2);
      ctx.arc(eyeOffsetX, eyeOffsetY, eyeR, 0, Math.PI * 2);
      ctx.fill();

      // Irises / Pupils tracking forward
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(eyeOffsetX + eyeR * 0.35, -eyeOffsetY, pupilR, 0, Math.PI * 2);
      ctx.arc(eyeOffsetX + eyeR * 0.35, eyeOffsetY, pupilR, 0, Math.PI * 2);
      ctx.fill();

      // Specular Light Sparkle in Eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(eyeOffsetX + eyeR * 0.45, -eyeOffsetY - pupilR * 0.3, pupilR * 0.45, 0, Math.PI * 2);
      ctx.arc(eyeOffsetX + eyeR * 0.45, eyeOffsetY - pupilR * 0.3, pupilR * 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.restore();
    }

    ctx.restore();
  }, [gameState, settings]);

  // Dynamically re-render whenever the container element changes dimensions or device orientation changes
  useEffect(() => {
    render();

    const container = containerRef.current;
    if (!container) return;

    let animId: number;
    const triggerResize = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(() => {
        render();
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      triggerResize();
    });

    resizeObserver.observe(container);
    window.addEventListener('resize', triggerResize);
    window.addEventListener('orientationchange', triggerResize);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', triggerResize);
      window.removeEventListener('orientationchange', triggerResize);
    };
  }, [render]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square rounded-xl overflow-hidden border border-line bg-panel touch-none select-none"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-pointer"
        aria-label="Snake Game interactive canvas board"
        role="img"
      >
        Your browser does not support HTML5 Canvas. Please update to a modern browser to play Snake Game.
      </canvas>
    </div>
  );
};
