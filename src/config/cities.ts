/** Local landing pages. Keep each city's copy genuinely different: no copy-paste pages. */
export interface City {
  slug: string;
  name: string;
  eyebrow: string;
  intro: string;
  who: string;
  businesses: string[];
  faqExtra: { q: string; a: string };
  desc: string;
}

export const cities: City[] = [
  {
    slug: 'perinthalmanna',
    name: 'Perinthalmanna',
    eyebrow: 'Perinthalmanna, Malappuram',
    intro: 'UXNOVA designs and builds clear, fast websites for local businesses in Perinthalmanna and across Malappuram district. We talk in Malayalam and English.',
    who: 'Most customers in Perinthalmanna look you up on their phone before they visit or call. A good website helps them find you and trust you.',
    businesses: ['Shops and showrooms', 'Clinics and hospitals', 'Schools, colleges and training institutes', 'Restaurants and cafes', 'Builders and interior designers', 'Service providers and small manufacturers'],
    faqExtra: { q: 'Are you based in Perinthalmanna?', a: 'Yes, UXNOVA works from Perinthalmanna, so meeting in person is easy for local businesses.' },
    desc: 'Website design for businesses in Perinthalmanna and Malappuram. Fast, mobile-friendly sites with WhatsApp enquiry and local SEO. Packages from ₹9,999.',
  },
  {
    slug: 'malappuram',
    name: 'Malappuram',
    eyebrow: 'Malappuram town',
    intro: 'UXNOVA builds clear, mobile-friendly websites for businesses in Malappuram town and nearby areas. Chat with us in Malayalam or English.',
    who: 'Customers in Malappuram search on their phones first. A simple website with your location, services and a WhatsApp button turns searches into enquiries.',
    businesses: ['Retail shops and showrooms', 'Hotels, restaurants and bakeries', 'Coaching centres and institutes', 'Clinics, labs and pharmacies', 'Gulf-trade, travel and service companies', 'Contractors and builders'],
    faqExtra: { q: 'Can you work with Malappuram businesses remotely?', a: 'Yes. Most of the work happens on WhatsApp and video calls, and we can meet in person when needed.' },
    desc: 'Website design for businesses in Malappuram town. Mobile-friendly sites with WhatsApp enquiry and local SEO. Packages from ₹9,999.',
  },
  {
    slug: 'manjeri',
    name: 'Manjeri',
    eyebrow: 'Manjeri, Malappuram',
    intro: 'UXNOVA designs websites for shops, clinics and service businesses in Manjeri. Simple, fast and easy for customers to contact you.',
    who: 'Manjeri is a busy commercial town, and customers compare options online before they visit. A clear website makes your business easy to choose.',
    businesses: ['Textile and electronics shops', 'Hospitals and clinics', 'Schools and tuition centres', 'Restaurants and catering', 'Real estate and construction', 'Workshops and service centres'],
    faqExtra: { q: 'Do you serve Manjeri businesses?', a: 'Yes. We work with businesses across Malappuram district, including Manjeri, over WhatsApp, phone or in person.' },
    desc: 'Website design for businesses in Manjeri. Mobile-friendly sites with WhatsApp enquiry and local SEO. Packages from ₹9,999.',
  },
  {
    slug: 'kottakkal',
    name: 'Kottakkal',
    eyebrow: 'Kottakkal, Malappuram',
    intro: 'UXNOVA builds professional websites for businesses in Kottakkal, from shops and clinics to wellness and service providers.',
    who: 'People find Kottakkal businesses by searching online. A fast website with clear details and a WhatsApp button helps them choose you.',
    businesses: ['Wellness and Ayurveda services', 'Clinics and pharmacies', 'Shops and showrooms', 'Training and coaching institutes', 'Restaurants and homestays', 'Local manufacturers and traders'],
    faqExtra: { q: 'Do you serve Kottakkal businesses?', a: 'Yes. We work with businesses across Malappuram district, including Kottakkal, over WhatsApp, phone or in person.' },
    desc: 'Website design for businesses in Kottakkal. Mobile-friendly sites with WhatsApp enquiry and local SEO. Packages from ₹9,999.',
  },
];
