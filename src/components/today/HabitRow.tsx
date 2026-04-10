import React, {useCallback} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Colors} from '../../theme/colors';
import AnimatedCheckbox from '../common/AnimatedCheckbox';
import {useHabitStreak} from '../../hooks/useHabitStreak';
import {useAppState} from '../../hooks/useAppState';
import {today} from '../../utils/dateUtils';

interface Props {
  id: string;
  label: string;
  sub: string;
  color: string;
  bg: string;
  editMode?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function HabitRow({id, label, sub, color, bg, editMode, onEdit, onDelete}: Props) {
  const {state, dispatch} = useAppState();
  const t = today();
  const isDone = !!state.log[t]?.[id];
  const streak = useHabitStreak(id);

  const toggle = useCallback(() => {
    if (editMode) return;
    dispatch({type: 'TOGGLE_HABIT', date: t, habitId: id});
  }, [dispatch, t, id, editMode]);

  return (
    <TouchableOpacity
      style={[
        styles.row,
        {
          backgroundColor: editMode ? Colors.bgCard : isDone ? bg : Colors.bgCard,
          borderColor: editMode ? Colors.borderEmphasis : isDone ? color + '55' : Colors.border,
        },
      ]}
      onPress={toggle}
      activeOpacity={editMode ? 1 : 0.75}>

      {editMode ? (
        <View style={styles.editActions}>
          <TouchableOpacity style={styles.editBtn} onPress={onEdit} hitSlop={8}>
            <Text style={styles.editIcon}>✎</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <AnimatedCheckbox checked={isDone} color={color} onToggle={toggle} size={20} />
      )}

      <View style={styles.middle}>
        <Text style={[styles.label, {color: editMode ? Colors.textPrimary : isDone ? Colors.textSecondary : Colors.textPrimary,
          textDecorationLine: !editMode && isDone ? 'line-through' : 'none'}]}>
          {label}
        </Text>
        <Text style={styles.sub}>{sub}</Text>
      </View>

      {editMode ? (
        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete} hitSlop={8}>
          <Text style={styles.deleteIcon}>✕</Text>
        </TouchableOpacity>
      ) : (
        streak > 0 && (
          <View style={styles.streakWrap}>
            <Text style={[styles.streakNum, {color: isDone ? color : Colors.textMuted}]}>
              {streak}
            </Text>
            <Text style={styles.streakLbl}>streak</Text>
          </View>
        )
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 5,
    borderWidth: 1,
  },
  middle: {
    flex: 1,
    minWidth: 0,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  sub: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 1,
  },
  streakWrap: {
    flexShrink: 0,
    alignItems: 'flex-end',
  },
  streakNum: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 17,
  },
  streakLbl: {
    fontSize: 8,
    color: Colors.textMuted,
  },
  editActions: {
    flexShrink: 0,
  },
  editBtn: {
    padding: 2,
  },
  editIcon: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  deleteBtn: {
    padding: 2,
  },
  deleteIcon: {
    fontSize: 13,
    color: Colors.red,
    fontWeight: '700',
  },
});
