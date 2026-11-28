import { useLocation } from 'react-router';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';
import Contact from '../sections/Contact';
import { generalFaqs, nextSteps } from '../data/company';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const { state, key } = useLocation();

  usePageMeta({
    title: 'Contact Us',
    description: 'Request a consultation about a construction, structural or infrastructure project. Demonstration website.',
  });

  return (
    <>
      <PageHero
        image="contactBanner"
        eyebrow="Contact"
        title="Start the conversation"
        lead="Tell us about your construction or infrastructure project and what you want it to achieve."
      />
      <Contact key={key} projectType={state?.projectType} />

      <section aria-labelledby="next-title" className="blueprint-grid bg-navy-900 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading id="next-title" tone="dark" eyebrow="What Happens Next" title="From enquiry to a clear next step" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.1} className="border-t border-white/20 pt-6">
                <span aria-hidden="true" className="display-wide font-display text-4xl font-extrabold text-gold-400">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection faqs={generalFaqs} title="Before you get in touch" />
    </>
  );
}
