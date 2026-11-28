import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col bg-white p-8 transition-colors duration-500 focus-within:bg-navy-950 hover:bg-navy-950 sm:p-10">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold-400 transition-transform duration-500 group-focus-within:scale-x-100 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <Icon aria-hidden="true" strokeWidth={1.25} className="size-11 text-gold-700 transition-colors duration-500 group-focus-within:text-gold-400 group-hover:text-gold-400" />
        <span aria-hidden="true" className="font-display text-sm font-bold text-ink/60 transition-colors group-focus-within:text-white/60 group-hover:text-white/60">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-10 text-xl font-bold transition-colors duration-500 group-focus-within:text-white group-hover:text-white">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed transition-colors duration-500 group-focus-within:text-white/75 group-hover:text-white/75">
        {service.description}
      </p>
      {/* The pseudo-element makes the whole card clickable. */}
      <Link
        to={`/services#${service.slug}`}
        className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors after:absolute after:inset-0 group-focus-within:text-gold-300 group-hover:text-gold-300"
      >
        Learn more<span className="sr-only"> about {service.title}</span>
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
