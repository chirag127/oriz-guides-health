import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { type ChartSpec, formatIndian } from '~/lib/chart-spec';

// Two series colours that read in light and dark mode.
const COLORS = ['#2563eb', '#ea580c', '#16a34a', '#9333ea'];

function short(value: number): string {
  if (Math.abs(value) >= 10_000_000) return `${(value / 10_000_000).toFixed(1)} cr`;
  if (Math.abs(value) >= 100_000) return `${(value / 100_000).toFixed(1)} L`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(0)}k`;
  return String(value);
}

export function ChartDrawing({ spec }: { readonly spec: ChartSpec }) {
  const data = spec.data.map((row) => ({ ...row }));
  const tooltipFormatter = (value: unknown) =>
    typeof value === 'number' ? formatIndian(value) : String(value);
  const axis = { stroke: 'currentColor', fontSize: 12 };
  return (
    <ResponsiveContainer width="100%" height="100%">
      {spec.type === 'bar' ? (
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis
            dataKey={spec.xKey}
            tick={axis}
            tickFormatter={(v: string) => String(v).split(' (')[0] ?? v}
          />
          <YAxis tick={axis} tickFormatter={short} width={48} />
          <Tooltip formatter={tooltipFormatter} contentStyle={{ color: '#111' }} />
          <Legend />
          {spec.series.map((s, i) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} fill={COLORS[i % COLORS.length]} />
          ))}
        </BarChart>
      ) : (
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey={spec.xKey} tick={axis} />
          <YAxis tick={axis} tickFormatter={short} width={48} />
          <Tooltip formatter={tooltipFormatter} contentStyle={{ color: '#111' }} />
          <Legend />
          {spec.series.map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={2}
              dot
            />
          ))}
        </LineChart>
      )}
    </ResponsiveContainer>
  );
}
