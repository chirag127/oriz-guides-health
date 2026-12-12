// JSON-LD builders for the health hub. Plain objects: the oriz-shell BaseLayout prints them as ld+json.
import { extractFaq } from './faq';
import type { Post } from './posts';
import { AUTHOR_URL, absoluteUrl, PUBLISHER, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

export type JsonLd = Record<string, unknown>;

export function homeJsonLd(): JsonLd[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_TAGLINE,
      inLanguage: 'en-IN',
    },
  ];
}

export function postJsonLd(post: Post): JsonLd[] {
  const url = absoluteUrl(`/${post.slug}/`);
  const nodes: JsonLd[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: post.published,
      dateModified: post.updated,
      inLanguage: 'en-IN',
      image: `${SITE_URL}og-default.png`,
      author: { '@type': 'Person', name: post.author, url: AUTHOR_URL },
      publisher: { '@type': 'Organization', name: PUBLISHER, url: 'https://oriz.in/' },
    },
  ];
  const faq = extractFaq(post.body);
  if (faq.length > 0) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: { '@type': 'Answer', text: entry.answer },
      })),
    });
  }
  return nodes;
}
