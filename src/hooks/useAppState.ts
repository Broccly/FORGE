import {useAppContext} from '../store/context';

export function useAppState() {
  return useAppContext();
}
