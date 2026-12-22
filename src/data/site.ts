// Shared practice facts and navigation. One source for every page.
export const SITE = 'https://brockportsmiles.com';
// Review host stays out of search until launch. Flip to false at cutover.
export const PREVIEW = true;
export const PHONE_DISPLAY = '(585) 637-6884';
export const PHONE_HREF = 'tel:+15856376884';
export const APPOINTMENT = '/contact/appointment-form/';
export const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=133+State+Street%2C+Brockport%2C+NY+14420';
export const PAY_ONLINE = 'https://brckprtsmls.securepayments.cardpointe.com/pay';

export const hours: [string, string][] = [
  ['Monday', '8:00 AM to 5:00 PM'],
  ['Tuesday', '7:30 AM to 4:30 PM'],
  ['Wednesday', '7:30 AM to 4:30 PM'],
  ['Thursday', '7:30 AM to 4:30 PM'],
  ['Friday, Saturday, Sunday', 'Closed'],
];

export const practiceSchema = {
  '@context': 'https://schema.org', '@type': 'Dentist', '@id': `${SITE}/#practice`,
  name: 'Brockport Smiles', url: `${SITE}/`, telephone: '+15856376884',
  image: `${SITE}/images/brockport-smiles-team.webp`,
  logo: `${SITE}/images/brockport-smiles-logo.png`,
  address: { '@type': 'PostalAddress', streetAddress: '133 State Street', addressLocality: 'Brockport', addressRegion: 'NY', postalCode: '14420', addressCountry: 'US' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Monday', opens: '08:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['https://schema.org/Tuesday', 'https://schema.org/Wednesday', 'https://schema.org/Thursday'], opens: '07:30', closes: '16:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['https://schema.org/Friday', 'https://schema.org/Saturday', 'https://schema.org/Sunday'], opens: '00:00', closes: '00:00' },
  ],
};

export type NavLink = [label: string, href: string];
export type NavGroup = { label: string; href: string; id: string; wide?: boolean; links: NavLink[] };

export const services: NavLink[] = [
  ['Family & General Dentistry', '/dental-care/familygeneral-dentistry/'],
  ['Curodont®', '/dental-care/curodont/'],
  ['Dental Implants', '/dental-care/dental-implants/'],
  ['All-on-4®', '/services/all-on-4/'],
  ['All-on-6®', '/services/all-on-6/'],
  ['One-Visit Dentistry', '/dental-care/one-visit-dentistry/'],
  ['Crowns & Bridges', '/dental-care/crowns-bridges/'],
  ['Dentures', '/dental-care/dentures/'],
  ['Restorative Care', '/improve/restorative-care/'],
  ['Cosmetic Dentistry', '/dental-care/cosmetic-dentistry/'],
  ['Veneers', '/improve/veneers/'],
  ['Smile Makeovers', '/improve/smile-makeovers/'],
  ['Trial Smile', '/dental-care/trial-smile/'],
  ['Invisalign®', '/improve/invisalign/'],
  ['Teeth Whitening', '/improve/teeth-whitening/'],
  ['Sedation Dentistry', '/dental-care/sedation-dentistry/'],
  ['Sleep Apnea', '/dental-care/sleep-apnea/'],
  ['Body Mouth Connection', '/dental-care/body-mouth-connection/'],
  ['Dental Emergencies', '/dental-care/dental-emergencies/'],
];

