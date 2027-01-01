import { EnvelopeIcon } from '../art/Tet';
import { ClothesIcon } from '../art/Clothes';
import { CrayonIcon } from '../art/Share';
import { DayIcon } from '../art/DayNight';
import { ToolIcon } from '../art/Tools';
import { XmasIcon } from '../art/Xmas';
import { HealthIcon } from '../art/Health';
import { TransportIcon } from '../art/Transport';
import { OwnIcon } from '../art/Whose';
import { SnailIcon } from '../art/Rainbow';
import { BugIcon } from '../art/Bugs';
import { FeelIcon } from '../art/Feelings';
import { ZooIcon } from '../art/Zoo';
import { BoneIcon } from '../art/Feed';
import { MealIcon } from '../art/Meals';
import { CrabIcon } from '../art/Habitat';
import { CareIcon } from '../art/Care';
import { MooncakeIcon } from '../art/Moon';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimalIcon } from '../art/Animals';
import { RoomIcon } from '../art/Bedroom';
import { FamilyPerson } from '../art/Family';
import { FoodIcon } from '../art/Food';
import { GardenIcon } from '../art/Garden';
import { PartyIcon } from '../art/Party';
import { PlayIcon } from '../art/Playground';
import { SchoolIcon } from '../art/School';
import { VehicleIcon } from '../art/Vehicles';
import { WeatherIcon } from '../art/Weather';
import { Ball, BALL_COLORS, Teddy } from '../art/Home';
import { JobIcon } from '../art/Jobs';
import { Apple, Balloon, Eye, Flower, Shape } from '../art/Shapes';
import type { CountObject, CountTapActivity } from '../content';
import { numberWord, say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

const BALLOON_COLORS = ['#ef6b5b', '#4f9be8', '#f5c02e', '#5cbf6e', '#b07ce8'];
const FAMILY_COUNT = ['dad', 'mom', 'baby', 'grandma', 'grandpa'] as const;
const TOYS = ['teddy', 'ball', 'car'] as const;
const FLOWER_COLORS = ['#ff8fb8', '#b07ce8', '#4f9be8', '#ef6b5b'];
const GONE = -1;
/** Things on screen: the answer, plus the ones that go away in a take-away sum. */
const total = (item: CountTapActivity['items'][number]) => item.count + (item.minus ?? 0);

function Thing({ kind, n }: { kind: CountObject; n: number }) {
  switch (kind) {
    case 'eye':
      return <Eye />;
    case 'apple':
      return <Apple />;
    case 'flower':
      return <Flower color={FLOWER_COLORS[n % FLOWER_COLORS.length]} />;
    case 'heart':
      return <Shape shape="heart" color="#ff6f91" />;
    case 'ball': {
      const colors = Object.values(BALL_COLORS);
      return (
        <svg viewBox="0 0 100 100" aria-label="ball">
          <Ball cx={50} cy={50} r={42} color={colors[n % colors.length]} />
        </svg>
      );
    }
    case 'teddy':
      return (
        <svg viewBox="0 0 120 160" aria-label="teddy bear">
          <Teddy x={60} y={154} s={1} />
        </svg>
      );
    case 'orange':
    case 'banana':
      return <FoodIcon kind={kind} />;
    case 'umbrella':
    case 'boot':
      return <WeatherIcon kind={kind} />;
    case 'pencil':
    case 'book':
      return <SchoolIcon kind={kind} />;
    case 'duck':
    case 'fish':
    case 'cat':
    case 'dog':
    case 'bird':
      return <AnimalIcon kind={kind} />;
    case 'car':
    case 'bike':
      return <VehicleIcon kind={kind} />;
    case 'kite':
    case 'soccer':
      return <PlayIcon kind={kind} />;
    case 'crab':
      return <CrabIcon />;
    case 'bone':
      return <BoneIcon />;
    case 'envelope':
      return <EnvelopeIcon />;
    case 'rice':
    case 'juice':
    case 'cup':
      return <MealIcon kind={kind} className="" />;
    case 'butterfly':
    case 'bee':
    case 'leaf':
      return <GardenIcon kind={kind} />;
    case 'carrot':
    case 'helmet':
      return <JobIcon kind={kind} />;
    case 'candle':
    case 'gift':
    case 'lantern':
      return <PartyIcon kind={kind} n={n} />;
    case 'mooncake':
      return <MooncakeIcon />;
    case 'toothbrush':
    case 'rubber-duck':
      return <CareIcon kind={kind} />;
    case 'sock':
    case 'shoe':
      return <ClothesIcon kind={kind} className="" />;
    case 'snail':
      return <SnailIcon />;
    case 'caterpillar':
    case 'ladybug':
      return <BugIcon kind={kind} className="" />;
    case 'baby-bottle':
      return <OwnIcon kind="baby-bottle" className="" />;
    case 'sailboat':
      return <TransportIcon kind="sailboat" className="" />;
    case 'turtle':
    case 'rabbit':
    case 'mouse':
      return <ZooIcon kind={kind} className="" />;
    case 'block':
      return <FeelIcon kind="block" n={n} className="" />;
    case 'ice-cream':
    case 'candy':
      return <HealthIcon kind={kind} className="" />;
    case 'bauble':
      return <XmasIcon kind="bauble" n={n} className="" />;
    case 'bandage':
    case 'pan':
      return <ToolIcon kind={kind} className="" />;
    case 'star':
      return <DayIcon kind="star" className="" />;
    case 'crayon':
      return <CrayonIcon n={n} />;
    case 'toy':
      return <RoomIcon kind={TOYS[n % TOYS.length]} />;
    case 'family':
      return <FamilyPerson who={FAMILY_COUNT[n % FAMILY_COUNT.length]} />;
    default:
      return <Balloon color={BALLOON_COLORS[n % BALLOON_COLORS.length]} />;
  }
}

export function CountTap({ act, onDone }: ActivityProps<CountTapActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  // counted[k] = the number said when object k was tapped (0 = not counted yet, GONE = taken away)
  const [counted, setCounted] = useState<number[]>(() => Array(total(item)).fill(0));
  const countedRef = useRef<number[]>(counted);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [solved, setSolved] = useState(false);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(item.instruction, 'instruction', { slow }), [item]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask]);

  useReplay((slow) => ask(slow));

  const setCount = (next: number[]) => {
    countedRef.current = next;
    setCounted(next);
  };

  const tapThing = (k: number) => {
    if (busy.current || countedRef.current[k]) return;
    if (k >= item.count && item.minus) {
      // One of the things that go away: it leaves and is not counted.
      const next = [...countedRef.current];
      next[k] = GONE;
      setCount(next);
      sfx('tap');
      void say({ en: 'Bye-bye!', vi: 'Tạm biệt!' }, 'word');
      return;
    }
    const n = Math.max(0, ...countedRef.current) + 1;
    const next = [...countedRef.current];
    next[k] = n;
    setCount(next);
    sfx('tap');
    void say({ en: numberWord(n) }, 'word');
  };

  /** Momo counts every object aloud, then picks the number. */
  const demoCount = async () => {
    setCount(Array(total(item)).fill(0));
    if (item.minus) {
      await sleep(250);
      setCount([...Array(item.count).fill(0), ...Array(item.minus).fill(GONE)]);
      await say({ en: `${numberWord(item.minus)} go away.`, vi: `Bớt đi ${item.minus}.` }, 'word');
    }
    for (let k = 0; k < item.count; k++) {
      await sleep(250);
      const next = [...countedRef.current];
      next[k] = k + 1;
      setCount(next);
      await say({ en: numberWord(k + 1) }, 'word');
    }
  };

  const finishItem = async (demo: boolean) => {
    busy.current = true;
    if (demo) await demoCount();
    setSolved(true);
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    await say(item.conclusion, 'learn');
    await sleep(300);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    const nextItem = act.items[index + 1];
    tries.reset();
    setSolved(false);
    setCount(Array(total(nextItem)).fill(0));
    busy.current = false;
    setIndex(index + 1);
  };

  const choose = (n: number) => {
    if (busy.current) return;
    if (n === item.count) {
      void finishItem(false);
      return;
    }
    sfx('wrong');
    void shake(String(n));
    const step = tries.wrong();
    if (step === 'demo') void finishItem(true);
    else if (step === 'hint') {
      setCount(Array(total(item)).fill(0));
      void say({ en: "Let's count together.", vi: 'Mình cùng đếm lại nhé!' }, 'instruction');
    } else ask();
  };

  const all = total(item);
  // The "+" goes in front of the second group.
  const plusAt = item.plus ? item.count - item.plus : -1;
  const sum = !!(item.plus || item.minus);
  // A sum stays on one line, so the two groups (or what goes away) are easy to see.
  const size = sum ? ` sum-row${all > 7 ? ' tight' : ''}` : all > 10 ? ' lots' : all > 5 ? ' many' : '';
  return (
    <div className="count">
      {sum && (
        <div className="sum" aria-label="sum">
          {item.plus ? `${item.count - item.plus} + ${item.plus}` : `${all} − ${item.minus}`} = <b>{solved ? item.count : '?'}</b>
        </div>
      )}
      <div className={`things things-${item.object}${size}`}>
        {counted.map((c, k) => [
          k === plusAt && (
            <span key={`plus-${index}`} className="plus-sign">
              +
            </span>
          ),
          <button
            key={`${index}-${k}`}
            className={[
              'thing',
              c > 0 ? 'counted' : '',
              c === GONE ? 'gone' : '',
              k >= item.count && c !== GONE ? 'going' : '',
              tries.hint && !c ? 'hint' : '',
            ].join(' ')}
            onClick={() => tapThing(k)}
          >
            <Thing kind={item.object} n={k} />
            {c > 0 && <span className="badge">{c}</span>}
          </button>,
        ])}
      </div>
      <div className="numbers">
        {item.options.map((n) => (
          <button
            key={`${index}-${n}`}
            className={['num', shaking === String(n) ? 'shake' : '', solved && n === item.count ? 'right' : '', solved && n !== item.count ? 'fade' : ''].join(' ')}
            onClick={() => choose(n)}
          >
            <span className="digit">{n}</span>
            <span className="dots">
              {Array.from({ length: n > 10 ? 0 : n }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
