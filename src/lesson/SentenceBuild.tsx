import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Picture } from '../art/Picture';
import { ThingIcon } from '../art/ThingIcon';
import { shuffle, type SentenceBuildActivity, type WordCard } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

/**
 * Sentence build: tap the word cards in order; each right card flies into the sentence strip
 * and is read aloud. A wrong card shakes and stays. The whole sentence is read at the end.
 * Cards can be pictures instead (put them in order: first, then, now).
 * Tap only, no drag: the spec asks every drag game to also work by tapping, and here tapping is the whole game.
 */
export function SentenceBuild({ act, onDone }: ActivityProps<SentenceBuildActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const order = useMemo(() => shuffle(item.cards), [item]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [placed, setPlaced] = useState<WordCard[]>([]);
  const placedRef = useRef<WordCard[]>([]);
  const busy = useRef(false);

  const ask = useCallback(
    async (slow = false) => {
      if (!(await say(act.instruction, 'instruction', { slow }))) return;
      await say(item.sentence, 'test', { slow });
    },
    [act, item],
  );

  useEffect(() => {
    void ask();
    return () => stopSpeech();
  }, [ask]);

  useReplay((slow) => void ask(slow));

  const next = item.cards[placed.length];
  // Picture cards: the same game puts pictures in order (first, then, now).
  const pictures = item.cards.some((c) => c.pic);

  const finishItem = async (demo: boolean) => {
    busy.current = true;
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    await sleep(300);
    await say(item.sentence, 'learn');
    await sleep(400);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    tries.reset();
    placedRef.current = [];
    setPlaced([]);
    busy.current = false;
    setIndex(index + 1);
  };

  const put = (card: WordCard) => {
    placedRef.current = [...placedRef.current, card];
    setPlaced(placedRef.current);
    void say({ en: card.text }, 'test');
  };

  const showAll = async () => {
    busy.current = true;
    for (const c of item.cards.slice(placedRef.current.length)) {
      await sleep(500);
      put(c);
    }
    await sleep(600);
    await finishItem(true);
  };

  const tap = (card: WordCard) => {
    if (busy.current || placedRef.current.some((p) => p.id === card.id)) return;
    const want = item.cards[placedRef.current.length];
    if (card.id === want.id) {
      sfx('tap');
      put(card);
      if (placedRef.current.length === item.cards.length) void finishItem(false);
      return;
    }
    sfx('wrong');
    void shake(card.id);
    if (tries.wrong() === 'demo') void showAll();
  };

  return (
    <div className={`build${pictures ? ' order' : ''}`}>
      <div className="strip">
        {item.cards.map((c, k) => {
          const p = placed[k];
          return (
            <div key={`${index}-slot-${c.id}`} className={`word slot${p ? ' filled' : ''}`}>
              {p && <CardFace card={p} />}
            </div>
          );
        })}
      </div>
      <div className="tray words">
        {order.map((c) =>
          placed.some((p) => p.id === c.id) ? (
            <div key={`${index}-${c.id}`} className="word ghost" />
          ) : (
            <button
              key={`${index}-${c.id}`}
              className={['word', shaking === c.id ? 'shake' : '', tries.hint && next?.id === c.id ? 'hint' : ''].join(' ')}
              onClick={() => tap(c)}
              data-id={c.id}
              aria-label={c.text}
            >
              <CardFace card={c} />
            </button>
          ),
        )}
      </div>
    </div>
  );
}

function CardFace({ card }: { card: WordCard }) {
  return (
    <>
      {card.pic ? <Picture pic={card.pic} /> : card.icon && <ThingIcon kind={card.icon} />}
      {!card.pic && <span>{card.text}</span>}
    </>
  );
}
