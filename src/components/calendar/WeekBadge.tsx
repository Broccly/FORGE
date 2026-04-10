import React, {useCallback} from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import {useAppState} from '../../hooks/useAppState';

interface Props {
  week: number;
  milestone: boolean;
  isoWeek: number | null;
  size: number; // badge size = cell height
}

function WeekBadgeInner({week, milestone, isoWeek, size}: Props) {
  const {state, dispatch} = useAppState();
  const done = state.studyDone.includes(week);

  const toggle = useCallback(() => {
    dispatch({type: 'TOGGLE_STUDY_WEEK', week});
  }, [dispatch, week]);

  const bgColor = done ? (milestone ? Colors.amber : Colors.green) : 'transparent';
  const borderColor = done ? (milestone ? Colors.amber : Colors.green) : 'rgba(255,255,255,0.2)';
  const textColor = done ? (milestone ? '#000' : '#fff') : Colors.textMuted;
  const label = done ? (milestone ? '★' : '✓') : String(week);

  return (
    <TouchableOpacity
      style={[
        styles.badge,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
          borderColor,
        },
      ]}
      onPress={toggle}
      activeOpacity={0.7}>
      <Text style={[styles.text, {color: textColor, fontSize: done ? size * 0.45 : size * 0.35}]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default React.memo(WeekBadgeInner);

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '700',
    lineHeight: undefined,
  },
});
