// Build-time remark plugins for health posts:
// 1. remarkMermaid: turns ```mermaid code fences into <Mermaid chart="..." /> JSX elements so the client
//    component can render them lazily without shipping mermaid in the initial page bundle.
// 2. remarkGlossary: wraps the first whole-word mention of each term in lib/glossary.ts in a post with
//    <Term id="..." title="..." definition="...">...</Term> (native HTML popover, zero JS).
import type { Code, Paragraph, PhrasingContent, Root, Text } from 'mdast';
import { visit } from 'unist-util-visit';
import { GLOSSARY, type GlossaryTerm } from './glossary';

interface MdxJsxAttribute {
  type: 'mdxJsxAttribute';
  name: string;
  value: string;
}

interface MdxJsxElement {
  type: 'mdxJsxFlowElement' | 'mdxJsxTextElement';
  name: string;
  attributes: MdxJsxAttribute[];
  children: PhrasingContent[];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SORTED_TERMS: readonly GlossaryTerm[] = [...GLOSSARY].sort((a, b) => b.match.length - a.match.length);
const TERM_BY_TEXT = new Map(SORTED_TERMS.map((term) => [term.match, term]));
const TERM_PATTERN =
  SORTED_TERMS.length > 0
    ? new RegExp(
        `(?<![A-Za-z0-9-])(${SORTED_TERMS.map((t) => escapeRegex(t.match)).join('|')})(?![A-Za-z0-9-])`,
        'g',
      )
    : null;

/** Turns fenced ```mermaid blocks into <Mermaid chart="..." /> elements at MDX compile time. */
export function remarkMermaid() {
  return (tree: Root): void => {
    visit(tree, 'code', (node: Code, index, parent) => {
      if (!parent || index === undefined || node.lang?.toLowerCase() !== 'mermaid') return;
      const chart = node.value.trim();
      if (!chart) return;
      const replacement: MdxJsxElement = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: chart }],
        children: [],
      };
      (parent.children as unknown[])[index] = replacement;
    });
  };
}

/** Adds the post's author and last-checked date to every <NotAdvice> element at compile time. */
export function remarkNotAdviceMeta() {
  return (tree: Root, file: { data: { astro?: { frontmatter?: Record<string, unknown> } } }): void => {
    const front = file.data.astro?.frontmatter ?? {};
    const day = (value: unknown): string =>
      value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '');
    const options = { author: day(front.author), lastChecked: day(front.lastChecked) };
    visit(tree, (node) => {
      const element = node as unknown as Partial<MdxJsxElement>;
      if (
        (element.type !== 'mdxJsxFlowElement' && element.type !== 'mdxJsxTextElement') ||
        element.name !== 'NotAdvice' ||
        !element.attributes
      ) {
        return;
      }
      const names = new Set(element.attributes.map((attr) => attr.name));
      if (!names.has('author') && options.author) {
        element.attributes.push({ type: 'mdxJsxAttribute', name: 'author', value: options.author });
      }
      if (!names.has('lastChecked') && options.lastChecked) {
        element.attributes.push({ type: 'mdxJsxAttribute', name: 'lastChecked', value: options.lastChecked });
      }
    });
  };
}

/**
 * Wraps the first appearance of each glossary term in paragraph text with a <Term> popover element.
 * Skips headings, links, inline code, and custom JSX components so it never nests interactive controls.
 */
export function remarkGlossary() {
  return (tree: Root): void => {
    if (!TERM_PATTERN) return;
    const used = new Set<string>();

    visit(tree, 'paragraph', (paragraph: Paragraph) => {
      const next: PhrasingContent[] = [];
      let changed = false;

      for (const child of paragraph.children) {
        if (child.type !== 'text') {
          next.push(child);
          continue;
        }
        const pieces = splitTextNode(child, used);
        if (pieces.length === 1 && pieces[0] === child) {
          next.push(child);
        } else {
          changed = true;
          next.push(...pieces);
        }
      }

      if (changed) {
        paragraph.children = next;
      }
    });
  };
}

function splitTextNode(node: Text, used: Set<string>): PhrasingContent[] {
  if (!TERM_PATTERN) return [node];
  TERM_PATTERN.lastIndex = 0;
  const out: PhrasingContent[] = [];
  let cursor = 0;
  let matched = false;

  for (const hit of node.value.matchAll(TERM_PATTERN)) {
    const text = hit[1];
    const start = hit.index ?? -1;
    if (!text || start < 0) continue;
    const term = TERM_BY_TEXT.get(text);
    if (!term || used.has(term.id)) continue;

    used.add(term.id);
    matched = true;
    if (start > cursor) {
      out.push({ type: 'text', value: node.value.slice(cursor, start) });
    }
    const element: MdxJsxElement = {
      type: 'mdxJsxTextElement',
      name: 'Term',
      attributes: [
        { type: 'mdxJsxAttribute', name: 'id', value: term.id },
        { type: 'mdxJsxAttribute', name: 'title', value: term.title },
        { type: 'mdxJsxAttribute', name: 'definition', value: term.definition },
      ],
      children: [{ type: 'text', value: text }],
    };
    out.push(element as unknown as PhrasingContent);
    cursor = start + text.length;
  }

  if (!matched) return [node];
  if (cursor < node.value.length) {
    out.push({ type: 'text', value: node.value.slice(cursor) });
  }
  return out;
}
