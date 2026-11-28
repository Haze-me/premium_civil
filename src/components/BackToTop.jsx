import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scrollBehavior } from '../hooks/smoothScroll';

export default function BackToTop({ visible }) {
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center border border-navy-950/10 bg-gold-400 text-navy-950 shadow-xl hover:bg-gold-300 sm:bottom-6 sm:right-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
        >
          <ArrowUp aria-hidden="true" className="size-5" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
