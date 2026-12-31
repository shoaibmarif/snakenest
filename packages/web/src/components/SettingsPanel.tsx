'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { GameSettings } from '@project/core';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: GameSettings;
  onUpdateSetting: <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => void;
  onResetData: () => void;
}

const SWITCHES = [
  { key: 'soundEnabled', label: 'Sound effects', hint: 'Eating, turning and game over' },
  { key: 'showGridLines', label: 'Grid lines', hint: 'Show the cells on the board' },
  { key: 'swipeEnabled', label: 'Swipe to turn', hint: 'Steer by swiping on a touch screen' },
  { key: 'reducedMotion', label: 'Reduce motion', hint: 'Turn off animations and particles' },
] as const;

const choiceClass = (active: boolean) =>
  `min-h-10 flex-1 rounded-md px-3 text-sm font-semibold ${
    active ? 'bg-panel text-ink border border-line' : 'text-muted hover:text-ink'
  }`;

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSetting,
  onResetData,
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleConfirmReset = () => {
    onResetData();
    setShowConfirmReset(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="w-full max-w-md rounded-xl border border-line bg-panel text-ink"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="settings-title" className="font-heading text-lg font-bold">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] divide-y divide-line overflow-y-auto px-5">
          <div className="py-4">
            <p className="mb-2 text-sm font-semibold">Theme</p>
            <div className="flex gap-1 rounded-lg bg-raised p-1">
              {(['light', 'dark'] as const).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  aria-pressed={settings.theme === theme}
                  onClick={() => onUpdateSetting('theme', theme)}
                  className={choiceClass(settings.theme === theme)}
                >
                  {theme === 'light' ? 'Light' : 'Dark'}
                </button>
              ))}
            </div>
          </div>

          <div className="py-4">
            <p className="mb-2 text-sm font-semibold">Grid size</p>
            <div className="flex gap-1 rounded-lg bg-raised p-1">
              {([15, 20, 25] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={settings.gridSize === size}
                  onClick={() => onUpdateSetting('gridSize', size)}
                  className={choiceClass(settings.gridSize === size)}
                >
                  {size} × {size}
                </button>
              ))}
            </div>
          </div>

          {SWITCHES.map(({ key, label, hint }) => (
            <div key={key} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm font-semibold">{label}</p>
                <p className="text-sm text-muted">{hint}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings[key]}
                aria-label={label}
                onClick={() => onUpdateSetting(key, !settings[key])}
                className={`flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 ${
                  settings[key] ? 'justify-end border-accent bg-accent' : 'justify-start border-line bg-raised'
                }`}
              >
                <span className={`h-5 w-5 rounded-full ${settings[key] ? 'bg-on-accent' : 'bg-muted'}`} />
              </button>
            </div>
          ))}

          <div className="py-4">
            {showConfirmReset ? (
              <>
                <p className="text-sm">
                  This deletes all high scores, best runs and personal records permanently.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="min-h-10 flex-1 rounded-lg border border-danger px-3 text-sm font-semibold text-danger hover:bg-raised"
                  >
                    Delete everything
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfirmReset(false)}
                    className="min-h-10 flex-1 rounded-lg border border-line px-3 text-sm font-semibold hover:bg-raised"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmReset(true)}
                className="min-h-10 text-sm font-semibold text-danger hover:underline"
              >
                Reset scores and data
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
