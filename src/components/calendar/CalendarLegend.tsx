import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';

const ITEMS = [
  {bg: 'rgba(255,255,255,0.05)', label: '0%'},
  {bg: 'rgba(79,124,255,0.3)', label: '1–34%'},
  {bg: 'rgba(79,124,255,0.6)', label: '35–64%'},
  {bg: 'rgba(52,211,153,0.6)', label: '65–89%'},
  {bg: '#22c55e', label: '90–100%'},
];

export default function CalendarLegend() {
  return (
    <View style={styles.row}>
      {ITEMS.map(item => (
        <View key={item.label} style={styles.item}>
          <View style={[styles.swatch, {backgroundColor: item.bg}]} />
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
      <View style={styles.item}>
        <Text style={styles.mileStar}>★</Text>
        <Text style={styles.label}>milestone</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  swatch: {
    width: 10,
    height: 10,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  label: {
    fontSize: 9,
    color: Colors.textMuted,
  },
  mileStar: {
    fontSize: 10,
    color: Colors.amber,
  },
});
