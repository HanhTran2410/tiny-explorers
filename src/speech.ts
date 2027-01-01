import type { DialogueLine, Lang, Say } from './content';

/**
 * Speech for MVP 1 uses the voices built into iPadOS (Web Speech API).
 * Pre-generated audio files with word timings replace this later without changing the content schema.
 */

/** learn: sentence to learn (EN, or EN -> VI -> EN in VI mode) · instruction: EN or VI · test/word: EN only */
export type SayKind = 'learn' | 'instruction' | 'test' | 'word';
/** Who speaks a line in a dialogue: Momo keeps the main voice; Pip gets another voice if the device has one, and a higher pitch. */
export type Speaker = 'momo' | 'pip' | 'mom';

const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
const PREFERRED: Record<Lang, string[]> = {
  en: ['Samantha', 'Ava', 'Allison', 'Susan', 'Nicky', 'Karen'],
  vi: ['Linh'],
};
// Pip is a small bird: a higher voice so the child hears two different speakers.
const PITCH: Record<Speaker, number> = { momo: 1, pip: 1.6, mom: 0.9 };
const VI_RATE = 1;
const PAUSE_BETWEEN_STEPS_MS = 150;
const MS_PER_WORD = 420;

let voices: SpeechSynthesisVoice[] = [];
let mode: Lang = 'vi';
let enRate = 0.85;
let token = 0;
let ctx: AudioContext | null = null;

export function setMode(m: Lang) {
  mode = m;
}
export function setEnglishRate(rate: number) {
  enRate = rate;
}

function loadVoices() {
  if (hasSpeech) voices = window.speechSynthesis.getVoices();
}
if (hasSpeech) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

const norm = (l: string) => l.replace('_', '-').toLowerCase();

export function pickVoice(lang: Lang, speaker: Speaker = 'momo'): SpeechSynthesisVoice | null {
  const exact = voices.filter((v) => norm(v.lang) === (lang === 'en' ? 'en-us' : 'vi-vn'));
  const pool = exact.length ? exact : voices.filter((v) => norm(v.lang).startsWith(lang));
  const main =
    pool.find((v) => PREFERRED[lang].some((p) => v.name.includes(p))) ??
    pool.find((v) => v.localService) ??
    pool[0] ??
    null;
  if (speaker === 'momo' || lang !== 'en') return main;
  // Pip: another English voice when there is one (preferred names first), else the same voice at a higher pitch.
  // Mom: a third voice when there is one, else Pip's voice at a lower pitch.
  const others = pool.filter((v) => v !== main && v.localService);
  const second = others.find((v) => PREFERRED.en.some((p) => v.name.includes(p))) ?? others[0] ?? main;
  if (speaker === 'mom') return others.find((v) => v !== second) ?? second;
  return second;
}

function canSpeak(lang: Lang) {
  if (!hasSpeech) return false;
  // Voices load late on iOS; until then assume English works and Vietnamese does not.
  if (voices.length === 0) return lang === 'en';
  return pickVoice(lang) !== null;
}

/** Must run inside the first tap: iPadOS only allows sound after a user gesture. */
export function unlockAudio() {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!ctx && Ctor) ctx = new Ctor();
  void ctx?.resume();
  if (hasSpeech) {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    window.speechSynthesis.speak(u);
  }
  loadVoices();
}

type Sfx = 'tap' | 'right' | 'wrong' | 'sticker' | 'page';
const SFX: Record<Sfx, [freq: number, seconds: number][]> = {
  tap: [[660, 0.06]],
  page: [[520, 0.05], [780, 0.06]],
  right: [[660, 0.09], [880, 0.09], [1320, 0.18]],
  wrong: [[330, 0.12], [262, 0.16]],
  sticker: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.3]],
};

