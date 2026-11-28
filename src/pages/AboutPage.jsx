import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import CheckList from '../components/CheckList';
import Reveal from '../components/Reveal';
import About from '../sections/About';
import WhyChooseUs from '../sections/WhyChooseUs';
import CallToAction from '../sections/CallToAction';
import { purpose, qualityPoints, safetyPoints, values } from '../data/company';
import { images } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description: 'The engineering philosophy, values and commitment to safety and quality behind Apex Engineering & Construction, a demonstration company.',
  });

  return (
    <>
      <PageHero
        image="aboutBanner"
        eyebrow="About Us"
        title="Engineering with purpose. Building with care."
        lead="How Apex approaches engineering and construction: the philosophy, the values and the standards behind the work."
      />
      <About full />

      <section aria-labelledby="purpose-title" className="blueprint-grid bg-navy-900 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="purpose-title" tone="dark" eyebrow="Our Purpose" title="What guides the work" />
          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {purpose.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.1} className="bg-navy-900 p-8 sm:p-12">
                <Icon aria-hidden="true" strokeWidth={1.25} className="size-12 text-gold-400" />
                <h3 className="display-wide mt-8 text-2xl font-bold text-white">{title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-concrete-100 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="Our Values" title="Five standards we hold ourselves to" />
          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal as="li" key={title} delay={index * 0.07} y={18} className="border-t-2 border-navy-950 pt-6">
                <Icon aria-hidden="true" strokeWidth={1.4} className="size-9 text-gold-700" />
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="safety-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="safety-title" eyebrow="Safety & Quality" title="Standards that are planned, then checked">
              Good intentions are not enough on a construction site. These are the practices our approach is built around.
            </SectionHeading>
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <Reveal>
                <h3 className="border-b border-concrete-200 pb-4 text-lg font-bold">Safety on site</h3>
                <CheckList items={safetyPoints} className="mt-5" />
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="border-b border-concrete-200 pb-4 text-lg font-bold">Quality assurance</h3>
                <CheckList items={qualityPoints} className="mt-5" />
              </Reveal>
            </div>
          </div>
          <Reveal className="lg:col-span-5">
            <SmartImage image={images.safety} sizes="(min-width:1024px) 40vw, 100vw" className="h-full min-h-[24rem]" imgClassName="object-[30%_center]" />
          </Reveal>
        </div>
      </section>

      <div className="bg-concrete-100">
        <WhyChooseUs />
      </div>
      <CallToAction />
    </>
  );
}
