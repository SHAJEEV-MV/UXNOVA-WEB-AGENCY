/**
 * Central site facts. Change things here once and they update everywhere.
 * Only confirmed information belongs here: no invented phone, email, address or social URLs.
 */
export const site = {
  name: 'UXNOVA',
  url: (import.meta.env.PUBLIC_SITE_URL as string | undefined) ?? 'https://uxnova.in',
  domain: 'uxnova.in',
  tagline: 'DESIGN. DEVELOP. AUTOMATE.',
  positioning: 'We Build Digital Experiences That Grow Businesses.',
  description:
    'UXNOVA is a digital solutions agency in Kerala, India. We design and build professional websites, web applications and business automation that help businesses grow.',
  location: 'Kerala, India',
  // Add real values here when confirmed. Empty = not shown on the site.
  // Placeholder confirmed by owner. Mailbox/delivery NOT yet verified: do not wire up email sending until confirmed.
  email: 'hello@uxnova.in',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shajeevmv/' },
    { label: 'Behance', href: 'https://www.behance.net/shajimecheri' },
  ] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Solutions', href: '/solutions/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
] as const;

// Header navigation (homepage sections + Contact). Solutions and About stay reachable
// from the footer, which still uses `nav` above.
export const headerNav = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#portfolio' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const headerCta = { label: 'Get a Free Quote', href: '/contact/' } as const;

export const footerServices = [
  { label: 'Website Design & Development', href: '/services/#website-design-development' },
  { label: 'Web Application Development', href: '/services/#web-application-development' },
  { label: 'AI & Business Automation', href: '/services/#ai-business-automation' },
  { label: 'UI/UX Design', href: '/services/#ui-ux-design' },
  { label: 'Website Design in Perinthalmanna', href: '/website-design-perinthalmanna/' },
  { label: 'Website Design in Malappuram', href: '/website-design-malappuram/' },
  { label: 'Website Design in Manjeri', href: '/website-design-manjeri/' },
  { label: 'Website Design in Kottakkal', href: '/website-design-kottakkal/' },
] as const;

export const footerLegal = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms/' },
] as const;
