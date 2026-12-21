import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'MusicX — your music space', description: 'Discover, collect and listen to music with MusicX.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
