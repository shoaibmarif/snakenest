import React from 'react';

export const infoLinkClass = 'font-semibold text-accent underline underline-offset-4 hover:text-accent-strong';

interface InfoPageProps {
  title: string;
  intro: string;
  updated?: string;
  children: React.ReactNode;
}

export const InfoPage: React.FC<InfoPageProps> = ({ title, intro, updated, children }) => (
  <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <article className="mx-auto w-full max-w-3xl space-y-8 py-10 leading-relaxed text-muted [&_h2]:font-heading [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
      <header>
        <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
        {updated && <p className="mt-2 text-sm">Last updated {updated}.</p>}
        <p className="mt-6 text-lg text-ink">{intro}</p>
      </header>
      {children}
    </article>
  </main>
);
