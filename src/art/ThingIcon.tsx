import type { FoodKind, ThingIconKind } from '../content';
import { RoomIcon } from './Bedroom';
import { BinIcon, FoodIcon } from './Food';

const FOODS: readonly string[] = ['apple', 'banana', 'orange', 'watermelon', 'milk', 'carrot', 'broccoli', 'corn'] satisfies FoodKind[];

/** The small picture on a word card, a thing to sort, or a sort group. */
export function ThingIcon({ kind, color }: { kind: ThingIconKind; color?: string }) {
  if (kind === 'bowl' || kind === 'basket') return <BinIcon kind={kind} className="thing-icon" />;
  if (FOODS.includes(kind)) return <FoodIcon kind={kind as FoodKind} className="thing-icon" />;
  return <RoomIcon kind={kind as Exclude<ThingIconKind, FoodKind | 'bowl' | 'basket'>} color={color} />;
}
