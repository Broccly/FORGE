import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppState} from '../store/types';

const STORAGE_KEY = 'FORGE_STATE_V1';

export async function loadState(): Promise<Partial<AppState> | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<AppState>;
  } catch {
    return null;
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    const toSave = {
      log: state.log,
      studyDone: state.studyDone,
      habits: state.habits,
      userName: state.userName,
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Fail silently — offline app, best effort
  }
}
