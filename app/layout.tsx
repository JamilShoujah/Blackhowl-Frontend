import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Hanken_Grotesk } from 'next/font/google';
// The order matters. The motion files must load after globals.css, because they override some
// of its rules at equal weight and the later rule wins. They are imported here rather than with
// @import inside globals.css, where they would have to sit at the top, before those rules.
// base.css holds the shared tokens and moves; then one file per part of the page.
import './globals.css';
import './motion/base.css';
import './motion/hero-header.css';
import './motion/story.css';
import './motion/projects.css';
import './motion/voices-contact.css';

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

// A dark page: the browser's own bars and controls match the coal background.
export const viewport: Viewport = { themeColor: '#0e0f11', colorScheme: 'dark' };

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
        {/* The moon photograph sits inside the logo's inline SVG, where the browser finds it late.
            Fetched early, it is there before the moon starts to rise. */}
        <link rel="preload" as="image" href="/media/blackhowl/moon.webp" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
