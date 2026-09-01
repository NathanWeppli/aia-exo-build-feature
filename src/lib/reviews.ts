export type StarRating = 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE';

export type Review = {
  reviewer: { displayName: string };
  starRating: StarRating;
  comment?: string;
  createTime: string;
};

const STAR_TO_NUMBER: Record<StarRating, number> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

export function starToNumber(s: StarRating): number {
  return STAR_TO_NUMBER[s];
}

export function computeAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + starToNumber(r.starRating), 0);
  return sum / reviews.length;
}

export type MonthlyPoint = { month: string; averageRating: number; reviewCount: number };

export function computeMonthlyTrend(reviews: Review[]): MonthlyPoint[] {
  const byMonth = new Map<string, { sum: number; count: number }>();
  for (const r of reviews) {
    const month = r.createTime.slice(0, 7);
    const entry = byMonth.get(month) ?? { sum: 0, count: 0 };
    entry.sum += starToNumber(r.starRating);
    entry.count += 1;
    byMonth.set(month, entry);
  }
  return Array.from(byMonth.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { sum, count }]) => ({
      month,
      averageRating: sum / count,
      reviewCount: count,
    }));
}

export type RatingAlert = {
  currentMonth: string;
  currentAverage: number;
  currentReviewCount: number;
  previousMonth: string | null;
  previousAverage: number | null;
  previousReviewCount: number | null;
  priorMonth: string | null;
  priorAverage: number | null;
  priorReviewCount: number | null;
  delta: number | null;
  isDrop: boolean;
};

export function computeRatingAlert(monthlyTrend: MonthlyPoint[]): RatingAlert {
  const current = monthlyTrend[monthlyTrend.length - 1];
  const previous = monthlyTrend[monthlyTrend.length - 2] ?? null;
  const prior = monthlyTrend[monthlyTrend.length - 3] ?? null;
  const delta = previous ? current.averageRating - previous.averageRating : null;
  return {
    currentMonth: current.month,
    currentAverage: current.averageRating,
    currentReviewCount: current.reviewCount,
    previousMonth: previous?.month ?? null,
    previousAverage: previous?.averageRating ?? null,
    previousReviewCount: previous?.reviewCount ?? null,
    priorMonth: prior?.month ?? null,
    priorAverage: prior?.averageRating ?? null,
    priorReviewCount: prior?.reviewCount ?? null,
    delta,
    isDrop: delta !== null && delta <= -0.3,
  };
}

export function computeRatingDistribution(reviews: Review[]): Record<StarRating, number> {
  const distribution: Record<StarRating, number> = { ONE: 0, TWO: 0, THREE: 0, FOUR: 0, FIVE: 0 };
  for (const r of reviews) {
    distribution[r.starRating] += 1;
  }
  return distribution;
}

export function computeRecentNegativeReviews(reviews: Review[], limit = 5): Review[] {
  return reviews
    .filter((r) => starToNumber(r.starRating) <= 3)
    .sort((a, b) => b.createTime.localeCompare(a.createTime))
    .slice(0, limit);
}
