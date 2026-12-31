import React from 'react';
import Link from 'next/link';

export const NotFoundPage: React.FC = () => (
  <div className="py-20 text-center">
    <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">Page not found</h1>
    <p className="mt-3 text-muted">The address may be mistyped, or the page has moved.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-strong"
      >
        Back to the game
      </Link>
      <Link
        href="/#how-to-play"
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-panel px-5 font-semibold text-ink hover:bg-raised"
      >
        How to play
      </Link>
    </div>
  </div>
);
