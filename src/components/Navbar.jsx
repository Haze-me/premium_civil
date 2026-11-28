import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import NavAnchor from './NavAnchor';
import { navLinks } from '../data/site';
import { scrollToSection } from '../hooks/scrollToSection';

export default function Navbar({ active, scrolled, onMenuChange }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  // Section to scroll to once the menu has closed and the page can scroll again.
  const pending = useRef(null);
  const solid = scrolled && !open;

  useEffect(() => {
    onMenuChange(open);
    if (!open) {
      if (pending.current) {
        const id = pending.current;
        pending.current = null;
        requestAnimationFrame(() => scrollToSection(id));
      }
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onResize = (event) => event.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open, onMenuChange]);

  const goFromMenu = (id) => {
    pending.current = id;
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? 'bg-white shadow-[0_8px_30px_-12px_rgb(7_20_39/0.25)]' : 'bg-transparent'
      }`}
    >
      <div className={`container-x relative z-10 flex items-center justify-between gap-6 transition-[height] duration-300 ${solid ? 'h-[4.5rem]' : 'h-[5.5rem]'}`}>
        <NavAnchor to="home" aria-label="Apex Engineering & Construction, back to top" onNavigate={open ? goFromMenu : undefined}>
          <Logo tone={solid ? 'dark' : 'light'} />
        </NavAnchor>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const current = active === link.id;
              return (
                <li key={link.id}>
                  <NavAnchor
                    to={link.id}
                    aria-current={current ? 'true' : undefined}
                    className={`relative block py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-gold-400 after:transition-transform after:duration-300 ${
                      current ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    } ${solid ? 'text-navy-950' : 'text-white'}`}
                  >
                    {link.label}
                  </NavAnchor>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <NavAnchor to="contact" className={`btn hidden !min-h-11 !px-5 !py-2.5 sm:inline-flex ${solid ? 'btn-navy' : 'btn-gold'} ${open ? '!hidden' : ''}`}>
            Request a Consultation
          </NavAnchor>
          <button
            ref={toggleRef}
            type="button"
            className={`flex size-12 items-center justify-center border xl:hidden ${
              solid ? 'border-concrete-200 text-navy-950' : 'border-white/35 text-white'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="blueprint-grid fixed inset-0 overflow-y-auto overscroll-contain bg-navy-950 pt-24 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-x pb-10">
              <ul>
                {navLinks.map((link, index) => (
                  <m.li
                    key={link.id}
                    className="border-b border-white/10"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.045 }}
                  >
                    <NavAnchor
                      to={link.id}
                      onNavigate={goFromMenu}
                      aria-current={active === link.id ? 'true' : undefined}
                      className={`flex items-center justify-between py-4 font-display text-2xl font-semibold ${
                        active === link.id ? 'text-gold-300' : 'text-white'
                      }`}
                    >
                      {link.label}
                      <ArrowRight aria-hidden="true" className="size-5 opacity-50" />
                    </NavAnchor>
                  </m.li>
                ))}
              </ul>
              <NavAnchor to="contact" onNavigate={goFromMenu} className="btn btn-gold mt-8 w-full">
                Request a Consultation <ArrowRight aria-hidden="true" />
              </NavAnchor>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
