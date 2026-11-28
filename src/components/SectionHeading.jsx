import Reveal from './Reveal';

export default function SectionHeading({ id, eyebrow, title, children, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className={`eyebrow ${dark ? 'text-gold-300' : 'text-gold-700'}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`display-wide mt-5 text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[3.25rem] ${dark ? 'text-white' : ''}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/75' : ''}`}>{children}</p>
      )}
    </Reveal>
  );
}
