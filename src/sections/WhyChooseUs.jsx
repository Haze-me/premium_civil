import { DraftingCompass, Gem, Handshake, Lightbulb, ShieldCheck, Workflow } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import { images } from '../data/images';

const reasons = [
  { icon: DraftingCompass, title: 'Engineering Expertise', text: 'Decisions led by sound engineering judgement, analysis and site understanding.' },
  { icon: Gem, title: 'Quality Without Compromise', text: 'Specified materials, checked workmanship and clear acceptance standards.' },
  { icon: ShieldCheck, title: 'Safety-First Approach', text: 'Risks identified early and managed for workers, visitors and neighbours.' },
  { icon: Workflow, title: 'Efficient Project Management', text: 'Coordinated programmes and procurement that help avoid costly delays.' },
  { icon: Lightbulb, title: 'Innovative Solutions', text: 'Practical, modern methods chosen where they add measurable value.' },
  { icon: Handshake, title: 'Client-Focused Delivery', text: 'Open communication, with your priorities guiding the trade-offs.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="py-20 sm:py-28 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading id="why-title" eyebrow="Why Choose Us" title="Built on Precision. Driven by Excellence.">
            The principles we bring to every engagement, from a first feasibility conversation to final handover.
          </SectionHeading>
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <Reveal as="li" key={title} delay={(index % 2) * 0.08} y={18} className="group border-t border-concrete-200 pt-6">
                <span className="flex size-12 items-center justify-center bg-navy-950 text-gold-400 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-navy-950">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Reveal className="relative h-full min-h-[28rem] lg:sticky lg:top-28 lg:h-[44rem]">
            <SmartImage image={images.why} sizes="(min-width:1024px) 40vw, 100vw" className="!absolute inset-0" imgClassName="object-[30%_center]" />
            <div className="absolute bottom-0 left-0 max-w-[18rem] bg-gold-400 p-6 sm:p-8">
              <p className="display-wide font-display text-xl font-bold leading-snug text-navy-950">
                Careful engineering today prevents costly problems tomorrow.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
