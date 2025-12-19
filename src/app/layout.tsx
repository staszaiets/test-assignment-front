import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.scss';

const clashGrotesk = localFont({
  src: '.././fonts/ClashGrotesk-Variable.woff2',
  variable: '--font-clash',
  weight: '200 700',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Salt AI Copy',
  description: 'Test assignment implementation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={clashGrotesk.variable}>{children}</body>
    </html>
  );
}
