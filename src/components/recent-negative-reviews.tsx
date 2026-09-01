import { starToNumber, type Review } from '@/lib/reviews';

type Props = { reviews: Review[] };

const DATE_FORMATTER = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function RecentNegativeReviews({ reviews }: Props) {
  return (
    <section className="flex flex-col gap-6 rounded-card bg-paper-white p-10 shadow-feature">
      <h2 className="text-subheading font-medium text-ink-black">
        Avis récents à surveiller (≤&nbsp;3★)
      </h2>
      {reviews.length === 0 ? (
        <p className="text-body leading-body text-slate-gray">
          Aucun avis à 3★ ou moins dans cet export — bon signe.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {reviews.map((r, i) => (
            <li
              key={`${r.reviewer.displayName}-${r.createTime}-${i}`}
              className="flex flex-col gap-1 rounded-input border border-cloud-canvas p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-body font-medium text-ink-black">
                  {r.reviewer.displayName}
                </span>
                <span className="text-body text-signal-orange">
                  {starToNumber(r.starRating)}★
                </span>
              </div>
              <span className="text-caption text-slate-gray">
                {DATE_FORMATTER.format(new Date(r.createTime))}
              </span>
              {r.comment && (
                <p className="text-body leading-body text-ink-black">{r.comment}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
