import {useMemo} from 'react';
import {useAppState} from './useAppState';
import {BUCKETS, BUCKET_MAP} from '../data/habits';
import {Habit} from '../store/types';

export interface HabitItem extends Habit {
  color: string;
  bg: string;
}

export interface BucketGroup {
  bucketId: string;
  label: string;
  color: string;
  habits: HabitItem[];
}

export function useTodayHabits(): BucketGroup[] {
  const {state} = useAppState();

  return useMemo(() => {
    const allHabits: HabitItem[] = state.habits.map(h => ({
      ...h,
      color: BUCKET_MAP[h.bucketId].color,
      bg: BUCKET_MAP[h.bucketId].bg,
    }));

    return BUCKETS.map(bucket => ({
      bucketId: bucket.id,
      label: bucket.label,
      color: bucket.color,
      habits: allHabits.filter(h => h.bucketId === bucket.id),
    })).filter(g => g.habits.length > 0);
  }, [state.habits]);
}
