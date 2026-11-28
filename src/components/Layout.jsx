import { useEffect, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import { useScrollState } from '../hooks/useScrollState';

export default function Layout() {
  const { scrolled, deep } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const lastPath = useRef(pathname);

  // After moving to another page, start keyboard and screen readers at its content.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-[60] bg-gold-400 px-4 py-3 font-bold text-navy-950 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to main content
        </a>
        <Navbar scrolled={scrolled} onMenuChange={setMenuOpen} />
        {/* inert keeps keyboard focus inside the open mobile menu. */}
        <main ref={mainRef} id="main" inert={menuOpen} tabIndex={-1} data-focus-target="">
          {/* The key replays entrance animations when moving between two project pages. */}
          <div key={pathname}>
            <Outlet />
          </div>
        </main>
        <div inert={menuOpen}>
          <Footer />
          <BackToTop visible={deep && !menuOpen} />
        </div>
        {/* Every directly opened address shares the key "default", so tell them apart by
            address, or one page would reopen at another page's scroll position. */}
        <ScrollRestoration getKey={(location) => (location.key === 'default' ? location.pathname + location.hash : location.key)} />
      </MotionConfig>
    </LazyMotion>
  );
}
