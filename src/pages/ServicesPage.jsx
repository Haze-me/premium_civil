import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import CheckList from '../components/CheckList';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';
import CallToAction from '../sections/CallToAction';
import { services } from '../data/services';
import { images } from '../data/images';
import { generalFaqs } from '../data/company';
import { usePageMeta } from '../hooks/usePageMeta';
import { scrollBehavior } from '../hooks/smoothScroll';

function jumpTo(event, slug) {
  event.preventDefault();
  const target = document.getElementById(slug);
  target.scrollIntoView({ behavior: scrollBehavior() });
  target.focus({ preventScroll: true });
  // Keep the address in step, so a refresh or shared link lands on the same service.
  window.history.replaceState(window.history.state, '', `#${slug}`);
}

function ServiceDetail({ service, index }) {
  const Icon = service.icon;
  const flipped = index % 2 === 1;
  return (
    <section
      id={service.slug}
      tabIndex={-1}
      data-focus-target=""
      aria-labelledby={`${service.slug}-title`}
      className={`py-20 sm:py-24 ${flipped ? 'bg-concrete-100' : 'bg-white'}`}
    >
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className={`self-start lg:sticky lg:top-28 ${flipped ? 'lg:order-2' : ''}`}>
          <SmartImage image={images[service.image]} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] lg:aspect-[5/6]" />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center bg-navy-950 text-gold-400">
              <Icon aria-hidden="true" strokeWidth={1.4} className="size-7" />
            </span>
            <span aria-hidden="true" className="font-display text-sm font-bold text-gold-700">0{index + 1}</span>
          </div>
          <h2 id={`${service.slug}-title`} className="display-wide mt-6 text-3xl font-bold leading-tight sm:text-4xl">
            {service.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed">{service.overview}</p>

          <h3 className="mt-10 border-b border-concrete-200 pb-4 text-lg font-bold">What this includes</h3>
          <CheckList items={service.includes} className="mt-5 sm:grid-cols-2 sm:gap-x-8" />

          <h3 className="mt-10 border-b border-concrete-200 pb-4 text-lg font-bold">Typical deliverables</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {service.deliverables.map((item) => (
              <li key={item} className="border border-navy-950/20 px-4 py-2 text-sm font-semibold text-navy-950">{item}</li>
            ))}
          </ul>

          <p className="mt-10 border-l-2 border-gold-400 pl-5 leading-relaxed">
            <strong className="text-navy-950">Suited to: </strong>
            {service.suitedTo}
          </p>
          <Link to="/contact" state={{ projectType: service.enquiry }} className="btn btn-navy mt-8 w-full sm:w-auto">
            Enquire About This Service <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  usePageMeta({
    title: 'Our Services',
    description: 'Civil engineering, building construction, structural engineering, road and bridge works, project management and infrastructure development.',
  });

  return (
    <>
      <PageHero
        image="servicesBanner"
        eyebrow="Our Services"
        title="Engineering and construction, connected."
        lead="Six disciplines that can be engaged on their own or combined, from first site assessment to completed works."
      />

      <nav aria-label="Services on this page" className="border-b border-concrete-200 bg-white">
        <ul className="container-x grid gap-px py-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <a
                href={`#${service.slug}`}
                onClick={(event) => jumpTo(event, service.slug)}
                className="group flex items-center justify-between gap-4 border border-concrete-200 px-5 py-4 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
              >
                {service.title}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold-700 transition-transform group-hover:translate-x-1 group-hover:text-gold-300" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, index) => (
        <ServiceDetail key={service.slug} service={service} index={index} />
      ))}

      <FaqSection faqs={generalFaqs} className="border-t border-concrete-200" />
      <CallToAction />
    </>
  );
}
