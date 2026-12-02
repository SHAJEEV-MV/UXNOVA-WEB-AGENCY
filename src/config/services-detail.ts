/** Detailed service content for the Services page. Wording is deliberately factual: no invented results. */
import type { WhatsappTopic } from '../lib/whatsapp';

export const servicesDetail = [
  {
    id: 'website-design-development',
    title: 'Website Design & Development',
    visual: 'site-corp' as const,
    whatsapp: 'serviceWebsite' as WhatsappTopic,
    contactService: 'website',
    intro:
      'We design and build fast, mobile-friendly websites that explain what your business does and make it easy for customers to contact you.',
    offers: [
      { title: 'Business websites', text: 'A clear company website with your services, your story and simple ways to get in touch.' },
      { title: 'Landing pages', text: 'A focused single page for an offer, an admission drive or a new service.' },
      { title: 'Educational institute websites', text: 'Courses, admission enquiries and information for students and parents, in one place.' },
      { title: 'E-commerce websites', text: 'A product catalogue designed for easy browsing. Payment integration is scoped and quoted separately.' },
    ],
    goodFor: ['Small and medium businesses', 'Educational institutions and coaching centres', 'Professional service providers'],
    includes: ['Responsive design for mobile, tablet and desktop', 'WhatsApp and enquiry form integration', 'Basic SEO setup', 'English, Malayalam or bilingual content'],
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    visual: 'saas' as const,
    whatsapp: 'serviceWebApp' as WhatsappTopic,
    contactService: 'webapp',
    intro:
      'Custom web tools that replace spreadsheets, paperwork and scattered messages with one simple, secure system your team can use every day.',
    offers: [
      { title: 'Business management systems', text: 'Track customers, work and payments in one organised place.' },
      { title: 'Admission management systems', text: 'Manage student enquiries, follow-ups and admissions from first contact to enrolment.' },
      { title: 'Customer portals', text: 'Give customers a secure area to see their information and updates.' },
      { title: 'Custom dashboards', text: 'Clear views of the numbers that matter to your business.' },
    ],
    goodFor: ['Growing businesses with manual processes', 'Institutes managing many enquiries', 'Startups building a first product'],
    includes: ['A clear scope and written quotation before work starts', 'Secure sign-in and access control where needed', 'Designed and tested on real devices', 'Room to grow as your needs change'],
  },
  {
    id: 'ai-business-automation',
    title: 'AI & Business Automation',
    visual: 'automation' as const,
    whatsapp: 'serviceAutomation' as WhatsappTopic,
    contactService: 'automation',
    intro:
      'We connect your enquiries, messages and everyday workflows so routine work happens on its own, and your team can focus on customers.',
    offers: [
      { title: 'Lead management', text: 'Capture enquiries in one place and see which ones need attention.' },
      { title: 'Enquiry automation', text: 'Instant acknowledgements, assignment and reminders so no enquiry is forgotten.' },
      { title: 'Workflow automation', text: 'Turn repeated manual steps into simple, reliable automated flows.' },
      { title: 'AI-powered business solutions', text: 'Practical AI helpers for tasks like answering common questions or organising information.' },
    ],
    goodFor: ['Businesses handling many repeat enquiries', 'Teams doing manual follow-ups', 'Anyone ready to save time on routine tasks'],
    includes: ['A review of where automation will genuinely help', 'Simple flows you can understand and control', 'Human review where accuracy matters', 'Clear explanation of costs, including any paid third-party tools'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    visual: 'uiux' as const,
    whatsapp: 'serviceUiux' as WhatsappTopic,
    contactService: 'uiux',
    intro:
      'Thoughtful interface design that makes websites and products easy to understand and enjoyable to use, before a single line of code is written.',
    offers: [
      { title: 'Website UI/UX', text: 'Page structure, layout and visual design planned around how visitors actually decide.' },
      { title: 'Mobile application design', text: 'Clear, touch-friendly app screens and user journeys.' },
      { title: 'SaaS product design', text: 'Dashboards and workflows for software products, built on a consistent design system.' },
      { title: 'User experience optimisation', text: 'A review of an existing site or product, with practical recommendations to make it clearer.' },
    ],
    goodFor: ['Startups shaping a new product', 'Businesses with a confusing existing website', 'Teams that already have developers'],
    includes: ['User journeys and wireframes', 'Visual design with a reusable design system', 'Interactive prototypes where useful', 'Design files handed over for development'],
  },
] as const;
