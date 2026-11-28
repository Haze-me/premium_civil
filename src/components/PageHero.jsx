import { Link } from 'react-router';
import { m } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { images } from '../data/images';

/** Banner at the top of every inner page. `crumbs` are the pages above this one. */
export default function PageHero({ image, eyebrow, title, lead, crumbs = [], current = eyebrow }) {
  return (
    <section aria-labelledby="page-title" className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-navy-950 sm:min-h-[34rem] lg:min-h-[38rem]">
      <SmartImage image={images[image]} priority className="!absolute inset-0 -z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/60 to-navy-950/5" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/50" />

      <m.div
        className="container-x pb-14 pt-32 sm:pb-20"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/70">
            <li><Link to="/" className="py-1 hover:text-gold-300">Home</Link></li>
            {crumbs.map((crumb) => (
              <li key={crumb.to} className="flex items-center gap-2">
                <ChevronRight aria-hidden="true" className="size-4" />
                <Link to={crumb.to} className="py-1 hover:text-gold-300">{crumb.label}</Link>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <ChevronRight aria-hidden="true" className="size-4" />
              <span aria-current="page" className="text-white">{current}</span>
            </li>
          </ol>
        </nav>
        <p className="eyebrow mt-8 text-gold-300">{eyebrow}</p>
        <h1 id="page-title" className="display-wide mt-5 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.06] text-white">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{lead}</p>}
      </m.div>
    </section>
  );
}
