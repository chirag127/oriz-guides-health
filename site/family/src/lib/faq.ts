// Extracts FAQ question/answer pairs from a post's raw MDX at build time so every post with a
// "## Frequently asked questions" (or "## FAQ") section automatically emits FAQPage JSON-LD.
export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFaqsFromMdx(raw: string): FaqItem[] {
  // Strip frontmatter if present.
  const body = raw.replace(/^---[\s\S]*?---\s*/, '');
  const sectionMatch = /^##\s+(?:Frequently asked questions|FAQ)\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/im.exec(
    body,
  );
  if (!sectionMatch) return [];
  const section = sectionMatch[1] ?? '';

  const items: FaqItem[] = [];
  const headingPattern = /^###\s+(.+?)\s*$/gm;
  const matches = [...section.matchAll(headingPattern)];
  for (let i = 0; i < matches.length; i += 1) {
    const current = matches[i];
    if (!current || current.index === undefined) continue;
    const question = stripMarkdown(current[1] ?? '');
    const start = current.index + current[0].length;
    const end = matches[i + 1]?.index ?? section.length;
    const answer = stripMarkdown(section.slice(start, end));
    if (question && answer) {
      items.push({ question, answer });
    }
  }
  return items;
}
