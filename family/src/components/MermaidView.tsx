import { useEffect, useId, useRef, useState } from 'react';

/**
 * Mermaid diagram. The static HTML shows the diagram source in a <pre> (readable without JavaScript).
 * mermaid (about 600 KB) loads only when the diagram scrolls near the viewport, then replaces the source
 * with an SVG that follows the light or dark theme.
 */
export function MermaidView({ chart }: { readonly chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    const render = async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default', securityLevel: 'strict' });
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        // Keep the source text visible if mermaid cannot render it.
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  return (
    <div ref={ref} className="not-prose my-6 overflow-x-auto rounded-lg border bg-card p-4" data-mermaid="">
      {svg ? (
        <div
          className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG from mermaid with securityLevel strict, built from our own post source.
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <pre className="m-0 whitespace-pre-wrap text-xs text-muted-foreground">{chart}</pre>
      )}
    </div>
  );
}
