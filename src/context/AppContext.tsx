import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { AppState, Language, UserProfile, GamificationState, Badge, Roadmap, AppNotification, CommunityPost, AuthUser } from '@/types';
import { defaultUser, badges as defaultBadges, communityPosts as defaultPosts } from '@/constants/mockData';
import { supabase } from '@/integrations/supabase/client';

const initialState: AppState = {
  darkMode: false,
  language: 'en',
  user: defaultUser,
  authUser: null,
  session: null,
  gamification: { xp: 0, streak: 0, lastActiveDate: '', badges: defaultBadges, level: 1 },
  enrolledCourses: [],
  completedLessons: [],
  completedCourses: [],
  roadmaps: [],
  bookmarks: [],
  notifications: [],
  communityPosts: defaultPosts,
  appliedJobs: [],
};

type Action =
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'UPDATE_USER'; payload: Partial<UserProfile> }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'UPDATE_STREAK' }
  | { type: 'ENROLL_COURSE'; payload: string }
  | { type: 'COMPLETE_LESSON'; payload: string }
  | { type: 'SET_COMPLETED_LESSONS'; payload: string[] }
  | { type: 'COMPLETE_COURSE'; payload: string }
  | { type: 'ADD_ROADMAP'; payload: Roadmap }
  | { type: 'TOGGLE_BOOKMARK'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: AppNotification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'TOGGLE_POST_LIKE'; payload: string }
  | { type: 'APPLY_JOB'; payload: string }
  | { type: 'SET_SESSION'; payload: any }
  | { type: 'SET_AUTH_USER'; payload: AuthUser | null }
  | { type: 'LOAD_STATE'; payload: AppState };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'ADD_XP': {
      const newXp = state.gamification.xp + action.payload;
      const newLevel = Math.floor(newXp / 500) + 1;
      const newBadges = state.gamification.badges.map(b => {
        if (!b.unlocked && newXp >= b.xpRequired) return { ...b, unlocked: true };
        return b;
      });
      return { ...state, gamification: { ...state.gamification, xp: newXp, level: newLevel, badges: newBadges } };
    }
    case 'UPDATE_STREAK': {
      const today = new Date().toISOString().split('T')[0];
      const last = state.gamification.lastActiveDate;
      let newStreak = state.gamification.streak;
      if (last !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        newStreak = last === yesterday ? newStreak + 1 : 1;
      }
      return { ...state, gamification: { ...state.gamification, streak: newStreak, lastActiveDate: today } };
    }
    case 'ENROLL_COURSE':
      return { ...state, enrolledCourses: [...new Set([...state.enrolledCourses, action.payload])] };
    case 'COMPLETE_LESSON':
      return { ...state, completedLessons: [...new Set([...state.completedLessons, action.payload])] };
    case 'SET_COMPLETED_LESSONS':
      return { ...state, completedLessons: action.payload };
    case 'COMPLETE_COURSE':
      return { ...state, completedCourses: [...new Set([...state.completedCourses, action.payload])] };
    case 'ADD_ROADMAP':
      return { ...state, roadmaps: [...state.roadmaps, action.payload] };
    case 'TOGGLE_BOOKMARK': {
      const exists = state.bookmarks.includes(action.payload);
      return { ...state, bookmarks: exists ? state.bookmarks.filter(b => b !== action.payload) : [...state.bookmarks, action.payload] };
    }
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications].slice(0, 50) };
    case 'MARK_NOTIFICATION_READ':
      return { ...state, notifications: state.notifications.map(n => n.id === action.payload ? { ...n, read: true } : n) };
    case 'CLEAR_NOTIFICATIONS':
      return { ...state, notifications: [] };
    case 'TOGGLE_POST_LIKE':
      return { ...state, communityPosts: state.communityPosts.map(p => p.id === action.payload ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p) };
    case 'APPLY_JOB':
      return { ...state, appliedJobs: [...new Set([...state.appliedJobs, action.payload])] };
    case 'SET_SESSION':
      return { ...state, session: action.payload };
    case 'SET_AUTH_USER':
      return { ...state, authUser: action.payload };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'skillnova-state';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AppState;
        return { ...initialState, ...parsed, gamification: { ...initialState.gamification, ...parsed.gamification } };
      }
    } catch { /* ignore */ }
    return initialState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
  }, [state]);

  useEffect(() => {
    dispatch({ type: 'UPDATE_STREAK' });
    const interval = setInterval(() => dispatch({ type: 'UPDATE_STREAK' }), 3600000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      dispatch({ type: 'SET_SESSION', payload: session });
      if (session?.user) {
        dispatch({ type: 'SET_AUTH_USER', payload: session.user as any });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      dispatch({ type: 'SET_SESSION', payload: session });
      dispatch({ type: 'SET_AUTH_USER', payload: session?.user as any ?? null });
    });

    return () => subscription.unsubscribe();
  }, []);

  const t = useCallback((key: string): string => {
    try {
      const translations = (typeof window !== 'undefined')
        ? (window as any).__SKILLNOVA_TRANSLATIONS__?.[state.language]?.[key]
        : undefined;
      return translations || key;
    } catch { return key; }
  }, [state.language]);

  return (
    <AppContext.Provider value={{ state, dispatch, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}