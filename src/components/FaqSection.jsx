import { Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

/** Native <details>, so it works with a keyboard and screen readers as it is. */
export default function FaqSection({ faqs, title = 'Questions clients often ask', className = '' }) {
  return (
    <section aria-labelledby="faq-title" className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-title" eyebrow="Good To Know" title={title} />
        </div>
        <Reveal className="border-t border-concrete-200 lg:col-span-7">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-concrete-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-bold text-navy-950 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus aria-hidden="true" className="size-5 shrink-0 text-gold-700 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
