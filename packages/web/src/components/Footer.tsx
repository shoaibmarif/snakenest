'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { GAME_MODES } from '../config/registry';
import { SPONSORS } from '../config/sponsors';
import { Logo } from './Logo';

const LINK = 'text-muted transition-colors hover:text-ink';

export const Footer: React.FC = () => (
  <footer className="mt-16 w-full border-t border-line text-sm">
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="SnakeNest Home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs leading-relaxed text-muted">
            A free snake game that runs in your browser. Scores and settings stay on your device.
          </p>
          <div className="mt-4 flex gap-5">
            <a
              href="https://github.com/shoaibmarif/snakenest"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SnakeNest source code on GitHub"
              className={`inline-flex items-center gap-2 py-1 ${LINK}`}
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shoaibmarif/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shoaib M. Arif LinkedIn Profile"
              className={`inline-flex items-center gap-2 py-1 ${LINK}`}
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div>
          <Link href="/modes" className="font-semibold text-ink hover:underline">
            Game modes
          </Link>
          <ul className="mt-3 space-y-2.5">
            {GAME_MODES.map((item) => (
              <li key={item.slug}>
                <Link href={item.canonicalPath} className={LINK}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-ink">Sponsors</p>
          <ul className="mt-3 space-y-2.5">
            {SPONSORS.map(({ name, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-ink">Site</p>
          <ul className="mt-3 space-y-2.5">
            <li>
              <Link href="/contact" className={LINK}>
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className={LINK}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={LINK}>
                Terms and conditions
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className={LINK}>
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-1 border-t border-line pt-6 text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} SnakeNest. MIT licensed.</p>
        <p>Made by Shoaib M. Arif</p>
      </div>
    </div>
  </footer>
);
