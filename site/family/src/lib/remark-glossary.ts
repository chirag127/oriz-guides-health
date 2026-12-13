// Remark plugin: wraps the first use of each glossary term in a post with <GlossaryTerm id="...">.
// Runs at build time. Skips headings, links, code, tables and JSX attributes, so it never changes
// a heading or breaks a link.
import type { PhrasingContent, Root, Text } from 'mdast';
import type { MdxJsxTextElement } from 'mdast-util-mdx-jsx';
import { GLOSSARY, type GlossaryEntry } from './glossary';

const SKIP_TYPES = new Set([
  'heading',
  'link',
  'linkReference',
  'inlineCode',
  'code',
  'table',
  'mdxJsxTextElement',
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export interface Matcher {
  readonly entry: GlossaryEntry;
  readonly pattern: RegExp;
}

export function matchers(entries: readonly GlossaryEntry[]): Matcher[] {
  return entries.map((entry) => {
    const alternatives = [...entry.terms].sort((a, b) => b.length - a.length).map(escapeRegExp);
    // Acronyms (all capitals) match case-sensitively; words match any case.
    const caseSensitive = entry.terms.every((term) => term === term.toUpperCase());
    return { entry, pattern: new RegExp(`\\b(?:${alternatives.join('|')})\\b`, caseSensitive ? '' : 'i') };
  });
}

function termNode(id: string, text: string): MdxJsxTextElement {
  return {
    type: 'mdxJsxTextElement',
    name: 'GlossaryTerm',
    attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
    children: [{ type: 'text', value: text }],
  };
}

/** Splits one text value at the first match. Returns the replacement nodes, or null for no match. */
export function splitText(value: string, matcher: Matcher): PhrasingContent[] | null {
  const match = matcher.pattern.exec(value);
  if (!match) return null;
  const before = value.slice(0, match.index);
  const after = value.slice(match.index + match[0].length);
  const nodes: PhrasingContent[] = [];
  if (before) nodes.push({ type: 'text', value: before });
  nodes.push(termNode(matcher.entry.id, match[0]) as unknown as PhrasingContent);
  if (after) nodes.push({ type: 'text', value: after });
  return nodes;
}

interface AnyParent {
  type: string;
  children?: AnyNode[];
}
type AnyNode = AnyParent & Partial<Text>;

export function remarkGlossary(entries: readonly GlossaryEntry[] = GLOSSARY) {
  const all = matchers(entries);
  return (tree: Root): void => {
    const pending = new Set(all.map((m) => m.entry.id));

    const walk = (parent: AnyParent): void => {
      const children = parent.children;
      if (!children) return;
      for (let i = 0; i < children.length && pending.size > 0; i += 1) {
        const child = children[i];
        if (!child) continue;
        if (child.type === 'text' && typeof child.value === 'string') {
          for (const matcher of all) {
            if (!pending.has(matcher.entry.id)) continue;
            const replacement = splitText(child.value, matcher);
            if (!replacement) continue;
            pending.delete(matcher.entry.id);
            children.splice(i, 1, ...(replacement as unknown as AnyNode[]));
            // The term node is at i or i + 1; continue after it so the rest of the text is scanned.
            i += replacement[0]?.type === 'text' ? 1 : 0;
            break;
          }
        } else if (!SKIP_TYPES.has(child.type)) {
          walk(child);
        }
      }
    };

    walk(tree as unknown as AnyParent);
  };
}
