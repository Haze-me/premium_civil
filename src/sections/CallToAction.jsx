import { ArrowRight } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import NavAnchor from '../components/NavAnchor';
import { images } from '../data/images';

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden py-24 sm:py-32 lg:py-40">
      <SmartImage image={images.cta} className="!absolute inset-0 -z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/15" />
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <h2 id="cta-title" className="display-wide text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Have a Project in Mind?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Let&rsquo;s discuss your next construction or infrastructure project and explore how the right engineering
            expertise can bring it to life.
          </p>
          <NavAnchor to="contact" className="btn btn-gold mt-9">
            Start a Conversation <ArrowRight aria-hidden="true" />
          </NavAnchor>
        </Reveal>
      </div>
    </section>
  );
}
