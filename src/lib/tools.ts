// <ToolLink app tool /> targets. Each oriz.in app has a base path (round 14 URL map). An unknown app fails the
// build, so a typo in a post never ships as a broken link.
import { SITE_ORIGIN } from './site';

const APP_BASE: Record<string, { readonly path: string; readonly name: string }> = {
  documents: { path: '/pdf/', name: 'PDF tools' },
  images: { path: '/images/', name: 'Image tools' },
  text: { path: '/text/', name: 'Text tools' },
  dev: { path: '/dev/', name: 'Developer tools' },
  money: { path: '/money/', name: 'Money calculators' },
  markets: { path: '/markets/', name: 'Market tools' },
  cards: { path: '/cards/', name: 'Credit cards' },
  learning: { path: '/learning/', name: 'Learning tools' },
  design: { path: '/design/', name: 'Design tools' },
  play: { path: '/play/', name: 'Games' },
};

const TOOL_TITLES: Record<string, { readonly title: string; readonly description: string }> = {
  'documents/merge': {
    title: 'Merge PDF files',
    description: 'Join scheme cards, reports and ID scans into one PDF. Files stay on your device.',
  },
  'images/compress': {
    title: 'Compress an image',
    description: 'Shrink a photo or scan to the size a portal accepts. Runs in your browser.',
  },
  'money/sip': {
    title: 'SIP calculator',
    description: 'See what a monthly saving grows to over time.',
  },
};

export interface ToolTarget {
  readonly href: string;
  readonly title: string;
  readonly description: string;
  readonly appName: string;
}

function humanize(slug: string): string {
  const text = slug.replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function toolTarget(app: string, tool: string): ToolTarget {
  const base = APP_BASE[app];
  if (!base) throw new Error(`ToolLink: unknown app "${app}" (known: ${Object.keys(APP_BASE).join(', ')})`);
  if (!/^[a-z0-9-]+$/.test(tool)) throw new Error(`ToolLink: bad tool slug "${tool}"`);
  const known = TOOL_TITLES[`${app}/${tool}`];
  return {
    href: `${SITE_ORIGIN}${base.path}${tool}/`,
    title: known?.title ?? humanize(tool),
    description: known?.description ?? `Free tool in ${base.name} on oriz.in.`,
    appName: base.name,
  };
}
