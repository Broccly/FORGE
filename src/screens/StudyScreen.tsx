import React from 'react';
import {ScrollView, View, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../theme/colors';
import MonthProgressCard from '../components/study/MonthProgressCard';
import MonthGroup from '../components/study/MonthGroup';
import InfoBox from '../components/common/InfoBox';
import {MONTH_COLORS, MONTH_LABELS} from '../data/studyPlan';

const MONTHS: Array<1 | 2 | 3> = [1, 2, 3];

export default function StudyScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.content, {paddingTop: insets.top + 14}]}
      showsVerticalScrollIndicator={false}>
      {/* Month progress cards */}
      <View style={styles.cardsRow}>
        {MONTHS.map(m => (
          <MonthProgressCard key={m} month={m} color={MONTH_COLORS[m]} label={MONTH_LABELS[m]} />
        ))}
      </View>

      {/* Week groups */}
      {MONTHS.map(m => (
        <MonthGroup key={m} month={m} color={MONTH_COLORS[m]} label={MONTH_LABELS[m]} />
      ))}

      <InfoBox title="Target by September">
        All 12 study weeks complete · Python streak 60+ days · 80%+ habit score over final 30 days
      </InfoBox>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 14,
    paddingHorizontal: 16,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
});
