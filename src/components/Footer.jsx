import Logo from './Logo';
import NavAnchor from './NavAnchor';
import { navLinks, site } from '../data/site';
import { services } from '../data/services';

const linkClass = 'inline-block py-1.5 text-white/70 transition-colors hover:text-gold-300';
const headingClass = 'font-sans text-xs font-bold uppercase tracking-[0.2em] text-white';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-[0.95rem] text-white/70">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed">
            Civil engineering, construction and infrastructure solutions for Nigeria and West Africa. A demonstration
            brand.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.href ? (
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="flex size-11 items-center justify-center border border-white/20 text-sm font-bold text-white hover:border-gold-400 hover:text-gold-300">
                    {social.short}
                  </a>
                ) : (
                  <span title={`${social.label} (placeholder)`} className="flex size-11 items-center justify-center border border-white/20 text-sm font-bold text-white/70">
                    <span aria-hidden="true">{social.short}</span>
                    <span className="sr-only">{social.label} (placeholder)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={headingClass}>Quick Links</h2>
          <ul className="mt-5">
            {navLinks.map((link) => (
              <li key={link.id}><NavAnchor to={link.id} className={linkClass}>{link.label}</NavAnchor></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={headingClass}>Services</h2>
          <ul className="mt-5">
            {services.map((service) => (
              <li key={service.title}><NavAnchor to="services" className={linkClass}>{service.title}</NavAnchor></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className={headingClass}>Contact</h2>
          <address className="mt-5 space-y-3 not-italic">
            <p className="break-words">{site.contact.email}</p>
            <p>{site.contact.phone}</p>
            <p>{site.contact.address}</p>
            <p className="text-sm text-white/55">Demonstration details</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-8 text-sm">
          <p className="max-w-3xl leading-relaxed text-white/60">
            Apex Engineering &amp; Construction is a fictional company created to demonstrate website design. Projects,
            company information and contact details are illustrative.
          </p>
          <div className="mt-5 flex flex-col gap-3 pr-16 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} {site.name}.</p>
            <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="text-white/60 underline-offset-4 hover:text-gold-300 hover:underline">
              {site.credit.label}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
