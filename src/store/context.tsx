import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useState,
} from 'react';
import {AppState, AppAction} from './types';
import {reducer, DEFAULT_STATE} from './reducer';
import {loadState, saveState} from '../utils/storage';

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  initialized: boolean;
}

const AppContext = createContext<AppContextValue>({
  state: DEFAULT_STATE,
  dispatch: () => {},
  initialized: false,
});

export function AppProvider({children}: {children: React.ReactNode}) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const [initialized, setInitialized] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialized = useRef(false);

  // Load persisted state on mount
  useEffect(() => {
    loadState().then(persisted => {
      if (persisted) {
        dispatch({type: 'LOAD_STATE', state: persisted});
      }
      isInitialized.current = true;
      setInitialized(true);
    });
  }, []);

  // Debounced save on every state change (after init)
  useEffect(() => {
    if (!isInitialized.current) return;
    dispatch({type: 'SET_SAVING', saving: true});
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      await saveState(state);
      dispatch({type: 'MARK_SAVED', timestamp: Date.now()});
    }, 800);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.log, state.studyDone, state.habits, state.userName]);

  return (
    <AppContext.Provider value={{state, dispatch, initialized}}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  return useContext(AppContext);
}
