import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CATEGORIES, GAME_MODE_ITEMS } from '../../config/registry';
import { buildCategoryMetadata, buildCategoryJsonLd } from '../../lib/seo';
import { ShieldAlert, Infinity, Timer, Boxes } from 'lucide-react';

export const metadata: Metadata = buildCategoryMetadata(CATEGORIES.modes);

const ICON_MAP = {
  classic: ShieldAlert,
  endless: Infinity,
  'time-challenge': Timer,
  obstacles: Boxes
};

const COMPARISON = [
  ['Hitting a wall', 'Ends the game', 'Comes out the other side', 'Ends the game', 'Ends the game'],
  ['Hitting yourself', 'Ends the game', 'Ends the game', 'Ends the game', 'Ends the game'],
  ['Time limit', 'None', 'None', '60s, +3s per food', 'None'],
  ['Obstacles', 'None', 'None', 'None', '4 maze layouts'],
  ['Difficulty multiplier', '1.0× to 2.0×', '1.0× to 2.0×', '1.0× to 2.0×', '1.0× to 2.0×'],
];

export default function ModesHubPage() {
  const category = CATEGORIES.modes;
  const jsonLd = buildCategoryJsonLd(category, GAME_MODE_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
        <Breadcrumbs items={[{ name: 'Game Modes', url: '/modes' }]} />

        <header>
          <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">Snake game modes</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            There are 4 ways to play. Classic ends when you hit a wall, Endless lets you pass through it,
            Time Challenge runs against a clock, and Obstacles puts a maze in the way.
          </p>
        </header>

        <section aria-label="Available game modes" className="grid gap-4 md:grid-cols-2">
          {GAME_MODE_ITEMS.map((mode) => {
            const Icon = ICON_MAP[mode.id as keyof typeof ICON_MAP] || ShieldAlert;

            return (
              <article key={mode.id} className="flex flex-col rounded-xl border border-line bg-panel p-6">
                <h2 className="flex items-center gap-3 font-heading text-xl font-bold text-ink">
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                  <Link href={mode.canonicalPath} className="hover:text-accent">
                    {mode.name}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{mode.description}</p>
                <ul className="mt-4 mb-6 list-disc space-y-1 pl-5 text-sm text-ink marker:text-muted">
                  {mode.features.slice(0, 3).map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
                <Link
                  href={mode.canonicalPath}
                  className="mt-auto inline-flex min-h-11 items-center justify-center self-start rounded-lg border border-line px-5 font-semibold text-ink hover:bg-raised"
                >
                  Play {mode.name}
                </Link>
              </article>
            );
          })}
        </section>

        <section aria-labelledby="compare-modes">
          <h2 id="compare-modes" className="font-heading text-2xl font-bold text-ink">
            Compare the modes
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-panel">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  {['Rule', 'Classic', 'Endless', 'Time Challenge', 'Obstacles'].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                {COMPARISON.map(([rule, ...values]) => (
                  <tr key={rule}>
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">
                      {rule}
                    </th>
                    {values.map((value, i) => (
                      <td key={i} className="px-4 py-3">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
