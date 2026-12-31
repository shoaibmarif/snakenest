import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoPage, infoLinkClass } from '../../components/InfoPage';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Report a SnakeNest bug, suggest a game mode or ask the developer a question.',
  alternates: { canonical: 'https://snakenest.vercel.app/contact' },
};

const fieldClass = 'mt-2 block w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-base text-ink';

export default function ContactPage() {
  return (
    <InfoPage title="Contact" intro="Report a bug, suggest a game mode or ask a question.">
      {/* The site has no server, so the browser passes the fields to GitHub's new-issue page. */}
      <form
        action="https://github.com/shoaibmarif/snakenest/issues/new"
        method="get"
        target="_blank"
        rel="noopener noreferrer"
        className="space-y-5"
      >
        <div>
          <label htmlFor="contact-subject" className="font-semibold text-ink">
            Subject
          </label>
          <input id="contact-subject" name="title" type="text" required maxLength={120} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-message" className="font-semibold text-ink">
            Message
          </label>
          <textarea
            id="contact-message"
            name="body"
            required
            rows={7}
            maxLength={2000}
            aria-describedby="contact-help"
            className={fieldClass}
          />
          <p id="contact-help" className="mt-2 text-sm">
            For a bug, include the game mode, your device and your browser.
          </p>
        </div>
        <p>
          The button opens GitHub in a new tab with your message filled in. You post it there with a free
          GitHub account. Posts are public, so leave out anything private.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-strong"
        >
          Continue on GitHub
        </button>
      </form>

      <section>
        <h2>No GitHub account?</h2>
        <p>
          Message Shoaib M. Arif on{' '}
          <a href="https://www.linkedin.com/in/shoaibmarif/" target="_blank" rel="noopener noreferrer" className={infoLinkClass}>
            LinkedIn
          </a>
          . The{' '}
          <Link href="/privacy-policy" className={infoLinkClass}>
            privacy policy
          </Link>{' '}
          explains what happens to the data on this site.
        </p>
      </section>
    </InfoPage>
  );
}
