import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const heading = localFont({
  src: './fonts/norteam-norteam-01-400.otf',
  variable: '--font-heading',
  display: 'swap'
});

const body = Inter({
  weight: ['400', '500', '600', '700', '900'],
  subsets: ['latin'],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'Live Event Platform',
  description: 'Responsive live event listing and streaming UI'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden overscroll-x-none">
      <body className={`${heading.variable} ${body.variable} max-w-[100vw] overflow-x-hidden overscroll-x-none font-body`}>
        {children}
      </body>
    </html>
  );
}
