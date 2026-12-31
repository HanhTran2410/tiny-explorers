import type { BugThing, OwnThing, TransportThing, HealthThing, XmasThing, ToolThing, DayThing, ShareThing, ClothesThing, FoodKind, HabitatThing, HouseThing, MealThing, PaintThing, TrafficThing, ThingIconKind, WeatherThing } from '../content';
import { RoomIcon } from './Bedroom';
import { BinIcon, FoodIcon } from './Food';
import { HabitatIcon } from './Habitat';
import { MealIcon } from './Meals';
import { PaintIcon } from './Colors';
import { HouseIcon } from './House';
import { ClothesIcon } from './Clothes';
import { ShareIcon } from './Share';
import { DayIcon } from './DayNight';
import { ToolIcon } from './Tools';
import { XmasIcon } from './Xmas';
import { HealthIcon } from './Health';
import { TransportIcon } from './Transport';
import { OwnIcon } from './Whose';
import { BugIcon } from './Bugs';
import { TrafficIcon } from './Traffic';
import { WeatherThingIcon } from './Weather';

const WEATHER: readonly string[] = ['hat', 'umbrella', 'boots', 'coat', 'scarf', 'sunglasses', 'sun', 'rain', 'snow'] satisfies WeatherThing[];
const HABITAT: readonly string[] = ['land', 'water', 'sky', 'crab', 'cow', 'dog', 'cat', 'fish', 'bird', 'butterfly', 'bee'] satisfies HabitatThing[];
const MEALS: readonly string[] = ['rice', 'bread', 'water-glass', 'juice', 'plate', 'cup'] satisfies MealThing[];
const LIGHTS: readonly string[] = ['red-light', 'yellow-light', 'green-light'] satisfies TrafficThing[];
const PAINTS: readonly string[] = ['paint-red', 'paint-yellow', 'paint-green'] satisfies PaintThing[];
const HOUSE: readonly string[] = ['pot', 'tub', 'bed-icon', 'sofa', 'toothbrush', 'rubber-duck'] satisfies HouseThing[];
const CLOTHES: readonly string[] = ['shirt', 'pants', 'sock', 'shoe'] satisfies ClothesThing[];
const CRAYONS: readonly string[] = ['crayon-red', 'crayon-yellow', 'crayon-blue'] satisfies ShareThing[];
const DAY: readonly string[] = ['moon', 'star', 'owl'] satisfies DayThing[];
const TOOLS: readonly string[] = ['fire-helmet', 'chef-hat', 'doctor-bag', 'hose', 'ladder', 'pan', 'stethoscope', 'bandage'] satisfies ToolThing[];
const XMAS: readonly string[] = ['ball-red', 'ball-gold', 'bell'] satisfies XmasThing[];
const HEALTH: readonly string[] = ['candy', 'chips', 'ice-cream', 'every-day', 'a-little'] satisfies HealthThing[];
const TRANSPORT: readonly string[] = ['sailboat', 'canoe', 'plane-mini', 'air-balloon', 'car-mini', 'bike-mini'] satisfies TransportThing[];
const OWN: readonly string[] = ['handbag', 'dad-hat', 'glasses', 'cane', 'baby-bottle'] satisfies OwnThing[];
const BUGS: readonly string[] = ['caterpillar', 'ladybug', 'cocoon'] satisfies BugThing[];
const FOODS: readonly string[] = ['apple', 'banana', 'orange', 'watermelon', 'milk', 'carrot', 'broccoli', 'corn'] satisfies FoodKind[];

/** The small picture on a word card, a thing to sort, or a sort group. */
export function ThingIcon({ kind, color }: { kind: ThingIconKind; color?: string }) {
  if (kind === 'bowl' || kind === 'basket') return <BinIcon kind={kind} className="thing-icon" />;
  if (WEATHER.includes(kind)) return <WeatherThingIcon kind={kind as WeatherThing} />;
  if (HABITAT.includes(kind)) return <HabitatIcon kind={kind as HabitatThing} />;
  if (MEALS.includes(kind)) return <MealIcon kind={kind as MealThing} />;
  if (LIGHTS.includes(kind)) return <TrafficIcon kind={kind as TrafficThing} />;
  if (PAINTS.includes(kind)) return <PaintIcon kind={kind as PaintThing} />;
  if (HOUSE.includes(kind)) return <HouseIcon kind={kind as HouseThing} />;
  if (CLOTHES.includes(kind)) return <ClothesIcon kind={kind as ClothesThing} />;
  if (CRAYONS.includes(kind)) return <ShareIcon kind={kind as ShareThing} />;
  if (DAY.includes(kind)) return <DayIcon kind={kind as DayThing} />;
  if (TOOLS.includes(kind)) return <ToolIcon kind={kind as ToolThing} />;
  if (XMAS.includes(kind)) return <XmasIcon kind={kind as XmasThing} />;
  if (HEALTH.includes(kind)) return <HealthIcon kind={kind as HealthThing} />;
  if (TRANSPORT.includes(kind)) return <TransportIcon kind={kind as TransportThing} />;
  if (OWN.includes(kind)) return <OwnIcon kind={kind as OwnThing} />;
  if (BUGS.includes(kind)) return <BugIcon kind={kind as BugThing} />;
  if (FOODS.includes(kind)) return <FoodIcon kind={kind as FoodKind} className="thing-icon" />;
  return <RoomIcon kind={kind as Exclude<ThingIconKind, FoodKind | 'bowl' | 'basket' | WeatherThing | HabitatThing | MealThing | TrafficThing | PaintThing | HouseThing | ClothesThing | ShareThing | DayThing | ToolThing | XmasThing | HealthThing | TransportThing | OwnThing | BugThing>} color={color} />;
}
