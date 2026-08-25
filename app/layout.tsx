import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: 'Yet Another Zombie Survivors Wiki — Builds & Teams',
  description: 'Find current Yet Another Zombie Survivors guides for beginner tips, best teams, tier lists, builds, character skills, map unlocks, and platform status.',
  keywords: ['yet another zombie survivors wiki','guide','best team','tier list','builds','characters'],
  openGraph: { title:'Yet Another Zombie Survivors Wiki & Guide', description:'Explore our Yet Another Zombie Survivors wiki for beginner tips, best teams, tier lists, builds, characters, map unlocks, platforms, and price guides.', images:['/og.png'] },
  twitter: { card:'summary_large_image', title:'Yet Another Zombie Survivors Wiki & Guide', description:'Explore our Yet Another Zombie Survivors wiki for beginner tips, best teams, tier lists, builds, characters, map unlocks, platforms, and price guides.', images:['/og.png'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
