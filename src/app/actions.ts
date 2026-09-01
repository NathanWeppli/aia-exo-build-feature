'use server';
import { extractReviewsFromZip } from '@/lib/parse-takeout';
import {
  computeAverageRating,
  computeMonthlyTrend,
  computeRatingAlert,
  computeRatingDistribution,
  computeRecentNegativeReviews,
  type MonthlyPoint,
  type RatingAlert,
  type Review,
  type StarRating,
} from '@/lib/reviews';

export type ParseResult =
  | {
      ok: true;
      averageRating: number;
      totalReviews: number;
      monthlyTrend: MonthlyPoint[];
      ratingAlert: RatingAlert;
      ratingDistribution: Record<StarRating, number>;
      recentNegativeReviews: Review[];
    }
  | { ok: false; error: string };

export async function parseReviews(
  _prev: ParseResult | null,
  formData: FormData,
): Promise<ParseResult> {
  const file = formData.get('zip');
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: 'Choisis un fichier ZIP avant de lancer l’analyse.' };
  }
  try {
    const buffer = await file.arrayBuffer();
    const reviews = await extractReviewsFromZip(buffer);
    if (reviews.length === 0) {
      return {
        ok: false,
        error: 'Aucune review trouvée dans ce ZIP. Vérifie que c’est bien un export Google Takeout « Fiche d’établissement ».',
      };
    }
    const monthlyTrend = computeMonthlyTrend(reviews);
    return {
      ok: true,
      averageRating: computeAverageRating(reviews),
      totalReviews: reviews.length,
      monthlyTrend,
      ratingAlert: computeRatingAlert(monthlyTrend),
      ratingDistribution: computeRatingDistribution(reviews),
      recentNegativeReviews: computeRecentNegativeReviews(reviews),
    };
  } catch {
    return {
      ok: false,
      error: 'Impossible de lire ce ZIP. Vérifie que c’est bien un export Google Takeout valide.',
    };
  }
}
