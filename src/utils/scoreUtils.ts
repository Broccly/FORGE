import {Colors} from '../theme/colors';

export function colorForScore(score: number, isFuture: boolean): string {
  if (isFuture) return 'rgba(255,255,255,0.03)';
  if (score === 0) return Colors.scoreNone;
  if (score < 0.35) return Colors.scoreFaint;
  if (score < 0.65) return Colors.scoreMid;
  if (score < 0.9) return Colors.scoreGoodFaint;
  return Colors.scoreGood;
}

export function progressBarColor(pct: number): string {
  if (pct === 100) return Colors.green;
  if (pct >= 60) return Colors.amber;
  return Colors.blue;
}