export function sfx(kind: Sfx) {
  if (!ctx) return;
  let t = ctx.currentTime;
  for (const [freq, dur] of SFX[kind]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind === 'wrong' ? 'triangle' : 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(kind === 'wrong' ? 0.12 : 0.22, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
    t += dur * 0.9;
  }
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function stopSpeech() {
  token++;
  if (hasSpeech) window.speechSynthesis.cancel();
}

function wordStarts(text: string): number[] {
  const starts: number[] = [];
  const re = /\S+/g;
  for (let m = re.exec(text); m; m = re.exec(text)) starts.push(m.index);
  return starts;
}

function speakOnce(text: string, lang: Lang, rate: number, myToken: number, onWord?: (i: number) => void, speaker: Speaker = 'momo') {
  return new Promise<void>((resolve) => {
    if (!hasSpeech) {
      setTimeout(resolve, 600);
      return;
    }
    const starts = wordStarts(text);
    const estimate = (starts.length * MS_PER_WORD) / rate + 300;
    const timers: number[] = [];
    let safety = 0;
    let gotBoundary = false;
    let done = false;
    const live = () => myToken === token;
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      clearTimeout(safety);
      resolve();
    };

    const u = new SpeechSynthesisUtterance(text);
    // Only the English line is acted; the Vietnamese help keeps the narrator voice.
    const actor = lang === 'en' ? speaker : 'momo';
    const voice = pickVoice(lang, actor);
    if (voice) u.voice = voice;
    u.pitch = PITCH[actor];
    u.lang = lang === 'en' ? 'en-US' : 'vi-VN';
    u.rate = rate;
    u.onboundary = (e) => {
      if (!onWord || !live() || (e.name && e.name !== 'word')) return;
      gotBoundary = true;
      let idx = 0;
      starts.forEach((s, i) => {
        if (s <= e.charIndex) idx = i;
      });
      onWord(idx);
    };
    u.onstart = () => {
      // Fallback highlight when the voice sends no word boundaries.
      if (!onWord) return;
      const per = estimate / Math.max(1, starts.length);
      starts.forEach((_, i) =>
        timers.push(window.setTimeout(() => !gotBoundary && live() && onWord(i), i * per)),
      );
    };
    u.onend = finish;
    u.onerror = finish;
    // iOS sometimes never fires onend; never let the lesson hang on it.
    safety = window.setTimeout(finish, estimate + 2500);
    window.speechSynthesis.speak(u);
  });
}

type Step = { lang: Lang; text: string };

function plan(s: Say, kind: SayKind): Step[] {
  const en: Step = { lang: 'en', text: s.en };
  const vi = mode === 'vi' && s.vi && canSpeak('vi') ? ({ lang: 'vi', text: s.vi } as Step) : null;
  if (kind === 'instruction') return [vi ?? en];
  if (kind === 'learn' && vi) return [en, vi, en];
  return [en];
}

/**
 * Speaks a line by the EN/VI rules of the spec. Any new call cancels the one before.
 * Resolves true when it played to the end, false when something else interrupted it.
 */
let sayListener: ((s: Say, kind: SayKind) => void) | null = null;
/** Lets the lesson screen see each line as it starts, to show it as a caption. */
export function onSay(fn: ((s: Say, kind: SayKind) => void) | null) {
  sayListener = fn;
}

export async function say(
  s: Say,
  kind: SayKind = 'learn',
  opts: { slow?: boolean; onWord?: (i: number) => void; speaker?: Speaker } = {},
): Promise<boolean> {
  stopSpeech();
  const my = token;
  sayListener?.(s, kind);
  await sleep(60); // Safari drops an utterance queued in the same tick as cancel().
  for (const step of plan(s, kind)) {
    if (my !== token) return false;
    const rate = (step.lang === 'en' ? enRate : VI_RATE) * (opts.slow ? 0.75 : 1);
    await speakOnce(step.text, step.lang, rate, my, step.lang === 'en' ? opts.onWord : undefined, opts.speaker);
    if (my !== token) return false;
    opts.onWord?.(-1);
    await sleep(PAUSE_BETWEEN_STEPS_MS);
  }
  return my === token;
}

/** Speaks a short dialogue, each line in its speaker's voice. Resolves false when something interrupted it. */
export async function sayLines(lines: DialogueLine[], kind: SayKind = 'learn', opts: { slow?: boolean } = {}): Promise<boolean> {
  for (const l of lines) {
    if (!(await say(l.text, kind, { ...opts, speaker: l.who }))) return false;
  }
  return true;
}

const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const numberWord = (n: number) => NUMBERS[n] ?? String(n);
