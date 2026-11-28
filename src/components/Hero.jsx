import { m, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';
import NavAnchor from './NavAnchor';
import { images } from '../data/images';

const rise = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
});

const trust = ['Precision Engineering', 'Quality Construction', 'Reliable Delivery'];

export default function Hero() {
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 900], [0, 120]);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-950">
      <m.div className="absolute inset-0 -z-20" style={{ y: drift }}>
        <SmartImage image={images.hero} priority className="size-full" imgClassName="object-[68%_center]" />
      </m.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/55" />

      <div className="container-x flex flex-1 items-center pb-14 pt-32">
        <div className="w-full">
          <m.p className="eyebrow text-gold-300" {...rise(0.05)}>
            Civil Engineering &middot; Nigeria &amp; West Africa
          </m.p>
          <m.h1
            id="hero-title"
            className="display-wide mt-6 text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[1.05] text-white"
            {...rise(0.15)}
          >
            <span className="block">Engineering Excellence.</span>
            <span className="block text-gold-400">Building Tomorrow.</span>
          </m.h1>
          <m.p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg" {...rise(0.28)}>
            We deliver innovative engineering solutions and dependable construction services, transforming ideas into
            infrastructure built to last.
          </m.p>
          <m.div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4" {...rise(0.4)}>
            <NavAnchor to="projects" className="btn btn-gold">
              Explore Our Projects <ArrowRight aria-hidden="true" />
            </NavAnchor>
            <NavAnchor to="contact" className="btn btn-outline-light">
              Discuss Your Project <ArrowRight aria-hidden="true" />
            </NavAnchor>
          </m.div>
        </div>
      </div>

      <m.div className="border-t border-white/20 bg-navy-950/45 backdrop-blur-sm" {...rise(0.55)}>
        <ul className="container-x grid gap-x-6 py-2 sm:grid-cols-3 sm:py-0">
          {trust.map((item, index) => (
            <li key={item} className="flex items-center gap-4 py-2.5 sm:py-6">
              <span aria-hidden="true" className="font-display text-sm font-bold text-gold-400">
                0{index + 1}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">{item}</span>
            </li>
          ))}
        </ul>
      </m.div>
    </section>
  );
}
