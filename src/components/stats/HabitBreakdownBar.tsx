import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import {useAppState} from '../../hooks/useAppState';
import {useHabitStreak} from '../../hooks/useHabitStreak';
import {getLast30} from '../../utils/dateUtils';

interface Props {
  habitId: string;
  label: string;
  color: string;
}

function HabitBreakdownBar({habitId, label, color}: Props) {
  const {state} = useAppState();
  const streak = useHabitStreak(habitId);
  const last30 = getLast30();
  const done30 = last30.filter(d => state.log[d]?.[habitId]).length;
  const pct = Math.round((done30 / 30) * 100);

  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.count}>
          {done30}/30
          {streak > 0 && (
            <Text style={[styles.streak, {color}]}>{`  ${streak}d streak`}</Text>
          )}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, {width: `${pct}%`, backgroundColor: color}]} />
      </View>
    </View>
  );
}

export default React.memo(HabitBreakdownBar);

const styles = StyleSheet.create({
  row: {
    marginBottom: 8,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  label: {
    fontSize: 12,
    color: Colors.textPrimary,
  },
  count: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  streak: {
    fontWeight: '600',
  },
  track: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: 4,
    borderRadius: 2,
  },
});
