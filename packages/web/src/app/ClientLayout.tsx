'use client';

import React from 'react';
import { GameProvider, useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SettingsPanel } from '../components/SettingsPanel';

function LayoutShell({ children }: { children: React.ReactNode }) {
  const {
    settings,
    toggleSound,
    toggleTheme,
    isSettingsOpen,
    setIsSettingsOpen,
    updateSetting,
    resetData,
  } = useGame();


  return (
    <div
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-page text-ink"
    >
      <Header
        settings={settings}
        onToggleSound={toggleSound}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <div className="flex-1 flex flex-col">{children}</div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSetting={updateSetting}
        onResetData={resetData}
      />

      <Footer />
    </div>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <GameProvider>
      <LayoutShell>{children}</LayoutShell>
    </GameProvider>
  );
}
