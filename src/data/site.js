/**
 * EDIT HERE to turn the demonstration into a real company website.
 * Every contact value below is a placeholder that reaches nobody.
 */
export const site = {
  name: 'Apex Engineering & Construction',
  shortName: 'APEX',
  descriptor: 'Engineering & Construction',

  contact: {
    // `.example` is a reserved domain, so this address cannot belong to anyone.
    email: 'info@apex-demo.example',
    phone: '+234 000 000 0000',
    address: 'Your office address, Lagos, Nigeria',
    hours: 'Monday to Friday, 8:00am to 5:00pm (WAT)',
  },

  whatsapp: {
    // International format, digits only, e.g. 2348012345678.
    number: '2340000000000',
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
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'contact', label: 'Contact' },
];
