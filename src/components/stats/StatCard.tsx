import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';

interface Props {
  label: string;
  value: number;
  unit: string;
  color: string;
}

export default function StatCard({label, value, unit, color}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, {color}]}>
        {value}
        <Text style={styles.unit}> {unit}</Text>
      </Text>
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
  label: {
    fontSize: 9,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 30,
  },
  unit: {
    fontSize: 11,
    fontWeight: '400',
    color: Colors.textMuted,
  },
});