export const nav: NavGroup[] = [
  { label: 'Our Practice', href: '/staff/', id: 'practice', links: [
    ['Meet The Doctors', '/staff/'],
    ['Dr. Maxwell Thaney', '/staff/maxwell-thaney-dds/'],
    ['Dr. Lindsey Barber', '/staff/lindsey-barber-dds/'],
    ['Your Team', '/staff/your-team/'],
    ['Office Tour', '/portfolio/office-tour/'],
    ['Our Technology', '/our-technology/'],
    ['In The Community', '/portfolio/community/'],
    ['Community Events', '/portfolio/community-events/'],
    ['Careers', '/careers/'],
  ] },
  { label: 'Dental Care', href: '/services/', id: 'care', wide: true, links: services },
  { label: 'New Patients', href: '/about-us/new-patients/', id: 'patients', links: [
    ['Your First Visit', '/about-us/new-patients/'],
    ['Patient Forms', '/about-us/forms/'],
    ['Payment Options', '/about-us/payment/'],
    ['Savings Plan', '/savings-plan/'],
    ['Smile Gallery', '/before-after/'],
    ['Patient Reviews', '/reviews/'],
    ['Recommended Products', '/products/'],
    ['Our Blog', '/blog/'],
  ] },
  { label: 'Visit Us', href: '/about-us/our-office/', id: 'visit', links: [
    ['Our Brockport Office', '/about-us/our-office/'],
    ['Directions', '/directions/'],
    ['Contact Us', '/contact/contact-form/'],
    ['Request An Appointment', APPOINTMENT],
    ['Pay Online', '/about-us/payment/#pay-online'],
  ] },
];

/** Section a page belongs to, for breadcrumbs and the page-opening photograph. */
export function sectionFor(path: string): { crumb?: NavLink; image?: { src: string; alt: string; w: number; h: number } } {
  const hallway = { src: '/images/state-street-office.webp', alt: 'Clinical hallway with numbered treatment rooms at Brockport Smiles', w: 900, h: 1350 };
  const office = { src: '/images/state-street-treatment-room.webp', alt: 'Treatment room with a green dental chair and garden-view windows at Brockport Smiles', w: 1600, h: 1067 };
  const lounge = { src: '/images/state-street-welcome.webp', alt: 'Comfortable lounge seating and a stone fireplace at Brockport Smiles on State Street', w: 1440, h: 960 };
  const building = { src: '/images/state-street-building.webp', alt: 'The Brockport Smiles building and covered entrance at 133 State Street', w: 1600, h: 921 };
  const team = { src: '/images/brockport-smiles-team.webp', alt: 'The Brockport Smiles team together in a leafy garden', w: 1600, h: 776 };
  const community = { src: '/images/open-house-celebration.webp', alt: 'Dr. Thaney and a smiling guest beneath green balloons at the Brockport Smiles open house', w: 1200, h: 800 };
  const welcome = { src: '/images/state-street-front-desk-team.webp', alt: 'Team members at the front desk of the Brockport Smiles State Street office', w: 1100, h: 1467 };
  if (path === '/portfolio/office-tour/' || path === '/our-technology/') return { crumb: ['Our Practice', '/staff/'], image: hallway };
  if (path === '/directions/' || path === '/locations/') return { crumb: ['Visit Us', '/about-us/our-office/'], image: building };
  const room = { src: '/images/state-street-treatment-room-2.webp', alt: 'Treatment room with a dental chair, monitor and wood cabinetry at Brockport Smiles', w: 1600, h: 1067 };
  const desk = { src: '/images/state-street-front-desk.webp', alt: 'Front desk and hallway with wood floors and pendant lights at Brockport Smiles', w: 1600, h: 1067 };
  if (/^\/(dental-care|improve|services)\//.test(path)) {
    // Rotate the real office photographs so neighboring service pages do not all open on the same picture.
    const set = [office, room, lounge, desk, hallway];
    return { crumb: ['Dental Care', '/services/'], image: set[[...path].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % set.length] };
  }
  if (path.startsWith('/staff/')) return { crumb: ['Our Practice', '/staff/'], image: team };
  if (path.startsWith('/portfolio/')) return { crumb: ['Our Practice', '/staff/'], image: community };
  if (path.startsWith('/about-us/our-office') || path.startsWith('/directions') || path.startsWith('/locations') || path.startsWith('/contact/')) return { crumb: ['Visit Us', '/about-us/our-office/'], image: lounge };
  if (path.startsWith('/about-us/')) return { crumb: ['New Patients', '/about-us/new-patients/'], image: welcome };
  if (path.startsWith('/blog/')) return { crumb: ['Our Blog', '/blog/'] };
  return {};
}
