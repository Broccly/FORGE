import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../../theme/colors';
import ProgressBar from '../common/ProgressBar';
import {useAppState} from '../../hooks/useAppState';
import {today, formatDisplayDate} from '../../utils/dateUtils';
import {progressBarColor} from '../../utils/scoreUtils';

export default function TodayHeader() {
  const {state} = useAppState();
  const insets = useSafeAreaInsets();
  const t = today();

  const allHabits = state.habits;
  const done = allHabits.filter(h => state.log[t]?.[h.id]).length;
  const pct = allHabits.length ? Math.round((done / allHabits.length) * 100) : 0;
  const barColor = progressBarColor(pct);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (state.saving) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {toValue: 0.3, duration: 600, useNativeDriver: true}),
          Animated.timing(pulseAnim, {toValue: 1, duration: 600, useNativeDriver: true}),
        ]),
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  }, [state.saving, pulseAnim]);

  const syncColor = state.saving ? Colors.amber : Colors.green;
  const syncLabel = state.saving ? 'saving' : 'synced';

  return (
    <View style={[styles.header, {paddingTop: insets.top + 10}]}>
      <View style={styles.topRow}>
        <View>
          <View style={styles.logoRow}>
            <Text style={styles.logo}>FORGE</Text>
            <Text style={styles.logoSub}>build the version that gets in</Text>
          </View>
          <Text style={styles.dateLine}>
            Welcome back, <Text style={styles.name}>{state.userName}</Text>
            {'  ·  '}
            {formatDisplayDate(new Date())}
          </Text>
        </View>
        <View style={styles.syncRow}>
          <Animated.View style={[styles.syncDot, {backgroundColor: syncColor, opacity: pulseAnim}]} />
          <Text style={styles.syncLabel}>{syncLabel}</Text>
        </View>
      </View>

      <View style={styles.progressLabelRow}>
        <Text style={styles.progressLeft}>
          Today · {done}/{allHabits.length} habits
        </Text>
        <Text style={[styles.progressPct, {color: barColor}]}>{pct}%</Text>
      </View>
      <ProgressBar pct={pct} color={barColor} height={5} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: Colors.bg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  logo: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2.5,
    color: Colors.blue,
  },
  logoSub: {
    fontSize: 8,
    color: Colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  dateLine: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  name: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingTop: 4,
  },
  syncDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  syncLabel: {
    fontSize: 9,
    color: Colors.textMuted,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressLeft: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  progressPct: {
    fontSize: 18,
    fontWeight: '700',
  },
});
