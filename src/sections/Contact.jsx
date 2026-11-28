import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { site, whatsappUrl } from '../data/site';

// Placeholder details are deliberately not links, so nobody dials or emails them.
const details = [
  { icon: Mail, label: 'Email', value: site.contact.email },
  { icon: Phone, label: 'Phone', value: site.contact.phone },
  { icon: MapPin, label: 'Office', value: site.contact.address },
  { icon: Clock, label: 'Hours', value: site.contact.hours },
];

export default function Contact({ preset }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-concrete-100 py-20 sm:py-28 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow="Contact" title="Let’s talk about your project">
            Share a few details and the engineering conversation can start with the right information.
          </SectionHeading>

          <Reveal delay={0.1}>
            <p className="mt-8 inline-block border border-gold-700/40 bg-gold-400/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
              Demonstration contact details
            </p>
            <dl className="mt-5 divide-y divide-concrete-200 border-y border-concrete-200">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-5 py-5">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-gold-700" />
                  <div className="min-w-0">
                    <dt className="text-xs font-bold uppercase tracking-[0.14em]">{label}</dt>
                    <dd className="mt-1 break-words font-semibold text-navy-950">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full bg-[#0f6b3f] text-white hover:bg-[#0b5331] sm:w-auto">
              <WhatsAppIcon className="!size-5 !translate-x-0" />
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab, placeholder number)</span>
            </a>
            <p className="mt-3 text-sm">Placeholder number. Add a real one before launch.</p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="border-t-4 border-gold-400 bg-white p-6 shadow-[0_30px_60px_-30px_rgb(7_20_39/0.3)] sm:p-10">
            <ContactForm preset={preset} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
