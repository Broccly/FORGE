import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import {colorForScore} from '../../utils/scoreUtils';
import {today} from '../../utils/dateUtils';
import {useAppState} from '../../hooks/useAppState';

interface Props {
  date: string;
  dom: number;
  size: number;
}

function DayCellInner({date, dom, size}: Props) {
  const {state} = useAppState();
  const t = today();
  const isFuture = date > t;
  const isToday = date === t;

  const allHabits = state.habits;
  const score = allHabits.length && state.log[date]
    ? allHabits.filter(h => state.log[date][h.id]).length / allHabits.length
    : 0;

  const bg = colorForScore(score, isFuture);
  const textColor = isFuture
    ? 'rgba(255,255,255,0.12)'
    : score > 0.6
    ? 'rgba(255,255,255,0.9)'
    : 'rgba(255,255,255,0.35)';

  return (
    <View
      style={[
        styles.cell,
        {
          width: size,
          height: size,
          backgroundColor: bg,
          borderColor: isToday ? Colors.blue : 'rgba(255,255,255,0.05)',
          borderWidth: isToday ? 2 : 1,
        },
      ]}>
      {isToday && <Text style={styles.arrow}>▼</Text>}
      <Text style={[styles.dom, {fontSize: size * 0.36, color: textColor}]}>{dom}</Text>
    </View>
  );
}

export default React.memo(DayCellInner);

const styles = StyleSheet.create({
  cell: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  arrow: {
    position: 'absolute',
    top: -11,
    fontSize: 10,
    color: Colors.blue,
    fontWeight: '700',
    lineHeight: 12,
  },
  dom: {
    lineHeight: undefined,
  },
});
