/** Website packages. One source of truth for the homepage and the future Pricing page. */
import type { WhatsappTopic } from '../lib/whatsapp';

export interface Package {
  id: 'starter' | 'business' | 'premium';
  name: string;
  price: string;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  whatsapp: WhatsappTopic;
}

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹9,999',
    description: 'A professional online presence for small businesses.',
    features: [
      'Up to 3 website pages',
      'Custom responsive design',
      'Mobile and tablet optimisation',
      'WhatsApp integration',
      'Contact enquiry form',
      'Basic SEO setup',
      'Social media links',
      '2 design revisions',
    ],
    cta: 'Choose Starter',
    whatsapp: 'starter',
  },
  {
    id: 'business',
    name: 'Business',
    price: '₹14,999',
    badge: 'MOST POPULAR',
    description: 'A complete business website designed to showcase services and generate enquiries.',
    features: [
      'Up to 5 website pages',
      'Custom UI design',
      'Mobile and tablet optimisation',
      'Services and product sections',
      'Enquiry form',
      'WhatsApp integration',
      'Google Maps integration',
      'Basic SEO setup',
      'Social media integration',
      '3 design revisions',
    ],
    cta: 'Choose Business',
    whatsapp: 'business',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹24,999',
    description: 'A premium website for businesses requiring more pages and advanced presentation.',
    features: [
      'Up to 8 website pages',
      'Premium custom UI/UX',
      'Advanced responsive layouts',
      'Portfolio or project gallery',
      'Advanced enquiry forms',
      'WhatsApp integration',
      'Google Maps integration',
      'Basic SEO setup',
      'Performance optimisation',
      'Blog or news section',
      '4 design revisions',
    ],
    cta: 'Choose Premium',
    whatsapp: 'premium',
  },
];

export const pricingNotes = [
  'Prices shown are starting project prices. The final cost depends on your requirements.',
  'All prices are in Indian Rupees (₹).',
  'Domain registration and hosting are charged separately.',
  'Paid third-party subscriptions are charged separately.',
  'Additional functionality beyond the package is charged separately and quoted before work begins.',
];
