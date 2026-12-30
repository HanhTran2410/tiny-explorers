import type { FoodKind, ThingIconKind, WeatherThing } from '../content';
import { RoomIcon } from './Bedroom';
import { BinIcon, FoodIcon } from './Food';
import { WeatherThingIcon } from './Weather';

const WEATHER: readonly string[] = ['hat', 'umbrella', 'boots', 'coat', 'scarf', 'sunglasses', 'sun', 'rain', 'snow'] satisfies WeatherThing[];
const FOODS: readonly string[] = ['apple', 'banana', 'orange', 'watermelon', 'milk', 'carrot', 'broccoli', 'corn'] satisfies FoodKind[];

/** The small picture on a word card, a thing to sort, or a sort group. */
export function ThingIcon({ kind, color }: { kind: ThingIconKind; color?: string }) {
  if (kind === 'bowl' || kind === 'basket') return <BinIcon kind={kind} className="thing-icon" />;
  if (WEATHER.includes(kind)) return <WeatherThingIcon kind={kind as WeatherThing} />;
  if (FOODS.includes(kind)) return <FoodIcon kind={kind as FoodKind} className="thing-icon" />;
  return <RoomIcon kind={kind as Exclude<ThingIconKind, FoodKind | 'bowl' | 'basket' | WeatherThing>} color={color} />;
}
