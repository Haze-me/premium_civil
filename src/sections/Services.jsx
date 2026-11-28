import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Reveal from '../components/Reveal';
import { services } from '../data/services';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-concrete-100 py-20 sm:py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <SectionHeading id="services-title" eyebrow="What We Do" title="Engineering services for every stage of development" />
          <Reveal as="p" delay={0.1} className="max-w-md text-base leading-relaxed sm:text-lg">
            Six connected disciplines, so planning, design and construction work from the same information.
          </Reveal>
        </div>

        {/* A one-pixel gap over a grey backing draws crisp dividers. */}
        <ul className="mt-14 grid gap-px border border-concrete-200 bg-concrete-200 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.title} className="bg-white">
              <Reveal delay={(index % 3) * 0.08} y={18} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
