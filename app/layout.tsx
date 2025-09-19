import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PitchBridge - Bridge Your Startup\'s Credibility Gap',
  description: 'Empowers early-stage founders by providing tailored mentorship, feedback, and investor connections, enhancing founder readiness and investor confidence.',
  keywords: ['startup', 'founders', 'investors', 'mentorship', 'pitch deck', 'funding'],
  authors: [{ name: 'PitchBridge Team' }],
  openGraph: {
    title: 'PitchBridge - Bridge Your Startup\'s Credibility Gap',
    description: 'Connect with investors and mentors to enhance your startup\'s credibility',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
