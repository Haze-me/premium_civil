import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({ title: 'Page Not Found', noindex: true });

  return (
    <section aria-labelledby="missing-title" className="blueprint-grid flex min-h-[80svh] items-center bg-navy-950 py-32">
      <div className="container-x">
        <p className="eyebrow text-gold-300">Error 404</p>
        <h1 id="missing-title" className="display-wide mt-6 max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.06] text-white">
          This page has not been built.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-gold">Back to Home <ArrowRight aria-hidden="true" /></Link>
          <Link to="/contact" className="btn btn-outline-light">Contact Us <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
