const fallAsleepOptions = [5, 10, 15, 20, 30];

export default function TimeForm({
  mode,
  time,
  fallAsleepMinutes,
  onTimeChange,
  onFallAsleepChange,
  onUseCurrentTime,
}) {
  const label = mode === 'wake' ? 'Heure de coucher' : 'Heure de r\u00e9veil souhait\u00e9e';

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-soft backdrop-blur md:p-7">
      <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-cream/75">{label}</span>
          <input
            type="time"
            value={time}
            onChange={(event) => onTimeChange(event.target.value)}
            className="h-14 rounded-2xl border border-white/10 bg-night-950/70 px-4 text-2xl font-semibold tracking-normal text-cream outline-none transition focus:border-lavender-300 focus:ring-4 focus:ring-lavender-300/15"
          />
        </label>

        <button
          type="button"
          onClick={onUseCurrentTime}
          className="h-12 rounded-2xl border border-lavender-300/30 bg-lavender-300/10 px-5 text-sm font-semibold text-cream transition hover:bg-lavender-300/18 focus:outline-none focus:ring-4 focus:ring-lavender-300/15 md:h-14"
        >
          Utiliser l'heure actuelle
        </button>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-medium text-cream/75">
          Temps estim&eacute; d'endormissement
        </legend>
        <div className="grid grid-cols-5 gap-2">
          {fallAsleepOptions.map((minutes) => (
            <button
              key={minutes}
              type="button"
              onClick={() => onFallAsleepChange(minutes)}
              className={`min-h-11 rounded-2xl border px-2 text-sm font-semibold transition ${
                fallAsleepMinutes === minutes
                  ? 'border-lavender-300 bg-lavender-300 text-night-950'
                  : 'border-white/10 bg-white/5 text-cream/75 hover:text-cream'
              }`}
            >
              {minutes} min
            </button>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
