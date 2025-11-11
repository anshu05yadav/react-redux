import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';
import themeReducer from './themeSlice';

const loadState = () => {
  try {
    const saved = localStorage.getItem('state');
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    localStorage.setItem('state', JSON.stringify({ counter: state.counter }));
  } catch {}
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState(store.getState());
});
