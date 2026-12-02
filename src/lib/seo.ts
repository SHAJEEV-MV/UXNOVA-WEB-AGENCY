import { site } from '../config/site';

export interface Crumb {
  label: string;
  href: string;
}

/** BreadcrumbList structured data. The first crumb is always Home. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  const all: Crumb[] = [{ label: 'Home', href: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };
}
