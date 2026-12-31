import React from 'react';
import Link from 'next/link';
import type { RegistryItem } from '../config/registry';

interface ItemDetailsProps {
  item: RegistryItem;
  relatedItems: RegistryItem[];
  relatedTitle: string;
  allHref: string;
  allLabel: string;
}

/** The written half of a mode or tool page: description, features, steps, questions, related links. */
export const ItemDetails: React.FC<ItemDetailsProps> = ({ item, relatedItems, relatedTitle, allHref, allLabel }) => (
  <>
    <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[3fr_2fr]">
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-ink">About {item.name}</h2>
        <p className="max-w-prose leading-relaxed text-muted">{item.longDescription}</p>
        <ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
          {item.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-ink">How it works</h2>
        <ol className="space-y-4">
          {item.howToSteps.map((step) => (
            <li key={step.step}>
              <h3 className="font-semibold text-ink">{step.step}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.instruction}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>

    {item.faqs.length > 0 && (
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-ink">Questions</h2>
        <dl className="divide-y divide-line border-y border-line">
          {item.faqs.map((faq) => (
            <div key={faq.question} className="grid gap-1 py-4 md:grid-cols-[2fr_3fr] md:gap-8">
              <dt className="font-semibold text-ink">{faq.question}</dt>
              <dd className="leading-relaxed text-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    )}

    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-heading text-2xl font-bold text-ink">{relatedTitle}</h2>
        <Link href={allHref} className="shrink-0 font-semibold text-accent hover:underline">
          {allLabel}
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {relatedItems.map((rel) => (
          <Link
            key={rel.id}
            href={rel.canonicalPath}
            className="rounded-xl border border-line bg-panel p-4 hover:bg-raised"
          >
            <span className="block font-semibold text-ink">{rel.name}</span>
            <span className="mt-1 block text-sm text-muted">{rel.shortDesc}</span>
          </Link>
        ))}
      </div>
    </section>
  </>
);
