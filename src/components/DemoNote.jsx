import { Info } from 'lucide-react';
import Reveal from './Reveal';

export default function DemoNote({ className = '' }) {
  return (
    <Reveal delay={0.1} className={`flex max-w-sm gap-3 border border-white/15 p-4 text-sm leading-relaxed text-white/75 ${className}`}>
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-300" />
      <p>
        <strong className="text-white">Demonstration portfolio.</strong> These are illustrative concepts with
        representative photography, not completed Apex projects.
      </p>
    </Reveal>
  );
}
