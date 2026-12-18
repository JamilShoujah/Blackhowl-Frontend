'use client';

import { Menu, X } from 'lucide-react';
import { type CSSProperties, useEffect, useState } from 'react';
import BlackHowlLogoWithText from '@/icons/BlackHowlIconWithText';
import { contactSectionHref, navItems } from '@/lib/content';

// Fixed bar: clear over the hero; once the page has scrolled, the logo and the links dock into
// a short strip with a solid plate behind it (the moves are in app/motion/hero-header.css).
// On phones the section links move into a full-screen menu.
//
// The load intro itself is pure CSS (a title card, then a curtain: see "Load intro" in
// app/globals.css). This component only lets the visitor hurry it to its end, and remembers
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

    // The intro is every one-off CSS animation alive at this moment. The ticker and the footer
    // lights loop for ever, so they are left out, and a transition is not a CSS animation.
    // With reduced motion, or if the intro has already played out, the list is empty.
    const intro = document
      .getAnimations()
      .filter((a) => a instanceof CSSAnimation && a.effect?.getComputedTiming().iterations !== Infinity);

    // Any sign the visitor wants to get on with it plays the rest of the intro six times as
    // fast: it still lands, it just does not keep them waiting.
    const events = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;
    const stop = () => events.forEach((name) => window.removeEventListener(name, hurry));
    const hurry = () => {
      stop();
      intro.forEach((a) => a.updatePlaybackRate(6));
    };

    events.forEach((name) => window.addEventListener(name, hurry, { passive: true }));

    // The only place the intro ends: once every one of its animations has finished, or been
    // dropped (turning a phone can hide the element one belongs to). Everything is at rest by
    // then, so nothing moves. It waits on the animations, not on a clock, because a tab opened
    // in the background keeps its timers running while its animations stand still.
    Promise.allSettled(intro.map((a) => a.finished)).then(() => {
      stop();
      root.dataset.intro = 'skip';
    });

    return stop;
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    // Hold the page still behind the menu, and let Escape close it. Escape also hands focus back
    // to the menu button: left on a link inside the closed menu, it would be dropped. A phone
    // turned on its side can become wide enough to hide the menu and its button, so that closes
    // it too: otherwise the page would stay locked with no way to unlock it.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      document.querySelector<HTMLElement>('.menu-toggle')?.focus();
    };
    const wide = matchMedia('(min-width: 768px)');
    const shut = () => setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', shut);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', shut);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Docking follows the scroll alone, so the menu button never moves under a finger; only
          the solid plate steps aside while the menu is open. */}
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 sm:px-10 sm:py-6 lg:px-16 ${scrolled ? 'site-header-docked' : ''} ${scrolled && !menuOpen ? 'site-header-solid' : ''}`}
      >
        <a href="#top" aria-label="Black Howl, back to top" onClick={() => setMenuOpen(false)} className="site-logo block">
          <BlackHowlLogoWithText color="#ffffff" />
        </a>

        <div className="site-header-tools flex items-center">
          {/* Four links and the button: closer together on a tablet, so they clear the logo. */}
          <nav aria-label="Sections" className="site-nav hidden items-center gap-6 text-base font-medium md:flex lg:gap-8">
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
            {/* Both icons are always there, one on top of the other, and cross-fade. */}
            <span className="menu-icon">
              <Menu className="h-6 w-6" />
              <X className="h-6 w-6" />
            </span>
          </button>
        </div>
      </header>

      {/* Always in the page, so it can fade in and out; hidden and out of reach while closed. */}
      <nav
        id="mobile-menu"
        aria-label="Sections"
        inert={!menuOpen}
        data-open={menuOpen || undefined}
        className="mobile-menu fixed inset-0 z-40 flex flex-col px-6 pb-8 pt-28 md:hidden"
      >
        <ul>
          {navItems.map(({ label, href }, index) => (
            <li key={href} className="rule" style={{ '--i': index } as CSSProperties}>
              <a href={href} onClick={() => setMenuOpen(false)} className="display block py-4 text-[clamp(2.6rem,13vw,4rem)]">
                <span className="word">
                  <span>{label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-cta mt-auto">
          <a href={contactSectionHref} onClick={() => setMenuOpen(false)} className="button w-full">
            Get in touch
          </a>
        </div>
      </nav>
    </>
  );
};

export default Header;
