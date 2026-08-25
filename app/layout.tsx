import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: 'Star Wars Zero Company™',
  description: 'Command an elite squad in Star Wars Zero Company, a single-player turn-based tactics game.',
  openGraph: {
    title: 'Star Wars Zero Company™',
    description: 'Every move counts. Command an elite squad in a single-player turn-based tactics game.',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Star Wars Zero Company™',
    description: 'Every move counts. Command an elite squad in a single-player turn-based tactics game.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
