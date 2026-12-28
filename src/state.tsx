import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from './content';
import { kvGet, kvSet } from './db';
import { setMode } from './speech';

export type Settings = {
  /** Listening mode the app starts in. */
  langDefault: Lang;
  /** Mode chosen with the EN/VI button; remembered between sessions. */
  lang: Lang;
  /** Parent lock: English only, the EN/VI button is hidden. */
  langLocked: boolean;
  dailyLimitMin: number;
  /** Parent switch: every lesson is open, not only the next one in order. */
  unlockAll: boolean;
};

export type UnitProgress = { activityIndex: number; completed: boolean; plays: number; completedAt?: string };

export type Attempt = {
  ts: number;
  unit: string;
  activity: string;
  item: number;
  skill: string;
  correct: boolean;
  tries: number;
  hint: boolean;
  demo: boolean;
  lang: Lang;
};

export const PROGRESS_VERSION = 1;
const LOG_LIMIT = 2000;

export type Progress = {
  progressVersion: number;
  units: Record<string, UnitProgress>;
  stickers: string[];
  log: Attempt[];
  usage: { date: string; seconds: number };
};

export const DEFAULT_SETTINGS: Settings = { langDefault: 'vi', lang: 'vi', langLocked: false, dailyLimitMin: 20, unlockAll: false };

export const today = () => new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD, local time

export function emptyProgress(): Progress {
  return { progressVersion: PROGRESS_VERSION, units: {}, stickers: [], log: [], usage: { date: today(), seconds: 0 } };
}

/** Upgrades stored progress to the current version. v1 is the first version, so this only fills gaps. */
export function migrateProgress(raw: unknown): Progress {
  if (!raw || typeof raw !== 'object') return emptyProgress();
  const r = raw as Partial<Progress>;
  const base = emptyProgress();
  return {
    progressVersion: PROGRESS_VERSION,
    units: r.units ?? base.units,
    stickers: r.stickers ?? base.stickers,
    log: r.log ?? base.log,
    usage: r.usage ?? base.usage,
  };
}

export function migrateSettings(raw: unknown): Settings {
  return { ...DEFAULT_SETTINGS, ...((raw as Partial<Settings> | undefined) ?? {}) };
}

type Ctx = {
  ready: boolean;
  settings: Settings;
  progress: Progress;
  lang: Lang;
  updateSettings: (patch: Partial<Settings>) => void;
  updateProgress: (fn: (p: Progress) => Progress) => void;
  replaceAll: (settings: Settings, progress: Progress) => void;
  logAttempt: (a: Omit<Attempt, 'ts' | 'lang'>) => void;
  addUsage: (seconds: number) => void;
  timeUp: boolean;
};

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<Progress>(emptyProgress);

  useEffect(() => {
    void Promise.all([kvGet('settings'), kvGet('progress')]).then(([s, p]) => {
      setSettings(migrateSettings(s));
      setProgress(migrateProgress(p));
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (ready) void kvSet('settings', settings);
  }, [ready, settings]);
  useEffect(() => {
    if (ready) void kvSet('progress', progress);
  }, [ready, progress]);

  const lang: Lang = settings.langLocked ? 'en' : settings.lang;
  // Kept in sync during render so a replay right after the EN/VI button already uses the new mode.
  setMode(lang);

  const updateSettings = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);

  const updateProgress = useCallback((fn: (p: Progress) => Progress) => setProgress(fn), []);

  const replaceAll = useCallback((s: Settings, p: Progress) => {
    setSettings(s);
    setProgress(p);
  }, []);

  const logAttempt = useCallback(
    (a: Omit<Attempt, 'ts' | 'lang'>) =>
      setProgress((p) => ({ ...p, log: [...p.log, { ...a, ts: Date.now(), lang }].slice(-LOG_LIMIT) })),
    [lang],
  );

  const addUsage = useCallback(
    (seconds: number) =>
      setProgress((p) => {
        const d = today();
        const prev = p.usage.date === d ? p.usage.seconds : 0;
        return { ...p, usage: { date: d, seconds: prev + seconds } };
      }),
    [],
  );

  const usedToday = progress.usage.date === today() ? progress.usage.seconds : 0;
  const timeUp = usedToday >= settings.dailyLimitMin * 60;

  const value = useMemo<Ctx>(
    () => ({ ready, settings, progress, lang, updateSettings, updateProgress, replaceAll, logAttempt, addUsage, timeUp }),
    [ready, settings, progress, lang, updateSettings, updateProgress, replaceAll, logAttempt, addUsage, timeUp],
  );
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
