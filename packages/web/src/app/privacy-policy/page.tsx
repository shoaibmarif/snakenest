import type { Metadata } from 'next';
import { PrivacyPolicy } from '../../components/PrivacyPolicy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'What SnakeNest saves in your browser, how the site uses Google Analytics and cookies, and what happens when you email the developer.',
  alternates: {
    canonical: 'https://snakenest.vercel.app/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
