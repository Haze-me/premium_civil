import { site } from '../data/site';

export default function Logo({ tone = 'light' }) {
  const onDark = tone === 'light';
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 48 48" className="size-10 shrink-0" aria-hidden="true">
        <rect width="48" height="48" className={onDark ? 'fill-white' : 'fill-navy-950'} />
        <path d="M24 8 41 39h-8L24 22.5 15 39H7z" className={onDark ? 'fill-navy-950' : 'fill-white'} />
        <path d="M24 28.5 29.8 39H18.2z" className="fill-gold-400" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`display-wide font-display text-xl font-extrabold tracking-[0.12em] ${onDark ? 'text-white' : 'text-navy-950'}`}>
          {site.shortName}
        </span>
        <span className={`mt-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] ${onDark ? 'text-white/75' : 'text-ink'}`}>
          {site.descriptor}
        </span>
      </span>
    </span>
  );
}
