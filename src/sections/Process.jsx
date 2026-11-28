import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { stages } from '../data/process';

export default function Process() {
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 80%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const fill = reduced ? 1 : progress;

  return (
    <section id="approach" aria-labelledby="approach-title" className="blueprint-grid bg-navy-900 py-20 sm:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading id="approach-title" tone="dark" eyebrow="Our Approach" title="A clear path from first conversation to handover">
          Four connected stages, each with defined outputs, so you always know where your project stands.
        </SectionHeading>

        <div ref={trackRef} className="relative mt-16">
          {/* Rail: vertical on small screens, horizontal on large. */}
          <div aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-white/15 lg:hidden">
            <m.div className="size-full origin-top bg-gold-400" style={{ scaleY: fill }} />
          </div>
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-white/15 lg:block">
            <m.div className="size-full origin-left bg-gold-400" style={{ scaleX: fill }} />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {stages.map(({ title, icon: Icon, text, outputs }, index) => (
              <Reveal as="li" key={title} delay={index * 0.12} className="group flex gap-6 lg:block">
                <span className="relative flex size-14 shrink-0 items-center justify-center border border-gold-400 bg-navy-900 font-display text-lg font-bold text-gold-300 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-navy-950">
                  0{index + 1}
                </span>
                <div className="lg:mt-8">
                  <Icon aria-hidden="true" strokeWidth={1.25} className="size-9 text-white/70" />
                  <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{text}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm text-white/70">
                    {outputs.map((output) => (
                      <li key={output} className="flex items-center gap-3">
                        <span aria-hidden="true" className="size-1.5 bg-gold-400" />
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
