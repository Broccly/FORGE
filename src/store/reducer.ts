import {AppState, AppAction, Habit} from './types';
import {PRESET_HABITS} from '../data/habits';

const SEED_HABITS: Habit[] = PRESET_HABITS.map(h => ({
  id: h.id,
  label: h.label,
  sub: h.sub,
  bucketId: h.bucketId,
}));

export const DEFAULT_STATE: AppState = {
  log: {},
  studyDone: [],
  habits: SEED_HABITS,
  userName: null,
  saving: false,
  lastSaved: null,
};

export function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_HABIT': {
      const dayLog = state.log[action.date] || {};
      const current = !!dayLog[action.habitId];
      return {
        ...state,
        log: {
          ...state.log,
          [action.date]: {...dayLog, [action.habitId]: !current},
        },
      };
    }

    case 'TOGGLE_STUDY_WEEK': {
      const already = state.studyDone.includes(action.week);
      return {
        ...state,
        studyDone: already
          ? state.studyDone.filter(w => w !== action.week)
          : [...state.studyDone, action.week],
      };
    }

    case 'ADD_HABIT':
      return {...state, habits: [...state.habits, action.habit]};

    case 'DELETE_HABIT':
      return {...state, habits: state.habits.filter(h => h.id !== action.id)};

    case 'EDIT_HABIT':
      return {
        ...state,
        habits: state.habits.map(h =>
          h.id === action.id
            ? {...h, label: action.label, sub: action.sub, bucketId: action.bucketId}
            : h,
        ),
      };

    case 'SET_USER_NAME':
      return {...state, userName: action.name};

    case 'LOAD_STATE': {
      const loaded = action.state;
      // Migration: if old data has `custom` but no `habits`, merge presets + custom
      if (!loaded.habits && (loaded as any).custom) {
        const custom = (loaded as any).custom as Array<{id: string; label: string; bucketId: any; createdAt: string}>;
        const customAsHabits: typeof SEED_HABITS = custom.map(c => ({
          id: c.id,
          label: c.label,
          sub: 'Custom',
          bucketId: c.bucketId,
        }));
        loaded.habits = [...SEED_HABITS, ...customAsHabits];
      }
      return {...DEFAULT_STATE, ...loaded, saving: false};
    }

    case 'SET_SAVING':
      return {...state, saving: action.saving};

    case 'MARK_SAVED':
      return {...state, saving: false, lastSaved: action.timestamp};

    default:
      return state;
  }
}
