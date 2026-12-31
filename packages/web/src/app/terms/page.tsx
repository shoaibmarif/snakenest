import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoPage, infoLinkClass } from '../../components/InfoPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms for playing SnakeNest: fair use, your saved scores, sponsor links and liability.',
  alternates: { canonical: 'https://snakenest.vercel.app/terms' },
};

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms and conditions"
      updated="December 31, 2026"
      intro="These terms apply when you use the SnakeNest website. If you do not agree with them, please do not use it."
    >
      <section>
        <h2>Using the site</h2>
        <p>
          SnakeNest is free to play and needs no account. Please do not try to disrupt the site or use it
          for anything unlawful.
        </p>
      </section>
      <section>
        <h2>Scores and settings</h2>
        <p>
          Your scores and settings are saved only in your browser. Clearing your browser data deletes them,
          and we cannot restore them. The{' '}
          <Link href="/privacy-policy" className={infoLinkClass}>
            privacy policy
          </Link>{' '}
          covers how data is handled.
        </p>
      </section>
      <section>
        <h2>Source code</h2>
        <p>
          The code is on{' '}
          <a href="https://github.com/shoaibmarif/snakenest" target="_blank" rel="noopener noreferrer" className={infoLinkClass}>
            GitHub
          </a>{' '}
          under the MIT License. That license governs copying and reusing it.
        </p>
      </section>
      <section>
        <h2>Sponsors and other links</h2>
        <p>
          The site links to sponsors and other websites. Their owners are responsible for their content and
          terms.
        </p>
      </section>
      <section>
        <h2>No warranty</h2>
        <p>
          The site is provided as is, without warranties of any kind, and may change or go offline at any
          time. To the extent the law allows, the developer is not liable for losses that result from using
          it.
        </p>
      </section>
      <section>
        <h2>Changes and questions</h2>
        <p>
          These terms may change, and the current version is always on this page. Send questions through the{' '}
          <Link href="/contact" className={infoLinkClass}>
            contact page
          </Link>
          .
        </p>
      </section>
    </InfoPage>
  );
}
