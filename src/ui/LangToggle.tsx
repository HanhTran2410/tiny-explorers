import { useApp } from '../state';
import { setMode, sfx } from '../speech';

/** EN/VI switch shown on every screen unless a parent locked English only. */
export function LangToggle({ onChange }: { onChange?: () => void }) {
  const { settings, lang, updateSettings } = useApp();
  if (settings.langLocked) return null;
  const flip = () => {
    const next = lang === 'en' ? 'vi' : 'en';
    sfx('tap');
    setMode(next); // before the replay below, which runs ahead of the re-render
    updateSettings({ lang: next });
    onChange?.();
  };
  return (
    <button className="round-btn lang" onClick={flip} aria-label={lang === 'en' ? 'English' : 'Tiếng Việt'}>
      <span>{lang === 'en' ? '🇺🇸' : '🇻🇳'}</span>
      <small>{lang === 'en' ? 'EN' : 'VI'}</small>
    </button>
  );
}
