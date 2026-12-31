import type { Metadata } from 'next';
import { InfoPage, infoLinkClass } from '../../components/InfoPage';

const EMAIL = 'shoaibmuhammadarif@gmail.com';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email the SnakeNest developer to report a bug, suggest a game mode or ask a question.',
  alternates: { canonical: 'https://snakenest.vercel.app/contact' },
};

export default function ContactPage() {
  return (
    <InfoPage title="Contact" intro="Report a bug, suggest a game mode or ask a question.">
      <p>
        Email{' '}
        <a href={`mailto:${EMAIL}`} className={`${infoLinkClass} break-words`}>
          {EMAIL}
        </a>
        . For a bug, include the game mode, your device and your browser.
      </p>
    </InfoPage>
  );
}
