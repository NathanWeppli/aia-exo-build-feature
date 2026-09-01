'use client';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { StarRating } from '@/lib/reviews';

type Props = { distribution: Record<StarRating, number> };

const ORDER: StarRating[] = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'];

export function RatingDistribution({ distribution }: Props) {
  const data = ORDER.map((star, i) => ({
    star: `${i + 1}★`,
    count: distribution[star],
  }));

  return (
    <section className="flex flex-col gap-6 rounded-card bg-paper-white p-10 shadow-feature">
      <h2 className="text-subheading font-medium text-ink-black">Répartition par note</h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis dataKey="star" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip formatter={(value) => [value, 'Avis']} />
            <Bar dataKey="count" fill="#0061ff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
