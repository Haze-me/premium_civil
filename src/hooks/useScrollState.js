import { useEffect, useState } from 'react';

/** `scrolled`: past the top. `deep`: far enough to offer "back to top". */
export function useScrollState() {
  const [state, setState] = useState({ scrolled: false, deep: false });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const next = { scrolled: window.scrollY > 24, deep: window.scrollY > window.innerHeight * 0.9 };
      setState((prev) => (prev.scrolled === next.scrolled && prev.deep === next.deep ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}
