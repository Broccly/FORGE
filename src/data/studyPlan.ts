export interface StudyWeek {
  w: number;        // 1–12
  m: 1 | 2 | 3;    // month group
  label: string;
  dates: string;    // display string e.g. "Apr 5–11"
  startDate: string; // YYYY-MM-DD (Sunday of the week in calendar)
  milestone: boolean;
}

export const STUDY_WEEKS: StudyWeek[] = [
  {w: 1,  m: 1, label: 'Vectors, matrices, transformations',  dates: 'Apr 5–11',   startDate: '2026-04-05', milestone: false},
  {w: 2,  m: 1, label: 'Eigenvalues & eigenvectors',          dates: 'Apr 12–18',  startDate: '2026-04-12', milestone: false},
  {w: 3,  m: 1, label: 'ODEs: 1st and 2nd order',            dates: 'Apr 19–25',  startDate: '2026-04-19', milestone: false},
  {w: 4,  m: 1, label: 'Laplace transforms',                  dates: 'Apr 26–May 2', startDate: '2026-04-26', milestone: true},
  {w: 5,  m: 2, label: 'Transfer functions, poles & zeros',   dates: 'May 3–9',    startDate: '2026-05-03', milestone: false},
  {w: 6,  m: 2, label: 'State-space representation',          dates: 'May 10–16',  startDate: '2026-05-10', milestone: false},
  {w: 7,  m: 2, label: 'Controllability & full state feedback', dates: 'May 17–23', startDate: '2026-05-17', milestone: false},
  {w: 8,  m: 2, label: 'PID control + DC motor project',      dates: 'May 24–30',  startDate: '2026-05-24', milestone: true},
  {w: 9,  m: 3, label: 'Lagrangian mechanics',                dates: 'May 31–Jun 6', startDate: '2026-05-31', milestone: false},
  {w: 10, m: 3, label: 'Vibrations & modal analysis',         dates: 'Jun 7–13',   startDate: '2026-06-07', milestone: false},
  {w: 11, m: 3, label: 'Signal processing & FFT',             dates: 'Jun 14–20',  startDate: '2026-06-14', milestone: false},
  {w: 12, m: 3, label: 'Integration & mock problems',         dates: 'Jun 21–27',  startDate: '2026-06-21', milestone: true},
];

// Map from startDate → study week info (for calendar lookup)
export const CHECKPOINT_MAP: Record<string, {w: number; milestone: boolean}> = Object.fromEntries(
  STUDY_WEEKS.map(sw => [sw.startDate, {w: sw.w, milestone: sw.milestone}]),
);

export const MONTH_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Month 1 – Foundation',
  2: 'Month 2 – Control Theory',
  3: 'Month 3 – Dynamics',
};

export const MONTH_COLORS: Record<1 | 2 | 3, string> = {
  1: '#4f7cff',
  2: '#34d399',
  3: '#a78bfa',
};
