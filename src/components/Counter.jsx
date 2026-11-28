import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** Used only for counts that are true of this page (disciplines, stages). */
export default function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const controls = animate(0, value, { duration: 1.2, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{String(reduced ? value : shown).padStart(2, '0')}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
