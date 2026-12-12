import { useEffect, useState } from 'react';

const DAY_MS = 86_400_000;
const FIRST_DAY = Date.UTC(2026, 11, 12) / DAY_MS;
const sections = ['bb', 'cp', 'ps'] as const;
export const sectionNames = {
  bb: 'Biology & biochemistry',
  cp: 'Chemistry & physics',
  ps: 'Psychology & sociology',
};

export function dailySlot(day: number) {
  const slot = ((day - FIRST_DAY) % 300 + 300) % 300;
  // 37 is coprime to 100, so each section visits every item before repeating.
  return { section: sections[slot % 3], index: Math.floor(slot / 3) * 37 % 100 };
}

export function seasonForDay(day: number) {
  const month = new Date(day * DAY_MS).getUTCMonth() + 1;
  if (month === 12 || month === 1) return 'winter';
  if (month === 4) return 'easter';
  if (month >= 6 && month <= 8) return 'summer';
  if (month === 10) return 'halloween';
  return 'default';
}

export type Season = ReturnType<typeof seasonForDay>;

export function useUtcDay() {
  const today = () => Math.floor(Date.now() / DAY_MS);
  const [day, setDay] = useState(today);
  useEffect(() => {
    let timer: number;
    const sync = () => {
      window.clearTimeout(timer);
      setDay(today());
      timer = window.setTimeout(sync, DAY_MS - Date.now() % DAY_MS);
    };
    sync();
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return day;
}
