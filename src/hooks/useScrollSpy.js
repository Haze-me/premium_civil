import { useEffect, useState } from 'react';

/** Which navigation section the reader is in, plus how far they have scrolled. */
export function useScrollSpy(ids) {
  const [state, setState] = useState({ active: ids[0], scrolled: false, deep: false });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let active = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) active = ids[ids.length - 1];
      const next = { active, scrolled: window.scrollY > 24, deep: window.scrollY > window.innerHeight * 0.9 };
      setState((prev) =>
        prev.active === next.active && prev.scrolled === next.scrolled && prev.deep === next.deep ? prev : next,
      );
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
  }, [ids]);

  return state;
}
