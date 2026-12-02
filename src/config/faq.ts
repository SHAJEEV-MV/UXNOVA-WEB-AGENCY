/**
 * FAQ answers. Used on the page AND in FAQPage structured data, so they must stay honest and plain text.
 * ⚠ Items marked CONFIRM contain a business judgement (timeline / support). Owner to confirm before launch.
 */
export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'Our website packages start at ₹9,999 for Starter, ₹14,999 for Business and ₹24,999 for Premium. Each package lists exactly what is included. Domain, hosting and paid third-party tools are charged separately, and advanced custom features are quoted separately after we understand your needs.',
  },
  {
    // CONFIRM: timeline wording
    q: 'How long does website development take?',
    a: 'It depends on the number of pages and how quickly content and feedback are shared. Smaller websites generally take a few weeks, and larger or custom projects take longer. We agree a realistic timeline with you before starting work.',
  },
  {
    q: 'Is domain and hosting included?',
    a: 'No. Domain registration and hosting are separate costs paid to the provider you choose. We can guide you on what to buy and set everything up so your website goes live correctly.',
  },
  {
    q: 'Can you create Malayalam and English websites?',
    a: 'Yes. We can build websites in English, Malayalam or both, with fonts and layouts designed to read well in each language.',
  },
  {
    q: 'Can I request additional features?',
    a: 'Yes. Features beyond the package inclusions, such as booking, payments, member areas or integrations, can be added. We review your requirement and share a separate quotation before any extra work begins.',
  },
  {
    // CONFIRM: maintenance scope and pricing
    q: 'Do you provide maintenance?',
    a: 'Yes. We offer ongoing support after launch, including updates and fixes. The scope and cost of maintenance depend on your website, and we confirm them with you in writing.',
  },
  {
    q: 'Can you develop custom web applications?',
    a: 'Yes. Beyond business websites, we design and build web applications such as admission management systems, customer portals, business management tools and custom dashboards. Share your idea and we will suggest a practical way to build it.',
  },
] as const;
