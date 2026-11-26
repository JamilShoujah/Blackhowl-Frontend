'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import BlackHowlLogoWithText from '@/icons/BlackHowlIconWithText';
import { contactSectionHref, navItems } from '@/lib/content';

// How long the load intro runs, start to finish (see "Load intro" in app/globals.css).
const INTRO_MS = 3000;

// Fixed bar: clear over the hero, compact and solid once the page has scrolled.
// On phones the section links move into a full-screen menu.
//
// The load intro itself is pure CSS (the logo starts as a large moon in the middle of the
// screen and glides here). This component only lets the visitor cut it short, and remembers
// that it has played so it runs once per visit.
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (root.dataset.intro === 'skip') {
      return;
    }

    try {
      sessionStorage.setItem('bh-intro', 'played');
    } catch {
      // Private browsing can refuse storage; the intro then simply plays on each load.
    }

    // Any sign the visitor wants to get on with it ends the intro at once.
    const events = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;
    const stop = () => events.forEach((name) => window.removeEventListener(name, skip));
    const skip = () => {
      root.dataset.intro = 'skip';
      stop();
    };

    events.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    const done = window.setTimeout(stop, INTRO_MS);

    return () => {
      stop();
      window.clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    // Hold the page still behind the menu, and let Escape close it.
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 sm:px-10 lg:px-16 ${scrolled && !menuOpen ? 'site-header-solid py-2' : 'py-4 sm:py-6'}`}
      >
        <a
          href="#top"
          aria-label="Black Howl, back to top"
          onClick={() => setMenuOpen(false)}
          className={`site-logo block ${scrolled && !menuOpen ? 'site-logo-compact' : ''}`}
        >
          <BlackHowlLogoWithText color="#ffffff" />
        </a>

        <nav aria-label="Sections" className="site-nav hidden items-center gap-8 text-base font-medium md:flex">
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} className="text-bone/75 transition-colors hover:text-bone">
              {label}
            </a>
          ))}
          <a href={contactSectionHref} className="button button-small">
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
          className="icon-button menu-toggle"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Sections" className="mobile-menu fixed inset-0 z-40 flex flex-col px-6 pb-8 pt-28 md:hidden">
          <ul>
            {navItems.map(({ label, href }) => (
              <li key={href} className="rule">
                <a href={href} onClick={() => setMenuOpen(false)} className="display block py-4 text-[clamp(2.6rem,13vw,4rem)]">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={contactSectionHref} onClick={() => setMenuOpen(false)} className="button mt-auto w-full">
            Get in touch
          </a>
        </nav>
      )}
    </>
  );
};

export default Header;
