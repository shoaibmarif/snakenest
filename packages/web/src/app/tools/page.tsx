import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CATEGORIES, TOOL_ITEMS } from '../../config/registry';
import { buildCategoryMetadata, buildCategoryJsonLd } from '../../lib/seo';
import { Link2, FileText, Hash } from 'lucide-react';

export const metadata: Metadata = buildCategoryMetadata(CATEGORIES.tools);

const ICON_MAP = {
  'slug-generator': Link2,
  'text-analyzer': FileText,
  'hash-generator': Hash
};

export default function ToolsHubPage() {
  const category = CATEGORIES.tools;
  const jsonLd = buildCategoryJsonLd(category, TOOL_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
        <div className="space-y-4">
          <Breadcrumbs items={[{ name: 'Developer Tools', url: '/tools' }]} />
          <header className="space-y-2">
            <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">Developer tools</h1>
            <p className="max-w-2xl leading-relaxed text-muted">
              Three small text tools. They run in your browser, so what you type stays on your device.
            </p>
          </header>
        </div>

        <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
          {TOOL_ITEMS.map((tool) => {
            const Icon = ICON_MAP[tool.slug as keyof typeof ICON_MAP] || FileText;
            return (
              <li key={tool.id}>
                <Link href={tool.canonicalPath} className="flex gap-4 p-5 hover:bg-raised sm:p-6">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block font-heading text-lg font-bold text-ink">{tool.name}</span>
                    <span className="mt-1 block max-w-prose leading-relaxed text-muted">{tool.description}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
