import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GAME_MODE_ITEMS, getItemBySlug, getRelatedItems } from '../../../config/registry';
import { buildItemMetadata, buildItemJsonLd } from '../../../lib/seo';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { ModeGameArena } from './ModeGameArena';
import { ItemDetails } from '../../../components/ItemDetails';
import { SponsorCard } from '../../../components/SponsorCard';

interface ModePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GAME_MODE_ITEMS.map((item) => ({
    slug: item.slug
  }));
}

export async function generateMetadata({ params }: ModePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) {
    return {};
  }
  return buildItemMetadata(item);
}

export default async function ModePage({ params }: ModePageProps) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item || !item.modeId) {
    notFound();
  }

  const jsonLd = buildItemJsonLd(item);
  const relatedItems = getRelatedItems(item);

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
          <Breadcrumbs
            items={[
              { name: 'Game Modes', url: '/modes' },
              { name: item.name, url: item.canonicalPath }
            ]}
          />
          <header className="space-y-2">
            <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">{item.name}</h1>
            <p className="max-w-2xl leading-relaxed text-muted">{item.description}</p>
          </header>
        </div>

        <SponsorCard />

        <ModeGameArena initialMode={item.modeId} />

        <ItemDetails
          item={item}
          relatedItems={relatedItems}
          relatedTitle="Other modes"
          allHref="/modes"
          allLabel="All modes"
        />
      </main>
    </>
  );
}
