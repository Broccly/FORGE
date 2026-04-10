import {useAppState} from './useAppState';
import {fmt, today} from '../utils/dateUtils';

export function useHabitStreak(habitId: string): number {
  const {state} = useAppState();
  const t = today();
  let streak = 0;
  const d = new Date();

  // If not done today, start checking from yesterday
  if (!state.log[t]?.[habitId]) {
    d.setDate(d.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const k = fmt(new Date(d));
    if (state.log[k]?.[habitId]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
