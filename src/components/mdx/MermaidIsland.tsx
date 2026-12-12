import { Card, CardContent } from '@chirag127/oriz-shell/ui/card';
import { useEffect, useId, useRef, useState } from 'react';

export interface MermaidProps {
  readonly chart: string;
}

/** Diagram from a ```mermaid fence. The source text is in the static HTML; mermaid loads only when visible. */
export default function MermaidIsland({ chart }: MermaidProps) {
  const svgRef = useRef<HTMLDivElement>(null);
  const id = `mmd-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default' });
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  // securityLevel "strict"; the source is our own build-time MDX, so the SVG is safe.
  useEffect(() => {
    if (svg && svgRef.current) svgRef.current.innerHTML = svg;
  }, [svg]);

  return (
    <Card size="sm" className="not-prose my-8 overflow-x-auto">
      <CardContent>
        {svg ? (
          <div ref={svgRef} role="img" aria-label="Diagram" className="flex justify-center" />
        ) : (
          <pre className="m-0 whitespace-pre-wrap text-xs text-muted-foreground">
            {failed ? `Diagram could not be drawn. Source:\n${chart}` : chart}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}
