import type { Metadata } from 'next';
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google';
import CursorAmbience from '@/components/CursorAmbience';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Faris Arinanta — Portfolio',
  description:
    'Portfolio of Faris Arinanta, Computer Engineering Student at Universitas Brawijaya, Assistant Coordinator at RES Lab. Specializing in Embedded Systems, IoT, and Data Engineering.',
  keywords: [
    'Faris Arinanta',
    'Computer Engineering',
    'Universitas Brawijaya',
    'Embedded Systems',
    'IoT',
    'Data Engineering',
    'RES Lab',
    'Portfolio',
  ],
  authors: [{ name: 'Faris Arinanta' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-brand-accent selection:text-brand-primary">
        <CursorAmbience />
        {children}
      </body>
    </html>
  );
}
