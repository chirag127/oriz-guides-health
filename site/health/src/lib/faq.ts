// Builds FAQPage JSON-LD input from a post's visible FAQ section: a "## Frequently asked questions" (or
// "## Common questions" / "## FAQ") heading with "### Question" sub-headings. Only text that is on the page.
export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

const FAQ_HEADING = /^##\s+(frequently asked questions|common questions|faqs?)\s*$/i;

/** Markdown and MDX to plain text, for JSON-LD answers. */
export function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|\*|_|`)/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFaq(body: string): FaqEntry[] {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex((line) => FAQ_HEADING.test(line.trim()));
  if (start === -1) return [];
  const entries: FaqEntry[] = [];
  let question: string | null = null;
  let answer: string[] = [];
  const flush = (): void => {
    if (question) {
      const text = toPlainText(answer.join('\n'));
      if (text) entries.push({ question: toPlainText(question), answer: text });
    }
    question = null;
    answer = [];
  };
  for (const line of lines.slice(start + 1)) {
    const trimmed = line.trim();
    if (/^##\s/.test(trimmed)) break;
    const heading = /^###\s+(.+)$/.exec(trimmed);
    if (heading?.[1]) {
      flush();
      question = heading[1];
    } else if (question) {
      answer.push(line);
    }
  }
  flush();
  return entries;
}
