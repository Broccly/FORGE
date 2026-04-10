import {BucketId} from '../data/habits';

export interface Habit {
  id: string;
  label: string;
  sub: string;
  bucketId: BucketId;
}

// log[date][habitId] = boolean
export type DailyLog = Record<string, Record<string, boolean>>;

export interface AppState {
  log: DailyLog;
  studyDone: number[]; // completed week numbers 1–12
  habits: Habit[];
  userName: string | null;
  saving: boolean;
  lastSaved: number | null;
}

export type AppAction =
  | {type: 'TOGGLE_HABIT'; date: string; habitId: string}
  | {type: 'TOGGLE_STUDY_WEEK'; week: number}
  | {type: 'ADD_HABIT'; habit: Habit}
  | {type: 'DELETE_HABIT'; id: string}
  | {type: 'EDIT_HABIT'; id: string; label: string; sub: string; bucketId: BucketId}
  | {type: 'SET_USER_NAME'; name: string}
  | {type: 'LOAD_STATE'; state: Partial<AppState>}
  | {type: 'SET_SAVING'; saving: boolean}
  | {type: 'MARK_SAVED'; timestamp: number};
