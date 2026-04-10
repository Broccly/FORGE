import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../theme/colors';
import StudyWeekRow from './StudyWeekRow';
import {STUDY_WEEKS} from '../../data/studyPlan';

interface Props {
  month: 1 | 2 | 3;
  color: string;
  label: string;
}

export default function MonthGroup({month, color, label}: Props) {
  const weeks = STUDY_WEEKS.filter(w => w.m === month);

  return (
    <View style={styles.container}>
      <View style={[styles.header, {borderBottomColor: color + '33'}]}>
        <Text style={[styles.headerText, {color}]}>{label}</Text>
      </View>
      {weeks.map(week => (
        <StudyWeekRow key={week.w} week={week} color={color} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  header: {
    borderBottomWidth: 1,
    paddingBottom: 6,
    marginBottom: 8,
  },
  headerText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
