import React from 'react';

const linkClass = 'font-semibold text-accent underline underline-offset-4 hover:text-accent-strong';

export const PrivacyPolicy: React.FC = () => (
  <article className="mx-auto w-full max-w-3xl space-y-8 py-10 leading-relaxed text-muted [&_h2]:font-heading [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
    <header>
      <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">Privacy policy</h1>
      <p className="mt-2 text-sm">Effective September 2026. Last updated September 16, 2026.</p>
      <p className="mt-6 text-lg text-ink">
        SnakeNest does not collect, store or sell information that identifies you. Your game state,
        preferences and high scores stay on your device.
      </p>
    </header>

    <section>
      <h2>Local storage</h2>
      <p>The game uses your browser&apos;s localStorage to keep:</p>
      <ul className="my-3 list-disc space-y-1 pl-5">
        <li>high scores for all 4 game modes</li>
        <li>player statistics: games played, food eaten and lifetime records</li>
        <li>preferences such as theme, mute and swipe controls</li>
      </ul>
      <p>
        This data never leaves your browser and is never sent to a server. You can delete it from the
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
      <h2>Analytics</h2>
      <p>
        We use Google Analytics with anonymized traffic data to understand performance, device
        compatibility and stability. Your identity is not tied to your gameplay.
      </p>
    </section>

    <section>
      <h2>Contact</h2>
      <p>
        SnakeNest is open source under the MIT License. For questions, reach the developer on{' '}
        <a href="https://github.com/shoaibmarif" target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </a>{' '}
        or{' '}
        <a href="https://www.linkedin.com/in/shoaibmarif/" target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </a>
        .
      </p>
    </section>
  </article>
);
