'use client';
import { useState } from 'react';
import type { RatingAlert } from '@/lib/reviews';

type Props = { alert: RatingAlert };

const MONTH_FORMATTER = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });

function formatMonth(month: string): string {
  const [year, m] = month.split('-').map(Number);
  return MONTH_FORMATTER.format(new Date(year, m - 1, 1));
}

function formatAverage(value: number): string {
  return value.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function RatingAlert({ alert }: Props) {
  const [expanded, setExpanded] = useState(false);
  const {
    currentMonth,
    currentAverage,
    previousMonth,
    previousAverage,
    previousReviewCount,
    priorMonth,
    priorAverage,
    priorReviewCount,
    delta,
    isDrop,
  } = alert;
  const formattedAverage = formatAverage(currentAverage);
  const formattedDelta =
    delta === null
      ? null
      : delta.toLocaleString('fr-FR', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          signDisplay: 'always',
        });

  return (
    <section className="flex flex-col justify-center gap-4 rounded-card bg-paper-white p-10 text-center shadow-feature">
      <p className="text-body font-medium text-slate-gray">
        Tendance —&nbsp;<span className="capitalize">{formatMonth(currentMonth)}</span>
      </p>
      <div className="flex items-baseline justify-center gap-2 font-medium leading-display-lg tracking-[-0.02em] text-ink-black">
        <span className="text-display-lg">{formattedAverage}</span>
        <span className="text-subheading font-normal text-slate-gray">/ 5</span>
      </div>
      {formattedDelta === null ? (
        <p className="text-body leading-body text-slate-gray">
          Pas assez de recul pour comparer au mois précédent.
        </p>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className={`text-body font-medium leading-body underline decoration-dotted underline-offset-4 transition hover:opacity-80 ${
              isDrop ? 'text-signal-orange' : 'text-aia-blue'
            }`}
          >
            {formattedDelta} point{Math.abs(delta ?? 0) >= 2 ? 's' : ''} vs mois précédent
            {isDrop ? ' — baisse notable' : ''}
          </button>
          {expanded && previousMonth && (
            <div className="grid grid-cols-2 gap-4 rounded-input border border-cloud-canvas p-4 text-left">
              {priorMonth ? (
                <div className="flex flex-col gap-1">
                  <span className="text-caption uppercase tracking-wide text-slate-gray capitalize">
                    {formatMonth(priorMonth)}
                  </span>
                  <span className="text-subheading font-medium text-ink-black">
                    {formatAverage(priorAverage ?? 0)} / 5
                  </span>
                  <span className="text-caption text-slate-gray">{priorReviewCount} avis</span>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <span className="text-caption uppercase tracking-wide text-slate-gray">
                    Historique
                  </span>
                  <span className="text-body text-slate-gray">
                    Pas de mois antérieur disponible
                  </span>
                </div>
              )}
              <div className="flex flex-col gap-1">
                <span className="text-caption uppercase tracking-wide text-slate-gray capitalize">
                  {formatMonth(previousMonth)}
                </span>
                <span className="text-subheading font-medium text-ink-black">
                  {formatAverage(previousAverage ?? 0)} / 5
                </span>
                <span className="text-caption text-slate-gray">{previousReviewCount} avis</span>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
