export function fmt(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function today(): string {
  return fmt(new Date());
}

export function addDays(dateStr: string, n: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return fmt(d);
}

export function getLast30(): string[] {
  const result: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    result.push(fmt(d));
  }
  return result;
}

export function getISOWeek(dateStr: string): number {
  const d = new Date(dateStr);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

// Returns rows of day cells for a calendar month.
// Each row has 7 slots (null for empty) + the Sunday startDate of that week.
export function getMonthRows(year: number, month: number): Array<{
  cells: Array<{date: string; dom: number} | null>;
  sundayDate: string | null;
}> {
  const rows: Array<{cells: Array<{date: string; dom: number} | null>; sundayDate: string | null}> = [];
  const d = new Date(year, month, 1);
  let row: Array<{date: string; dom: number} | null> = Array(d.getDay()).fill(null);

  while (d.getMonth() === month) {
    row.push({date: fmt(new Date(d)), dom: d.getDate()});
    if (d.getDay() === 6) {
      const sunday = row.find(c => c !== null);
      rows.push({cells: row, sundayDate: sunday ? sunday.date : null});
      row = [];
    }
    d.setDate(d.getDate() + 1);
  }
  if (row.length) {
    while (row.length < 7) row.push(null);
    const sunday = row.find(c => c !== null);
    rows.push({cells: row, sundayDate: sunday ? sunday.date : null});
  }
  return rows;
}

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const DOW_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function formatDisplayDate(d: Date): string {
  return d.toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'});
}
