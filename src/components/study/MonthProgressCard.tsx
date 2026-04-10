import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import {STUDY_WEEKS} from '../../data/studyPlan';
import {useAppState} from '../../hooks/useAppState';

interface Props {
  month: 1 | 2 | 3;
  color: string;
  label: string;
}

export default function MonthProgressCard({month, color, label}: Props) {
  const {state} = useAppState();
  const mWeeks = STUDY_WEEKS.filter(w => w.m === month);
  const done = mWeeks.filter(w => state.studyDone.includes(w.w)).length;
  const pct = Math.round((done / mWeeks.length) * 100);

  return (
    <View style={styles.card}>
      <Text style={[styles.monthLabel, {color}]}>Month {month}</Text>
      <Text style={[styles.pct, {color}]}>
        {pct}<Text style={styles.pctUnit}>%</Text>
      </Text>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, {width: `${pct}%`, backgroundColor: color}]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: 10,
    padding: 12,
  },
  monthLabel: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  pct: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 26,
  },
  pctUnit: {
    fontSize: 11,
    fontWeight: '400',
  },
  barTrack: {
    height: 3,
    backgroundColor: Colors.border,
    borderRadius: 2,
    marginTop: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: 3,
    borderRadius: 2,
  },
});
