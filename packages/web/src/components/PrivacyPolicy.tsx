import React from 'react';
import Link from 'next/link';
import { InfoPage, infoLinkClass } from './InfoPage';

export const PrivacyPolicy: React.FC = () => (
  <InfoPage
    title="Privacy policy"
    updated="December 31, 2026"
    intro="SnakeNest has no accounts. Your scores and settings stay on your device, and Google's analytics tools count visits to the site."
  >
    <section>
      <h2>Local storage</h2>
      <p>The game uses your browser&apos;s localStorage to keep:</p>
      <ul className="my-3 list-disc space-y-1 pl-5">
        <li>high scores for all 4 game modes</li>
        <li>player statistics: games played, food eaten and lifetime records</li>
        <li>preferences such as theme, mute and swipe controls</li>
      </ul>
      <p>
        The game does not send this data to a server. You can delete it from the
        Settings panel or by clearing your browser data.
      </p>
    </section>

    <section>
      <h2>Sound</h2>
      <p>
        Sound effects are generated in your browser with the Web Audio API. No audio files are
        downloaded, audio use is not tracked, and sound works offline once the page has loaded.
      </p>
    </section>

    <section>
      <h2>Analytics and cookies</h2>
      <p>
        The site loads Google Tag Manager and Google Analytics to count visits and see which pages and
        devices people use. Google may set cookies and receives technical data such as your IP address,
        browser and the page you opened. You can block this with your browser&apos;s cookie settings or{' '}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className={infoLinkClass}>
          Google&apos;s opt-out add-on
        </a>
        . See{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={infoLinkClass}>
          Google&apos;s privacy policy
        </a>{' '}
        for how it uses the data.
      </p>
    </section>

    <section>
      <h2>Contact form</h2>
      <p>
        SnakeNest does not store what you type in the contact form. When you press the button, your browser
        passes the subject and message to GitHub, where you decide whether to post them publicly.
        GitHub&apos;s own privacy policy applies there.
      </p>
    </section>

    <section>
      <h2>Sponsor links</h2>
      <p>
        Sponsor links open other websites, which have their own privacy policies.
      </p>
    </section>

    <section>
      <h2>Questions</h2>
      <p>
        Use the{' '}
        <Link href="/contact" className={infoLinkClass}>
          contact page
        </Link>
        .
      </p>
    </section>
  </InfoPage>
);
