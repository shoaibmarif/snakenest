import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOOL_ITEMS, getItemBySlug, getRelatedItems } from '../../../config/registry';
import { buildItemMetadata, buildItemJsonLd } from '../../../lib/seo';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { ToolClientRunner } from './ToolClientRunner';
import { ItemDetails } from '../../../components/ItemDetails';

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TOOL_ITEMS.map((item) => ({
    slug: item.slug
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item || item.category !== 'tools') {
    return {};
  }
  return buildItemMetadata(item);
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item || item.category !== 'tools') {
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
              { name: 'Developer Tools', url: '/tools' },
              { name: item.name, url: item.canonicalPath }
            ]}
          />
          <header className="space-y-2">
            <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">{item.name}</h1>
            <p className="max-w-2xl leading-relaxed text-muted">{item.description}</p>
          </header>
        </div>

        <ToolClientRunner toolSlug={item.slug} />

        <ItemDetails
          item={item}
          relatedItems={relatedItems}
          relatedTitle="Other tools"
          allHref="/tools"
          allLabel="All tools"
        />
      </main>
    </>
  );
}
