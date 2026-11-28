import { ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { images } from '../data/images';

export default function ProjectCard({ project, sizes, onView }) {
  return (
    <article className="group relative isolate h-full min-h-[26rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[32rem]">
      <SmartImage
        image={images[project.image]}
        sizes={sizes}
        className="absolute inset-0 -z-20"
        imgClassName="group-hover:scale-[1.06]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 via-45% to-transparent transition-colors duration-500 group-hover:bg-navy-950/20" />

      <div className="flex h-full min-h-[inherit] flex-col justify-end p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">{project.category}</p>
        <h3 className="display-wide mt-3 max-w-md text-2xl font-bold text-white sm:text-[1.75rem] sm:leading-tight">{project.title}</h3>
        <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/80">{project.summary}</p>
        {/* The pseudo-element makes the whole card clickable. */}
        <button
          type="button"
          onClick={() => onView(project)}
          aria-haspopup="dialog"
          className="mt-6 inline-flex items-center gap-3 self-start text-sm font-bold text-white after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-4 focus-visible:after:outline-gold-400"
        >
          <span className="border-b-2 border-gold-400 pb-1">
            View Project<span className="sr-only">: {project.title}</span>
          </span>
          <span className="flex size-9 items-center justify-center border border-white/40 transition-colors duration-300 group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-navy-950">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </button>
      </div>
    </article>
  );
}
