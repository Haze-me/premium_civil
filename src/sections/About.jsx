import { Link } from 'react-router';
import { ArrowRight, BadgeCheck, HardHat, ListChecks } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';
import { images } from '../data/images';
import { services } from '../data/services';
import { stages } from '../data/process';

const commitments = [
  { icon: HardHat, title: 'Commitment to safety', text: 'Safety planning begins at design stage and continues through every activity on site.' },
  { icon: BadgeCheck, title: 'Quality assurance', text: 'Defined inspection points, material checks and documented sign-off before work moves on.' },
  { icon: ListChecks, title: 'Professional execution', text: 'Clear programmes, named responsibilities and regular reporting that keeps clients informed.' },
];

/** `full` is the About page; otherwise it is the shorter home page introduction. */
export default function About({ full = false }) {
  return (
    <section aria-labelledby="intro-title" className="overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative self-start pb-14 sm:pb-20 lg:col-span-6">
          <div aria-hidden="true" className="absolute -left-3 -top-3 h-40 w-40 bg-gold-400 sm:-left-5 sm:-top-5" />
          <SmartImage image={images.aboutMain} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/5] w-[88%]" />
          <SmartImage
            image={images.aboutInset}
            sizes="(min-width:1024px) 25vw, 55vw"
            className="!absolute bottom-0 right-0 aspect-[4/3] w-[58%] border-[6px] border-white sm:border-[10px]"
          />
        </Reveal>

        <div className="lg:col-span-6 lg:pl-8">
          <SectionHeading id="intro-title" eyebrow={full ? 'Who We Are' : 'About Us'} title="Building Beyond Expectations">
            Apex Engineering &amp; Construction is a demonstration engineering company focused on delivering quality
            construction and infrastructure solutions for public and private clients.
          </SectionHeading>

          {full && (
            <Reveal className="mt-5 space-y-5 leading-relaxed">
              <p>
                The idea behind the company is simple: engineering and construction should not work in isolation. When
                the people who plan, design and build share the same information, problems can be found on paper,
                where they are far easier to solve than on site.
              </p>
              <p>
                That means asking careful questions at the start, being open about risk and cost, and treating safety
                and quality as part of the work itself, from the first site visit to handover.
              </p>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-gold-400 pl-6">
              <p className="font-display text-lg font-semibold leading-snug text-navy-950 sm:text-xl">
                Our engineering philosophy: understand the ground, design with care, and build for the people who will
                rely on the structure for decades.
              </p>
            </blockquote>
          </Reveal>

          <ul className="mt-10 divide-y divide-concrete-200 border-y border-concrete-200">
            {commitments.map(({ icon: Icon, title, text }, index) => (
              <Reveal as="li" key={title} delay={index * 0.08} className="flex gap-5 py-5">
                <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-7 shrink-0 text-gold-700" />
                <div>
                  <h3 className="text-base font-bold">{title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-8">
            <dl className="flex gap-10">
              {[
                [services.length, 'Core disciplines'],
                [stages.length, 'Delivery stages'],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em]">{label}</dt>
                  <dd className="display-wide font-display text-4xl font-extrabold text-navy-950">
                    <Counter value={value} />
                  </dd>
                </div>
              ))}
            </dl>
            <Link to={full ? '/approach' : '/about'} className="btn btn-navy">
              {full ? 'How We Work' : 'More About Us'} <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
