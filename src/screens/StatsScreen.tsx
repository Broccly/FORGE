import React, {useMemo} from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../theme/colors';
import StatCard from '../components/stats/StatCard';
import WeeklyBarChart from '../components/stats/WeeklyBarChart';
import HabitBreakdownBar from '../components/stats/HabitBreakdownBar';
import InfoBox from '../components/common/InfoBox';
import {useAppState} from '../hooks/useAppState';
import {BUCKETS} from '../data/habits';
import {getLast30, today, fmt} from '../utils/dateUtils';

function computeStreak(id: string, log: Record<string, Record<string, boolean>>): number {
  const t = today();
  let streak = 0;
  const d = new Date();
  if (!log[t]?.[id]) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 365; i++) {
    const k = fmt(new Date(d));
    if (log[k]?.[id]) { streak++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return streak;
}

function BestStreakStat() {
  const {state} = useAppState();
  const allHabits = state.habits;
  const best = Math.max(0, ...allHabits.map(h => computeStreak(h.id, state.log)));
  return <StatCard label="Best streak" value={best} unit="days" color={Colors.blue} />;
}

function StatsContent() {
  const {state} = useAppState();
  const insets = useSafeAreaInsets();
  const allHabits = state.habits;
  const last30 = getLast30();

  const daysLogged = Object.keys(state.log).length;

  const perfectDays = last30.filter(d =>
    allHabits.length > 0 &&
    state.log[d] &&
    allHabits.filter(h => state.log[d][h.id]).length === allHabits.length,
  ).length;

  const avg30 = useMemo(() => {
    const logged = last30.filter(d => state.log[d]);
    if (!logged.length || !allHabits.length) return 0;
    const total = logged.reduce(
      (s, d) => s + allHabits.filter(h => state.log[d][h.id]).length / allHabits.length,
      0,
    );
    return Math.round((total / logged.length) * 100);
  }, [state.log, allHabits, last30]);

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.content, {paddingTop: insets.top + 14}]}
      showsVerticalScrollIndicator={false}>
      <WeeklyBarChart />

      {/* Stat cards 2x2 */}
      <View style={styles.statRow}>
        <BestStreakStat />
        <StatCard label="Days logged" value={daysLogged} unit="total" color={Colors.green} />
      </View>
      <View style={[styles.statRow, {marginBottom: 14}]}>
        <StatCard label="Perfect days (30d)" value={perfectDays} unit="days" color={Colors.purple} />
        <StatCard label="Avg score (30d)" value={avg30} unit="%" color={Colors.amber} />
      </View>

      {/* Per-habit breakdown */}
      <Text style={styles.sectionHead}>Habit breakdown · 30 days</Text>
      {BUCKETS.map(bucket => {
        const habits = allHabits.filter(h => h.bucketId === bucket.id);
        if (!habits.length) return null;
        return (
          <View key={bucket.id} style={styles.bucketSection}>
            <Text style={[styles.bucketLabel, {color: bucket.color}]}>{bucket.label}</Text>
            {habits.map(h => (
              <HabitBreakdownBar key={h.id} habitId={h.id} label={h.label} color={bucket.color} />
            ))}
          </View>
        );
      })}

      <InfoBox title="Target by September">
        All 12 study weeks complete · Python streak 60+ days · 80%+ habit score over final 30 days
      </InfoBox>
    </ScrollView>
  );
}

export default function StatsScreen() {
  return <StatsContent />;
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 14,
    paddingHorizontal: 16,
  },
  statRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  sectionHead: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: Colors.textSecondary,
    marginBottom: 8,
    marginTop: 4,
  },
  bucketSection: {
    marginBottom: 14,
  },
  bucketLabel: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
});
