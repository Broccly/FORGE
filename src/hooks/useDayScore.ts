import {useAppState} from './useAppState';

export function useDayScore(date: string): number {
  const {state} = useAppState();
  const allHabits = state.habits;
  if (!allHabits.length) return 0;
  const done = allHabits.filter(h => state.log[date]?.[h.id]).length;
  return done / allHabits.length;
}
