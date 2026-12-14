import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const PreferencesContext = createContext(null);
const KEY = 'nebula-preferences-v1';
const defaults = { motionEffects: true, showSimilarity: true };

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
    catch { return defaults; }
  });
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(preferences));
    document.documentElement.dataset.motion = preferences.motionEffects ? 'on' : 'off';
  }, [preferences]);
  const value = useMemo(() => ({
    ...preferences,
    update: (key, nextValue) => setPreferences((current) => ({ ...current, [key]: nextValue })),
    reset: () => setPreferences(defaults),
  }), [preferences]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used within PreferencesProvider');
  return context;
}
