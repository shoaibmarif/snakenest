'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Settings, Sun, Volume2, VolumeX, X } from 'lucide-react';
import type { GameSettings } from '@project/core';
import { GAME_MODES, DEV_TOOLS } from '../config/registry';
import { Logo } from './Logo';

interface HeaderProps {
  settings: GameSettings;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

const NAV_LINKS = [
  { href: '/', label: 'Play' },
  { href: '/modes', label: 'Game modes' },
  { href: '/tools', label: 'Developer tools' },
  { href: '/#how-to-play', label: 'How to play' },
];

const ICON_BUTTON =
  'flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-ink';

export const Header: React.FC<HeaderProps> = ({
  settings,
  onToggleSound,
  onToggleTheme,
  onOpenSettings,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDark = settings.theme === 'dark';
  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : !href.includes('#') && pathname.startsWith(href);

  const menuGroups = [
    { title: 'Game modes', base: '/modes', items: GAME_MODES },
    { title: 'Developer tools', base: '/tools', items: DEV_TOOLS },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="SnakeNest Home"
        >
          <Logo />
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(href) ? 'page' : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-ink ${
                isCurrent(href) ? 'bg-raised text-ink' : 'text-muted'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <button
            type="button"
            onClick={onToggleSound}
            className={ICON_BUTTON}
            aria-label={settings.soundEnabled ? 'Mute Audio' : 'Unmute Audio'}
          >
            {settings.soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className={ICON_BUTTON}
            aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button type="button" onClick={onOpenSettings} className={ICON_BUTTON} aria-label="Open Game Settings">
            <Settings className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className={`${ICON_BUTTON} md:hidden`}
            aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-line bg-page px-4 py-4 md:hidden"
        >
          <Link href="/" onClick={closeMenu} className="block py-3 text-lg font-semibold text-ink">
            Play
          </Link>
          {menuGroups.map(({ title, base, items }) => (
            <div key={base} className="border-t border-line py-3">
              <Link href={base} onClick={closeMenu} className="block py-2 text-lg font-semibold text-ink">
                {title}
              </Link>
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={`${base}/${item.slug}`}
                  onClick={closeMenu}
                  className="block py-2.5 text-base text-muted"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/#how-to-play"
            onClick={closeMenu}
            className="block border-t border-line py-4 text-lg font-semibold text-ink"
          >
            How to play
          </Link>
        </nav>
      )}
    </header>
  );
};
