import type { Metadata } from 'next';
import { Barlow_Condensed, Hanken_Grotesk } from 'next/font/google';
import './globals.css';

// Display: clean condensed capitals in the same family of shapes as the logo's wordmark.
// Body: a plain, warm grotesk.
const displayFace = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display-face',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
});

const introGate = `(function(){try{var replay=location.search.indexOf('intro')>-1;if(!replay&&(location.hash||sessionStorage.getItem('bh-intro'))){document.documentElement.dataset.intro='skip'}}catch(e){}})()`;

export const metadata: Metadata = {
  title: 'Blackhowl',
  description: 'Concerts & Events by Blackhowl.org',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFace.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides before the first paint whether the load intro should play: not on a return
            visit in the same tab, and not when the link points part-way down the page.
            Add ?intro to the address to see it again. */}
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
