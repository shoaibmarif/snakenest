import React from 'react';
import { SPONSORS } from '../config/sponsors';

export const SponsorCard: React.FC = () => (
  <aside aria-label="Sponsors" className="rounded-xl border border-line bg-panel px-4 py-3 text-sm sm:px-5">
    <p className="text-muted">Sponsors</p>
    <ul className="mt-1 grid gap-x-8 sm:grid-cols-2">
      {SPONSORS.map(({ name, url, description }) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="group block py-1.5">
            <span className="font-semibold text-ink group-hover:text-accent">{name}</span>
            <span className="block text-muted">{description}</span>
          </a>
        </li>
      ))}
    </ul>
  </aside>
);
