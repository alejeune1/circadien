export const CYCLE_MINUTES = 90;
export const DEFAULT_FALL_ASLEEP_MINUTES = 15;
export const SLEEP_CYCLES = [3, 4, 5, 6];

export const cycleAdvice = {
  3: 'Option courte, utile seulement si tu manques de temps.',
  4: 'Correct, mais peut \u00eatre un peu l\u00e9ger.',
  5: 'Bon \u00e9quilibre pour une nuit compl\u00e8te.',
  6: 'Option id\u00e9ale si tu peux dormir plus longtemps.',
};

export function parseTimeToMinutes(time) {
  if (!/^\d{2}:\d{2}$/.test(time)) {
    return null;
  }

  const [hours, minutes] = time.split(':').map(Number);

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }

  return hours * 60 + minutes;
}

export function formatMinutesAsTime(totalMinutes) {
  const minutesInDay = 24 * 60;
  const normalized = ((totalMinutes % minutesInDay) + minutesInDay) % minutesInDay;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function getDayLabel(totalMinutes) {
  if (totalMinutes >= 24 * 60) {
    return 'le lendemain';
  }

  if (totalMinutes < 0) {
    return 'la veille';
  }

  return "aujourd'hui";
}

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h${String(remainingMinutes).padStart(2, '0')}`;
}

function buildSuggestion(totalMinutes, cycles) {
  const sleepMinutes = cycles * CYCLE_MINUTES;

  return {
    time: formatMinutesAsTime(totalMinutes),
    dayLabel: getDayLabel(totalMinutes),
    cycles,
    sleepDuration: formatDuration(sleepMinutes),
    advice: cycleAdvice[cycles],
    isBalanced: cycles === 5,
    isOptimal: cycles === 6,
  };
}

export function calculateWakeTimes(bedtime, fallAsleepMinutes = DEFAULT_FALL_ASLEEP_MINUTES) {
  const bedtimeMinutes = parseTimeToMinutes(bedtime);

  if (bedtimeMinutes === null) {
    return [];
  }

  const sleepStartMinutes = bedtimeMinutes + Number(fallAsleepMinutes);

  return SLEEP_CYCLES.map((cycles) =>
    buildSuggestion(sleepStartMinutes + cycles * CYCLE_MINUTES, cycles),
  );
}

export function calculateBedTimes(wakeTime, fallAsleepMinutes = DEFAULT_FALL_ASLEEP_MINUTES) {
  const wakeMinutes = parseTimeToMinutes(wakeTime);

  if (wakeMinutes === null) {
    return [];
  }

  return SLEEP_CYCLES.map((cycles) => {
    const sleepMinutes = cycles * CYCLE_MINUTES;
    const bedtimeMinutes = wakeMinutes - sleepMinutes - Number(fallAsleepMinutes);

    return buildSuggestion(bedtimeMinutes, cycles);
  });
}
