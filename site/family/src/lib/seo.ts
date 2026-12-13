// JSON-LD builders (plain objects) for the hub, posts, breadcrumbs and FAQs.
import type { FaqItem } from './faq';
import { BASE_PATH, HUB, ORIGIN, publicPath } from './site';

export type JsonLd = Record<string, unknown>;

export function hubWebSiteLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: HUB.name,
    url: `${ORIGIN}${BASE_PATH}/`,
    description: HUB.tagline,
    inLanguage: 'en-IN',
  };
}

export function postArticleLd(post: {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
  readonly published: string;
  readonly updated: string;
  readonly author: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url: `${ORIGIN}${publicPath(post.slug)}`,
    mainEntityOfPage: `${ORIGIN}${publicPath(post.slug)}`,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'Oriz', url: `${ORIGIN}/` },
    image: `${ORIGIN}${BASE_PATH}/og-default.png`,
  };
}

export function crumbsLd(items: readonly { readonly name: string; readonly url: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqsLd(items: readonly FaqItem[]): JsonLd | null {
  if (items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
