/** Homepage content. Edit wording here; the layout components never need to change. */
import {
  Palette,
  Code,
  Workflow,
  Headset,
  Search,
  PenTool,
  Rocket,
  Eye,
  IndianRupee,
  LifeBuoy,
  MonitorSmartphone,
  AppWindow,
  Bot,
  LayoutDashboard,
  Compass,
} from '@lucide/astro';

export const valueProps = [
  { icon: Palette, title: 'Professional Design', text: 'Clear, modern interfaces that make a strong first impression and build trust with your customers.' },
  { icon: Code, title: 'Modern Development', text: 'Fast, secure and mobile-friendly websites and applications, built to be easy to maintain.' },
  { icon: Workflow, title: 'Smart Automation', text: 'Less manual work. Simple automation for enquiries, follow-ups and everyday business tasks.' },
  { icon: Headset, title: 'Ongoing Support', text: 'Help after launch, so your website keeps working for your business as it grows.' },
] as const;

export const services = [
  {
    id: 'website-design-development',
    icon: MonitorSmartphone,
    visual: 'site-corp' as const,
    title: 'Website Design & Development',
    text: 'Fast, good-looking websites that explain what you do and make it easy for customers to contact you.',
    points: ['Business websites', 'Landing pages', 'Educational institute websites', 'E-commerce websites'],
    benefit: 'A site that builds trust and turns visitors into enquiries.',
  },
  {
    id: 'web-application-development',
    icon: AppWindow,
    visual: 'saas' as const,
    title: 'Web Application Development',
    text: 'Custom tools that replace spreadsheets and paperwork with one simple, secure system.',
    points: ['Business management systems', 'Admission management systems', 'Customer portals', 'Custom dashboards'],
    benefit: 'Less paperwork, with every record in one secure place.',
  },
  {
    id: 'ai-business-automation',
    icon: Bot,
    visual: 'automation' as const,
    title: 'AI & Business Automation',
    text: 'Connect your enquiries, messages and workflows so routine work happens on its own.',
    points: ['Lead management', 'Enquiry automation', 'Workflow automation', 'AI-powered business solutions'],
    benefit: 'Faster replies and fewer missed leads, without extra staff.',
  },
  {
    id: 'ui-ux-design',
    icon: PenTool,
    visual: 'uiux' as const,
    title: 'UI/UX Design',
    text: 'Thoughtful interface design that makes products easy and enjoyable to use.',
    points: ['Website UI/UX', 'Mobile application design', 'SaaS product design', 'User experience optimisation'],
    benefit: 'Products people understand quickly and enjoy using.',
  },
] as const;

export const eduGrowthFeatures = [
  { icon: MonitorSmartphone, label: 'Institute website' },
  { icon: Compass, label: 'Course catalogue' },
  { icon: Search, label: 'Student enquiry forms' },
  { icon: LayoutDashboard, label: 'Admissions CRM' },
  { icon: Headset, label: 'Follow-up management' },
  { icon: Eye, label: 'Admissions analytics' },
] as const;

export const process = [
  { n: '01', icon: Search, title: 'Discover', text: 'We understand your business, your customers and what the website needs to achieve.', outcome: 'A clear brief and an agreed scope.' },
  { n: '02', icon: PenTool, title: 'Design', text: 'We create the visual experience and user journey, and refine it with your feedback.', outcome: 'Page designs you review and approve.' },
  { n: '03', icon: Code, title: 'Develop', text: 'We build, test and optimise the solution so it works well on every device.', outcome: 'A tested build that works on every device.' },
  { n: '04', icon: Rocket, title: 'Launch & Grow', text: 'We deploy your website and provide ongoing support as your business grows.', outcome: 'Your website live, with support after launch.' },
] as const;

export const portfolio = [
  { id: 'education-institute-website', kind: 'site-edu', title: 'Education Institute Website', category: 'Website · Education', text: 'Course pages, admission enquiry and a clear path for parents and students.',
    year: '2026',
    challenge: 'Parents and students need to find the right course and enquire without hunting through pages.',
    outcome: 'Clear course pages and a short admission enquiry that works well on a phone.',
    tags: ['Course pages', 'Enquiry form', 'WhatsApp'],
  },
  { id: 'corporate-business-website', kind: 'site-corp', title: 'Corporate Business Website', category: 'Website · Business', text: 'A confident, credible online presence for a service business.',
    year: '2026',
    challenge: 'A service business needs to look credible and explain what it does within seconds.',
    outcome: 'A confident first screen, a clear services overview and an easy way to get in touch.',
    tags: ['Services', 'Credibility', 'Contact'],
  },
  { id: 'ecommerce-website', kind: 'shop', title: 'E-commerce Website', category: 'Website · E-commerce', text: 'A clean product catalogue designed for easy browsing on mobile.',
    year: '2026',
    challenge: 'Shoppers browse on their phones, so catalogues must be quick to scan and simple to navigate.',
    outcome: 'A clean product grid with search, categories and a clear cart or enquiry flow.',
    tags: ['Catalogue', 'Search', 'Mobile-first'],
  },
  { id: 'saas-dashboard', kind: 'saas', title: 'SaaS Dashboard', category: 'Web App · SaaS', text: 'A calm, data-focused dashboard for day-to-day business tracking.',
    year: '2026',
    challenge: 'Business owners need to see how things are going without digging through spreadsheets.',
    outcome: 'Overview cards, charts and navigation that make daily tracking easy to scan.',
    tags: ['Dashboard', 'Charts', 'Design system'],
  },
  { id: 'admissions-management-interface', kind: 'admissions', title: 'Admissions Management Interface', category: 'Web App · Education', text: 'Track every enquiry from first contact to admission in one place.',
    year: '2026',
    challenge: 'Enquiries get lost between calls, messages and notebooks, so follow-ups are missed.',
    outcome: 'A pipeline board that shows every enquiry from first contact to admission.',
    tags: ['Pipeline', 'Follow-ups', 'Status'],
  },
  { id: 'business-automation-interface', kind: 'automation', title: 'Business Automation Interface', category: 'Automation', text: 'Visual workflows that route enquiries and trigger follow-ups.',
    year: '2026',
    challenge: 'Routine replies and hand-offs take time away from the work that matters.',
    outcome: 'Visual workflows that route enquiries, send replies and notify the right person.',
    tags: ['Workflows', 'Replies', 'Notifications'],
  },
] as const;

export const whyReasons = [
  { icon: PenTool, title: 'Design-focused approach', text: 'We are designers first. Every page is planned around how people actually read, decide and get in touch.' },
  { icon: IndianRupee, title: 'Transparent pricing', text: 'Clear packages with everything listed, so you know the cost and what is included before we start.' },
  { icon: Code, title: 'Modern development', text: 'Current, lightweight technology that loads quickly on mobile and is built to last.' },
  { icon: LifeBuoy, title: 'Ongoing support', text: 'We stay available after launch for fixes, updates and the next stage of your growth.' },
] as const;
