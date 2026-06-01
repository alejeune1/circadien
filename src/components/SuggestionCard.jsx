export default function SuggestionCard({ suggestion, mode }) {
  const badge = suggestion.isOptimal
    ? 'Optimal'
    : suggestion.isBalanced
      ? '\u00c9quilibre'
      : null;

  return (
    <article
      className={`relative overflow-hidden rounded-[1.5rem] border p-5 transition ${
        suggestion.isBalanced || suggestion.isOptimal
          ? 'border-lavender-300/45 bg-lavender-300/[0.13]'
          : 'border-white/10 bg-white/[0.06]'
      }`}
    >
      {badge ? (
        <span className="absolute right-4 top-4 rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase text-night-950">
          {badge}
        </span>
      ) : null}

      <p className="text-sm font-medium text-cream/60">
        {mode === 'wake' ? 'R\u00e9veil propos\u00e9' : 'Coucher propos\u00e9'}
      </p>
      <div className="mt-2 flex items-baseline gap-2">
        <h3 className="text-4xl font-bold text-cream">{suggestion.time}</h3>
        <span className="text-sm text-cream/60">{suggestion.dayLabel}</span>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-cream/50">Cycles</dt>
          <dd className="mt-1 font-semibold text-cream">{suggestion.cycles}</dd>
        </div>
        <div>
          <dt className="text-cream/50">Sommeil</dt>
          <dd className="mt-1 font-semibold text-cream">{suggestion.sleepDuration}</dd>
        </div>
      </dl>

      <p className="mt-5 text-sm leading-6 text-cream/72">{suggestion.advice}</p>
    </article>
  );
}
