import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';

interface Props {
  pct: number;        // 0–100
  color?: string;
  height?: number;
}

export default function ProgressBar({pct, color = Colors.blue, height = 5}: Props) {
  return (
    <View style={[styles.track, {height}]}>
      <View style={[styles.fill, {width: `${pct}%`, backgroundColor: color, height}]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 3,
  },
});
