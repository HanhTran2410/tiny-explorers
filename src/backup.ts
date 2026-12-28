import { migrateProgress, migrateSettings, PROGRESS_VERSION, type Progress, type Settings } from './state';

const APP_ID = 'tiny-explorers';

export type BackupFile = {
  app: typeof APP_ID;
  exportedAt: string;
  appVersion: string;
  progressVersion: number;
  settings: Settings;
  progress: Progress;
};

/** Saves the backup through the share sheet (Save to Files) when available, else as a download. */
export async function exportBackup(settings: Settings, progress: Progress) {
  const data: BackupFile = {
    app: APP_ID,
    exportedAt: new Date().toISOString(),
    appVersion: __APP_VERSION__,
    progressVersion: PROGRESS_VERSION,
    settings,
    progress,
  };
  const name = `tiny-explorers-backup-${new Date().toLocaleDateString('sv-SE')}.json`;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name });
      return;
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function readBackup(file: File): Promise<{ settings: Settings; progress: Progress }> {
  const raw = JSON.parse(await file.text()) as Partial<BackupFile>;
  if (raw.app !== APP_ID || !raw.progress) throw new Error('not-a-backup');
  if ((raw.progressVersion ?? 1) > PROGRESS_VERSION) throw new Error('newer-version');
  return { settings: migrateSettings(raw.settings), progress: migrateProgress(raw.progress) };
}
