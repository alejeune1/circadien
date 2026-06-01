import { useEffect, useMemo, useState } from 'react';
import ModeToggle from './components/ModeToggle.jsx';
import SuggestionsGrid from './components/SuggestionsGrid.jsx';
import TimeForm from './components/TimeForm.jsx';
import {
  DEFAULT_FALL_ASLEEP_MINUTES,
  calculateBedTimes,
  calculateWakeTimes,
  formatMinutesAsTime,
} from './utils/sleepCalculator.js';

const storageKey = 'circadien.preferences';

const defaultPreferences = {
  mode: 'wake',
  time: '22:30',
  fallAsleepMinutes: DEFAULT_FALL_ASLEEP_MINUTES,
};

function getStoredPreferences() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? { ...defaultPreferences, ...JSON.parse(stored) } : defaultPreferences;
  } catch {
    return defaultPreferences;
  }
}

export default function App() {
  const initialPreferences = useMemo(getStoredPreferences, []);
  const [mode, setMode] = useState(initialPreferences.mode === 'bed' ? 'bed' : 'wake');
  const [time, setTime] = useState(initialPreferences.time);
  const [fallAsleepMinutes, setFallAsleepMinutes] = useState(
    Number(initialPreferences.fallAsleepMinutes) || DEFAULT_FALL_ASLEEP_MINUTES,
  );

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        mode,
        time,
        fallAsleepMinutes,
      }),
    );
  }, [mode, time, fallAsleepMinutes]);

  const suggestions = useMemo(() => {
    if (mode === 'bed') {
      return calculateBedTimes(time, fallAsleepMinutes);
    }

    return calculateWakeTimes(time, fallAsleepMinutes);
  }, [mode, time, fallAsleepMinutes]);

  function useCurrentTime() {
    const now = new Date();
    setTime(formatMinutesAsTime(now.getHours() * 60 + now.getMinutes()));
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="pt-6 md:pt-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase text-lavender-300/90">
                Sommeil et cycles
              </p>
              <h1 className="text-4xl font-bold tracking-normal text-cream md:text-6xl">
                Circadien
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-cream/68 md:text-lg">
                Choisis une heure de coucher ou de r&eacute;veil, puis trouve un horaire
                align&eacute; avec des cycles de sommeil complets.
              </p>
            </div>

            <div className="w-full md:w-72">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>
        </header>

        <TimeForm
          mode={mode}
          time={time}
          fallAsleepMinutes={fallAsleepMinutes}
          onTimeChange={setTime}
          onFallAsleepChange={setFallAsleepMinutes}
          onUseCurrentTime={useCurrentTime}
        />

        <SuggestionsGrid suggestions={suggestions} mode={mode} />

        <section className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-night-950/35 p-5 text-sm leading-6 text-cream/68 md:grid-cols-[1fr_auto] md:items-center md:p-6">
          <p>
            Un cycle de sommeil dure environ 90 minutes. Se r&eacute;veiller &agrave; la fin
            d'un cycle peut aider &agrave; se sentir moins fatigu&eacute;.
          </p>
          <p className="text-xs text-cream/45">
            Ces horaires sont des estimations et ne remplacent pas un avis m&eacute;dical.
          </p>
        </section>
      </div>
    </main>
  );
}
