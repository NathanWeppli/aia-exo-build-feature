'use client';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MonthlyPoint } from '@/lib/reviews';

type Props = { data: MonthlyPoint[] };

export function TrendChart({ data }: Props) {
  return (
    <section className="flex flex-col gap-6 rounded-card bg-paper-white p-10 shadow-feature">
      <h2 className="text-subheading font-medium text-ink-black">
        Tendance de la note moyenne &amp; volume d&rsquo;avis
      </h2>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis
              yAxisId="volume"
              allowDecimals={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
            />
            <YAxis
              yAxisId="rating"
              orientation="right"
              domain={[0, 5]}
              tick={{ fontSize: 12, fill: '#6b7280' }}
            />
            <Tooltip
              formatter={(value, name) =>
                name === 'averageRating'
                  ? [Number(value).toFixed(1), 'Note moyenne']
                  : [value, 'Avis']
              }
              labelFormatter={(label) => label}
            />
            <Bar yAxisId="volume" dataKey="reviewCount" fill="#c7c7c7" radius={[4, 4, 0, 0]} />
            <Line
              yAxisId="rating"
              type="monotone"
              dataKey="averageRating"
              stroke="#0061ff"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
