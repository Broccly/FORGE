import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {Colors} from '../../theme/colors';
import DayCell from './DayCell';
import WeekBadge from './WeekBadge';
import {getMonthRows, MONTH_NAMES, DOW_LABELS, getISOWeek} from '../../utils/dateUtils';
import {CHECKPOINT_MAP} from '../../data/studyPlan';

const SCREEN_WIDTH = Dimensions.get('window').width;
const H_PADDING = 32; // 16 each side
const BADGE_COL = 28;
const GAP = 2;
// 7 cells + 6 gaps + badge col + gap before badge
const CELL_SIZE = Math.floor((SCREEN_WIDTH - H_PADDING - BADGE_COL - GAP - GAP * 6) / 7);

interface Props {
  year: number;
  month: number; // 0-indexed
}

function MonthBlockInner({year, month}: Props) {
  const rows = getMonthRows(year, month);

  return (
    <View style={styles.container}>
      {/* Month title */}
      <View style={styles.titleRow}>
        <Text style={styles.title}>{MONTH_NAMES[month]} {year}</Text>
        <View style={styles.titleLine} />
      </View>

      {/* Day-of-week header */}
      <View style={styles.weekRow}>
        {DOW_LABELS.map(d => (
          <View key={d} style={[styles.headerCell, {width: CELL_SIZE}]}>
            <Text style={styles.dowLabel}>{d}</Text>
          </View>
        ))}
        <View style={[styles.headerCell, {width: BADGE_COL}]}>
          <Text style={styles.dowLabel}>Wk</Text>
        </View>
      </View>

      {/* Week rows */}
      {rows.map((row, ri) => {
        const checkpoint = row.sundayDate ? CHECKPOINT_MAP[row.sundayDate] : null;
        const isoWeek = row.sundayDate ? getISOWeek(row.sundayDate) : null;

        return (
          <View key={ri} style={[styles.weekRow, {marginBottom: GAP}]}>
            {row.cells.map((cell, ci) => (
              <View key={ci} style={{marginRight: ci < 6 ? GAP : 0}}>
                {cell ? (
                  <DayCell date={cell.date} dom={cell.dom} size={CELL_SIZE} />
                ) : (
                  <View style={{width: CELL_SIZE, height: CELL_SIZE}} />
                )}
              </View>
            ))}
            {/* Badge column */}
            <View style={[styles.badgeCol, {marginLeft: GAP, width: BADGE_COL, height: CELL_SIZE}]}>
              {checkpoint ? (
                <WeekBadge
                  week={checkpoint.w}
                  milestone={checkpoint.milestone}
                  isoWeek={isoWeek}
                  size={Math.min(CELL_SIZE, 24)}
                />
              ) : (
                <Text style={styles.isoWeekLabel}>{isoWeek ? `W${isoWeek}` : ''}</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

export default React.memo(MonthBlockInner);

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  titleLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerCell: {
    alignItems: 'center',
    marginRight: GAP,
  },
  dowLabel: {
    fontSize: 8,
    color: Colors.textMuted,
    fontWeight: '600',
    paddingBottom: 2,
  },
  badgeCol: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  isoWeekLabel: {
    fontSize: 7,
    color: Colors.textMuted,
    fontWeight: '700',
    textAlign: 'center',
  },
});
