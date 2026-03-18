import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { reducer } from './reducer.js';
import { initialState } from './initialState.js';
import { STORAGE_KEYS } from '../utils/storage.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Sync dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(state.posts));
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(state.darkMode));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(state.notifications));
      if (state.currentUser) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    } catch (e) {
      console.error('Failed to persist state:', e);
    }
  }, [state.posts, state.users, state.darkMode, state.currentUser, state.notifications]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
