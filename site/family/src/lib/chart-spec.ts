export interface ChartSeries {
  readonly key: string;
  readonly label: string;
}

export interface ChartSpec {
  readonly type: 'bar' | 'line';
  readonly title: string;
  readonly xKey: string;
  readonly unit?: string;
  readonly data: readonly Record<string, string | number>[];
  readonly series: readonly ChartSeries[];
}

/** Formats a number the Indian way (12,34,567). */
export function formatIndian(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value);
}
