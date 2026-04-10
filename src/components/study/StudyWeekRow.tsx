import React, {useCallback} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import AnimatedCheckbox from '../common/AnimatedCheckbox';
import {StudyWeek} from '../../data/studyPlan';
import {useAppState} from '../../hooks/useAppState';

interface Props {
  week: StudyWeek;
  color: string;
}

export default function StudyWeekRow({week, color}: Props) {
  const {state, dispatch} = useAppState();
  const done = state.studyDone.includes(week.w);

  const toggle = useCallback(() => {
    dispatch({type: 'TOGGLE_STUDY_WEEK', week: week.w});
  }, [dispatch, week.w]);

  return (
    <TouchableOpacity
      style={[
        styles.row,
        {
          backgroundColor: done ? Colors.bgCard : Colors.bg,
          borderColor: done ? color + '55' : Colors.border,
        },
      ]}
      onPress={toggle}
      activeOpacity={0.75}>
      <AnimatedCheckbox checked={done} color={color} onToggle={toggle} size={22} round />
      <View style={styles.content}>
        <View style={styles.topLine}>
          <Text style={[styles.weekNum, {color}]}>Week {week.w}</Text>
          <Text style={styles.dates}>{week.dates}</Text>
          {week.milestone && (
            <View style={[styles.milestoneBadge, {backgroundColor: color + '22'}]}>
              <Text style={[styles.milestoneText, {color}]}>★ MILESTONE</Text>
            </View>
          )}
        </View>
        <Text
          style={[
            styles.label,
            {
              textDecorationLine: done ? 'line-through' : 'none',
              color: done ? Colors.textSecondary : Colors.textPrimary,
            },
          ]}>
          {week.label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 11,
    borderRadius: 10,
    marginBottom: 5,
    borderWidth: 1,
  },
  content: {
    flex: 1,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
    flexWrap: 'wrap',
  },
  weekNum: {
    fontSize: 10,
    fontWeight: '700',
  },
  dates: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  milestoneBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  milestoneText: {
    fontSize: 8,
    fontWeight: '700',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
});
