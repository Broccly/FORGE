import React, {useMemo} from 'react';
import {FlatList, View, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../theme/colors';
import CalendarLegend from '../components/calendar/CalendarLegend';
import MonthBlock from '../components/calendar/MonthBlock';

interface MonthItem {
  year: number;
  month: number;
  key: string;
}

const MONTHS: MonthItem[] = Array.from({length: 12}, (_, i) => ({
  year: 2026,
  month: i,
  key: `2026-${i}`,
}));

function ListHeader() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{paddingTop: insets.top + 14, paddingHorizontal: 16}}>
      <CalendarLegend />
    </View>
  );
}

export default function CalendarScreen() {
  return (
    <FlatList
      style={styles.flex}
      data={MONTHS}
      keyExtractor={item => item.key}
      ListHeaderComponent={ListHeader}
      contentContainerStyle={styles.content}
      renderItem={({item}) => (
        <View style={styles.monthWrap}>
          <MonthBlock year={item.year} month={item.month} />
        </View>
      )}
      showsVerticalScrollIndicator={false}
      initialNumToRender={3}
      maxToRenderPerBatch={3}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    paddingBottom: 20,
  },
  monthWrap: {
    paddingHorizontal: 16,
  },
});
