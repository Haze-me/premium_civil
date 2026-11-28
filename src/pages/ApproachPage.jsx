import { BadgeCheck, UserRound } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import CheckList from '../components/CheckList';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';
import Process from '../sections/Process';
import CallToAction from '../sections/CallToAction';
import { stages } from '../data/process';
import { approachFaqs } from '../data/company';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ApproachPage() {
  usePageMeta({
    title: 'Our Approach',
    description: 'A four-stage process: consultation and planning, design and engineering, construction and execution, inspection and handover.',
  });

  return (
    <>
      <PageHero
        image="approachBanner"
        eyebrow="Our Approach"
        title="A structured way from idea to handover"
        lead="What happens at each stage, what you receive, and where your input matters."
      />
      <Process />

      <section aria-labelledby="detail-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="detail-title" eyebrow="Stage By Stage" title="What happens along the way" />
          <ol className="mt-14">
            {stages.map((stage, index) => (
              <Reveal as="li" key={stage.title} y={20} className="grid gap-8 border-t border-concrete-200 py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span aria-hidden="true" className="display-wide font-display text-5xl font-extrabold text-gold-700">0{index + 1}</span>
                  <h3 className="display-wide mt-4 text-2xl font-bold">{stage.title}</h3>
                  <p className="mt-4 leading-relaxed">{stage.detail}</p>
                </div>
                <div className="lg:col-span-4">
                  <h4 className="mb-5 text-sm font-bold uppercase tracking-[0.14em] text-navy-950">What happens</h4>
                  <CheckList items={stage.activities} />
                </div>
                <div className="grid content-start gap-4 lg:col-span-4">
                  <div className="bg-concrete-100 p-6">
                    <h4 className="flex items-center gap-3 text-base font-bold">
                      <UserRound aria-hidden="true" strokeWidth={1.5} className="size-5 text-gold-700" />
                      Your role
                    </h4>
                    <p className="mt-3 leading-relaxed">{stage.yourRole}</p>
                  </div>
                  <div className="bg-navy-950 p-6">
                    <h4 className="flex items-center gap-3 text-base font-bold text-white">
                      <BadgeCheck aria-hidden="true" strokeWidth={1.5} className="size-5 text-gold-400" />
                      Checkpoint
                    </h4>
                    <p className="mt-3 leading-relaxed text-white/80">{stage.checkpoint}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection faqs={approachFaqs} className="bg-concrete-100" />
      <CallToAction />
    </>
  );
}
