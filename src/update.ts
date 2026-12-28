import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';

export type VersionInfo = { app: string; content: string; builtAt: string; notes?: { vi?: string; en?: string } };
export type UpdateStatus = 'dev' | 'idle' | 'checking' | 'latest' | 'available' | 'offline';
export type UpdateState = { status: UpdateStatus; waiting: boolean; remote?: VersionInfo; lastCheck?: number };

const CHECK_EVERY_MS = 60 * 60 * 1000;
const WAIT_FOR_WORKER_MS = 15_000;
const RELOAD_FALLBACK_MS = 3000;

let state: UpdateState = { status: import.meta.env.DEV ? 'dev' : 'idle', waiting: false };
const listeners = new Set<() => void>();
function set(patch: Partial<UpdateState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

let localContent = '';
let updateSW: ((reload?: boolean) => Promise<void>) | null = null;
let registration: ServiceWorkerRegistration | undefined;
let beforeApply: () => Promise<void> = async () => {};

export function setLocalContentVersion(v: string) {
  localContent = v;
}

/** Runs before an update reloads the app, e.g. to back up progress. */
export function setBeforeApply(fn: () => Promise<void>) {
  beforeApply = fn;
}

export function initUpdates() {
  if (import.meta.env.DEV || updateSW) return;
  updateSW = registerSW({
    immediate: true,
    onNeedRefresh: () => set({ waiting: true, status: 'available' }),
    onRegisteredSW: (_url, reg) => {
      registration = reg;
    },
  });
}

/** Reads version.json from the network. Throttled to once an hour unless forced from the parent area. */
export async function checkForUpdate(force = false) {
  if (import.meta.env.DEV) return;
  if (!force && state.lastCheck && Date.now() - state.lastCheck < CHECK_EVERY_MS) return;
  set({ status: 'checking' });
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = (await res.json()) as VersionInfo;
    const newer = remote.app !== __APP_VERSION__ || (localContent !== '' && remote.content !== localContent);
    set({ remote, lastCheck: Date.now(), status: newer || state.waiting ? 'available' : 'latest' });
    if (newer) await registration?.update();
  } catch {
    set({ status: 'offline', lastCheck: Date.now() });
  }
}

/** Backs up progress, then switches to the new version. Never called while a lesson is open. */
export async function applyUpdate() {
  await beforeApply();
  if (!state.waiting) {
    // version.json said "newer" but the new worker may still be downloading. When no page was
    // controlled yet, the new worker activates at once and never waits: a reload is then enough.
    await registration?.update().catch(() => {});
    for (let waited = 0; waited < WAIT_FOR_WORKER_MS; waited += 250) {
      if (state.waiting || (!registration?.installing && waited >= 1000)) break;
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  if (registration?.waiting && updateSW) {
    // Reloads once the new worker takes control; the timer covers a page it never controlled.
    window.setTimeout(() => window.location.reload(), RELOAD_FALLBACK_MS);
    await updateSW(true);
  } else {
    window.location.reload();
  }
}

export function useUpdateState() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}
