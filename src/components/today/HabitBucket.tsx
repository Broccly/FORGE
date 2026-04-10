import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import HabitRow from './HabitRow';
import {BucketGroup, HabitItem} from '../../hooks/useTodayHabits';
import {useAppState} from '../../hooks/useAppState';
import {today} from '../../utils/dateUtils';
import {Habit} from '../../store/types';

interface Props {
  group: BucketGroup;
  editMode?: boolean;
  onEditHabit?: (habit: Habit) => void;
}

export default function HabitBucket({group, editMode, onEditHabit}: Props) {
  const {state, dispatch} = useAppState();
  const t = today();
  const done = group.habits.filter(h => state.log[t]?.[h.id]).length;
  const total = group.habits.length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.labelRow}>
          <View style={[styles.dot, {backgroundColor: group.color}]} />
          <Text style={[styles.label, {color: group.color}]}>{group.label}</Text>
        </View>
        {!editMode && (
          <Text style={[styles.count, {color: done === total ? Colors.green : Colors.textMuted}]}>
            {done}/{total}
          </Text>
        )}
      </View>
      {group.habits.map((h: HabitItem) => (
        <HabitRow
          key={h.id}
          id={h.id}
          label={h.label}
          sub={h.sub}
          color={h.color}
          bg={h.bg}
          editMode={editMode}
          onEdit={() => onEditHabit?.({id: h.id, label: h.label, sub: h.sub, bucketId: h.bucketId})}
          onDelete={() => dispatch({type: 'DELETE_HABIT', id: h.id})}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  count: {
    fontSize: 10,
  },
});
