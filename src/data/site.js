/**
 * EDIT HERE to turn the demonstration into a real company website.
 * Every contact value below is a placeholder that reaches nobody.
 */
export const site = {
  name: 'Apex Engineering & Construction',
  shortName: 'APEX',
  descriptor: 'Engineering & Construction',
  url: 'https://civil.hazetech.online',

  contact: {
    // `.example` is a reserved domain, so this address cannot belong to anyone.
    email: 'hello@hazetech.online',
    phone: '+234 703 568 6422',
    address: 'Your office address, Lagos, Nigeria',
    hours: 'Monday to Friday, 8:00am to 5:00pm (WAT)',
  },

  whatsapp: {
    // International format, digits only, e.g. 2348012345678.
    number: '2347035686422',
    message: 'Hello, I would like to discuss an engineering project.',
  },

  // Add a URL to turn a placeholder into a real link.
  socials: [
    { label: 'LinkedIn', short: 'in', href: '' },
    { label: 'X (Twitter)', short: 'X', href: '' },
    { label: 'Instagram', short: 'ig', href: '' },
    { label: 'Facebook', short: 'fb', href: '' },
  ],

  credit: { label: 'Website Concept by HazeTech Automation', href: 'https://hazetech.online' },
};

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/approach', label: 'Our Approach' },
  { to: '/contact', label: 'Contact' },
];
