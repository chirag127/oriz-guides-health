// Header, footer and sidebar link lists for the health hub, built from the taxonomy.
import { hubHref } from './site';
import { CATEGORIES, categoryPath } from './taxonomy';

export interface Link {
  readonly label: string;
  readonly href: string;
}

export const categoryLinks: readonly Link[] = CATEGORIES.map((category) => ({
  label: category.title,
  href: hubHref(categoryPath(category.slug)),
}));

export const headerNav: readonly Link[] = [
  { label: 'Topics', href: hubHref('/#topics') },
  { label: 'Latest guides', href: hubHref('/#latest') },
];

export const moreLinks: readonly Link[] = [
  { label: 'All blog hubs', href: 'https://oriz.in/blog/' },
  { label: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-health' },
];
