import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import Svg, {Rect, Line, Text as SvgText} from 'react-native-svg';
import {Colors} from '../../theme/colors';
import {useWeeklyScores} from '../../hooks/useWeeklyScores';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CHART_W = SCREEN_WIDTH - 32 - 28; // padding
const CHART_H = 90;
const LABEL_H = 16;
const SVG_H = CHART_H + LABEL_H + 4;

export default function WeeklyBarChart() {
  const scores = useWeeklyScores(12);
  const maxPct = Math.max(...scores.map(s => s.pct), 1);
  const barWidth = Math.floor((CHART_W - (scores.length - 1) * 3) / scores.length);

  return (
    <View style={styles.wrap}>
      <Text style={styles.sectionHead}>Weekly habit score</Text>
      <View style={styles.chartBox}>
        <Svg width={CHART_W} height={SVG_H}>
          {/* Gridlines at 25, 50, 75, 100% */}
          {[25, 50, 75, 100].map(g => {
            const y = CHART_H - Math.round((g / 100) * CHART_H);
            return (
              <Line
                key={g}
                x1={0}
                y1={y}
                x2={CHART_W}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={1}
              />
            );
          })}

          {/* Bars */}
          {scores.map((s, i) => {
            const barH = Math.max(2, Math.round((s.pct / maxPct) * CHART_H));
            const x = i * (barWidth + 3);
            const y = CHART_H - barH;
            const color =
              s.pct >= 80 ? Colors.green : s.pct >= 50 ? Colors.blue : s.pct > 0 ? Colors.amber : 'rgba(255,255,255,0.08)';

            return (
              <React.Fragment key={i}>
                <Rect x={x} y={y} width={barWidth} height={barH} rx={2} fill={color} />
                {s.pct > 0 && (
                  <SvgText
                    x={x + barWidth / 2}
                    y={y - 3}
                    fontSize={7}
                    fill={Colors.textMuted}
                    textAnchor="middle">
                    {s.pct}
                  </SvgText>
                )}
                <SvgText
                  x={x + barWidth / 2}
                  y={CHART_H + LABEL_H - 2}
                  fontSize={7}
                  fill={Colors.textMuted}
                  textAnchor="middle">
                  {s.label}
                </SvgText>
              </React.Fragment>
            );
          })}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 14,
  },
  sectionHead: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  chartBox: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
  },
});
