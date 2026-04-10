import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';

interface Props {
  title?: string;
  children: React.ReactNode;
}

export default function InfoBox({title, children}: Props) {
  return (
    <View style={styles.box}>
      {title && <Text style={styles.title}>{title}</Text>}
      <Text style={styles.body}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 12,
    backgroundColor: Colors.bgCard,
    borderRadius: 10,
    marginTop: 4,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 3,
  },
  body: {
    color: Colors.textSecondary,
    fontSize: 11,
    lineHeight: 18,
  },
});
