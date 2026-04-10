import {useMemo} from 'react';
import {useAppState} from './useAppState';
import {fmt} from '../utils/dateUtils';

export function useWeeklyScores(nWeeks: number): Array<{label: string; pct: number}> {
  const {state} = useAppState();

  return useMemo(() => {
    const allHabits = state.habits;
    if (!allHabits.length) return Array(nWeeks).fill({label: '', pct: 0});

    return Array.from({length: nWeeks}, (_, i) => {
      const end = new Date();
      end.setDate(end.getDate() - (nWeeks - 1 - i) * 7);
      const start = new Date(end);
      start.setDate(start.getDate() - 6);

      let total = 0;
      let count = 0;
      const d = new Date(start);
      while (d <= end) {
        const k = fmt(new Date(d));
        if (state.log[k]) {
          const done = allHabits.filter(h => state.log[k][h.id]).length;
          total += done / allHabits.length;
          count++;
        }
        d.setDate(d.getDate() + 1);
      }
      return {
        label: `W${i + 1}`,
        pct: count ? Math.round((total / count) * 100) : 0,
      };
    });
  }, [state.log, state.habits, nWeeks]);
}
