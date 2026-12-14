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
];
