// Content schema v1. Lessons are data: the app only plays what the pipeline packaged.

export type Lang = 'en' | 'vi';
/** Everything spoken has an English text and, for the EN/VI switch, a Vietnamese one. */
export type Say = { en: string; vi?: string };

export type Pose = 'stand' | 'wave' | 'clap' | 'jump' | 'happy' | 'see' | 'hear' | 'smell' | 'eat' | 'sad' | 'angry' | 'sleepy' | 'hold' | 'wish' | 'blow';
export type FamilyMember = 'mom' | 'dad' | 'grandma' | 'grandpa' | 'baby';
/** A picture a lesson can show: Momo in a pose, a family member, or the whole family. */
export type HomePicId =
  | 'house'
  | 'bed'
  | 'table'
  | 'teddy'
  | 'ball-red'
  | 'ball-blue'
  | 'ball-yellow'
  | 'ball-on-bed'
  | 'ball-under-bed'
  | 'teddy-on-table'
  | 'teddy-under-table';
export type FoodPicId =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'watermelon'
  | 'milk'
  | 'carrot'
  | 'broccoli'
  | 'corn'
  | 'plate-apple-1'
  | 'plate-apple-3'
  | 'plate-banana-1'
  | 'plate-banana-3';
/** A food on its own, drawn by FoodIcon. */
export type FoodKind = 'apple' | 'banana' | 'orange' | 'watermelon' | 'milk' | 'carrot' | 'broccoli' | 'corn';
/** Level 2 likes: "like-apple" = Momo happy with an apple and a tick, "nolike-broccoli" = Momo unhappy with a cross; "pip-hi" = Momo and Pip. */
export type LikePicId = 'pip-hi' | `like-${FoodKind}` | `nolike-${FoodKind}`;
export type RoomThing = 'teddy' | 'ball' | 'book' | 'car';
export type RoomPrep = 'in' | 'on' | 'under';
export type RoomFurniture = 'bed' | 'table' | 'chair' | 'box' | 'blanket';
/** Level 2 bedroom pictures: "book-under-chair" = the book under the chair; "bedroom" = the whole room. */
export type RoomPicId = 'bedroom' | `${RoomThing}-${RoomPrep}-${RoomFurniture}`;
export type PartyPicId = 'cake' | 'gift' | 'lantern' | 'fireworks' | 'party';
export type JobPicId = 'doctor' | 'firefighter' | 'chef' | 'farmer' | 'teacher';
export type GardenPicId = 'tree' | 'flower' | 'leaf' | 'butterfly' | 'bee' | 'seed' | 'sprout' | 'bloom';
export type PlayPicId = 'slide' | 'swing' | 'seesaw' | 'soccer' | 'kite';
/** Level 2 "I want to …": Momo playing. */
export type MoonPicId = 'full-moon' | 'carry-lantern' | 'eat-mooncake' | 'play-drum' | 'mooncake';
export type CarePicId = 'wash-hands' | 'brush-teeth' | 'take-bath';
export type ColorPicId = 'paints';
export type HousePicId = 'in-bedroom' | 'in-kitchen' | 'in-living';
export type HouseThing = 'pot' | 'tub' | 'bed-icon' | 'sofa' | 'toothbrush' | 'rubber-duck';
export type ClothesPicId = 'put-shirt' | 'put-pants' | 'put-socks' | 'put-shoes';
export type ClothesThing = 'shirt' | 'pants' | 'sock' | 'shoe';
export type SharePicId = 'give-crayon' | 'say-thanks' | 'draw-sun' | 'pictures-wall';
export type HidePicId = 'count-ten' | 'behind-tree' | 'next-to-tree' | 'in-front-tree' | 'found-you';
export type DayPicId = 'morning-sun' | 'play-day' | 'evening-sun' | 'night-sky';
export type DayThing = 'moon' | 'star' | 'owl';
export type ToolThing = 'fire-helmet' | 'chef-hat' | 'doctor-bag' | 'hose' | 'ladder' | 'pan' | 'stethoscope' | 'bandage';
export type XmasPicId = 'plain-tree' | 'hang-balls' | 'put-star' | 'merry-xmas';
export type XmasThing = 'ball-red' | 'ball-gold' | 'bell';
export type HealthPicId = 'eat-veggies' | 'grow-strong';
export type HealthThing = 'candy' | 'chips' | 'ice-cream' | 'every-day' | 'a-little';
export type SaladPicId = 'wash-fruit' | 'cut-fruit' | 'mix-salad' | 'eat-salad';
export type TransportThing = 'sailboat' | 'canoe' | 'plane-mini' | 'air-balloon' | 'car-mini' | 'bike-mini';
export type WhosePicId = `whose-${FamilyMember}`;
export type OwnThing = 'handbag' | 'dad-hat' | 'glasses' | 'cane' | 'baby-bottle';
export type TablePicId = `table-${'cup' | 'plate' | 'apple'}-${1 | 2 | 3 | 4 | 5}`;
export type RainbowPicId = 'puddle-jump' | 'see-rainbow' | 'snail-leaf';
export type SchoolDayPicId = 'class-sing' | 'nap-time' | 'go-home';
export type BugPicId = 'bug-eggs' | 'caterpillar-eat' | 'cocoon-hang' | 'butterfly-out';
export type BugThing = 'caterpillar' | 'ladybug' | 'cocoon';
export type BirthdayPicId = 'birthday-four' | 'make-wish' | 'blow-candles' | 'give-present';
export type BirthdayThing = 'balloon-red' | 'balloon-blue' | 'present';
export type SickPicId = 'have-cold' | 'tummy-ache' | 'take-medicine' | 'rest-bed';
export type FeelPicId = 'happy-ball' | 'sad-icecream' | 'angry-tower' | 'tired-run' | 'feel-hug';
export type FeelThing = 'block';
export type TurnPicId = 'ask-play' | 'wait-turn' | 'my-turn';
export type ShareThing = 'crayon-red' | 'crayon-yellow' | 'crayon-blue';
export type ChorePicId = 'help-dishes' | 'help-plants' | 'toys-away' | 'set-table';
export type TetPicId = 'tet-greet' | 'get-envelope' | 'peach-blossom' | 'rice-cake' | 'red-envelope';
export type SeePicId = `see-${'flower' | 'butterfly' | 'bee'}-${1 | 2 | 3 | 4 | 5}`;
export type ToyPicId = 'hug-teddy' | 'read-book' | 'push-car';
export type FeedPicId = `feed-${'cow' | 'dog' | 'cat' | 'bird'}` | `food-${'grass' | 'bone' | 'seeds' | 'milk-bowl'}`;
export type ShapePicId = `shape-${'circle' | 'square' | 'triangle' | 'star' | 'heart'}`;
export type PaintThing = 'paint-red' | 'paint-yellow' | 'paint-green';
export type TrafficPicId = 'light-red' | 'light-yellow' | 'light-green' | 'cross-road';
export type TrafficThing = 'red-light' | 'yellow-light' | 'green-light';
export type MealPicId = 'hungry' | 'thirsty' | 'eat-rice' | 'drink-water' | 'eat-bread';
export type MealThing = 'rice' | 'bread' | 'water-glass' | 'juice' | 'plate' | 'cup';
export type HabitatPicId = 'live-sea' | 'live-farm' | 'live-nest' | 'live-doghouse';
export type HabitatThing = 'land' | 'water' | 'sky' | 'crab' | 'cow' | 'dog' | 'cat' | 'fish' | 'bird' | 'butterfly' | 'bee';
export type PlayWithPicId = 'on-slide' | 'on-swing' | 'on-seesaw' | 'kick-ball';
export type VehiclePicId = 'bus' | 'car' | 'bike' | 'train' | 'plane' | 'boat';
/** Level 2 "by bus": Momo riding in a vehicle ("go-bus"), or Momo walking on the road ("go-walk"). */
export type GoPicId = `go-${'bus' | 'car' | 'train' | 'boat' | 'walk'}`;
export type AnimalPicId = 'dog' | 'cat' | 'cow' | 'duck' | 'fish' | 'bird';
export type Doing = 'reading' | 'cooking' | 'singing' | 'dancing' | 'sleeping';
/** Level 2 "-ing": "dad-reading" = Dad is reading. */
export type DoingPicId = `${FamilyMember}-${Doing}`;
/** Level 2 sizes: "pencil-1" short to "pencil-3" long; "tower-1" to "tower-5" blocks high. */
export type SizePicId = `pencil-${1 | 2 | 3}` | `tower-${1 | 2 | 3 | 4 | 5}`;
export type PetKind = 'dog' | 'cat' | 'duck' | 'bird';
/** Level 2 plurals: "many-cat-2" = two cats (1 to 5 of one animal). */
export type GroupPicId = `many-${PetKind}-${1 | 2 | 3 | 4 | 5}`;
export type SchoolPicId = 'school' | 'bag' | 'book' | 'pencil' | 'crayons';
export type WeatherPicId = 'sunny' | 'rainy' | 'snowy' | 'windy' | 'hat' | 'umbrella' | 'boots' | 'coat' | 'scarf' | 'sunglasses';
/** Level 2 sort: clothes, and the sun / rain / snow signs on the groups. */
export type WeatherThing = 'hat' | 'umbrella' | 'boots' | 'coat' | 'scarf' | 'sunglasses' | 'sun' | 'rain' | 'snow';
export type BedtimePicId = 'put-pajamas' | 'grandma-story' | 'good-night';
export type LRPicId = 'lr-teddy-ball' | 'lr-ball-teddy' | 'lr-book-car' | 'lr-car-book' | 'lr-tidy';
export type DinnerPicId = 'ask-rice' | 'ask-water' | 'ask-bread' | 'ask-juice' | 'family-dinner';
export type SeasonPicId = 'season-spring' | 'season-summer' | 'season-autumn' | 'season-winter';
export type ZooThing = 'turtle' | 'rabbit' | 'elephant' | 'mouse' | 'giraffe';
export type ZooPicId = 'rabbit-fast' | 'turtle-slow' | 'rabbit-nap' | 'turtle-wins' | 'elephant-mouse' | 'zoo-mouse' | 'zoo-rabbit' | 'zoo-turtle' | 'zoo-elephant' | 'zoo-giraffe';
export type TripPicId = 'bus-stop' | 'bus-people' | 'grandpa-house';
export type HigherPicId = 'swing-higher' | 'jump-rope' | 'race-run' | 'podium';
export type PlantPicId = 'plant-water' | 'plant-sun' | 'plant-dry' | 'plant-dark' | 'plant-grow';
export type FireDayPicId = 'fire-bell' | 'fire-truck' | 'fire-spray' | 'cat-rescue' | 'fire-hero';
export type Pic = Pose | FamilyMember | 'family' | HomePicId | FoodPicId | WeatherPicId | SchoolPicId | AnimalPicId | VehiclePicId | PlayPicId | GardenPicId | JobPicId | PartyPicId | RoomPicId | LikePicId | GroupPicId | DoingPicId | SizePicId | GoPicId | PlayWithPicId | MoonPicId | CarePicId | HabitatPicId | MealPicId | TrafficPicId | ColorPicId | ShapePicId | FeedPicId | ToyPicId | SeePicId | TetPicId | ChorePicId | HousePicId | ClothesPicId | SharePicId | HidePicId | DayPicId | XmasPicId | HealthPicId | SaladPicId | WhosePicId | TablePicId | RainbowPicId | SchoolDayPicId | TurnPicId | BugPicId | BirthdayPicId | SickPicId | FeelPicId | BedtimePicId | LRPicId | DinnerPicId | SeasonPicId | ZooPicId | TripPicId | HigherPicId | PlantPicId | FireDayPicId;
export type BodyPart = 'eyes' | 'ears' | 'hands' | 'feet' | 'nose' | 'mouth';
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'star' | 'heart';
export type ShapeItem = { id: string; shape: ShapeKind; color: string; size?: 'big' | 'small' };
/** n: that many of the picture in one card (a growing pattern: 1, 2, 3 ...). */
export type IconItem = { id: string; icon: ThingIconKind; n?: number };
export type PatternThing = ShapeItem | IconItem;
export type CountObject = 'eye' | 'balloon' | 'apple' | 'flower' | 'heart' | 'family' | 'ball' | 'teddy' | 'orange' | 'banana' | 'umbrella' | 'boot' | 'pencil' | 'book' | 'duck' | 'fish' | 'cat' | 'dog' | 'bird' | 'car' | 'bike' | 'kite' | 'soccer' | 'butterfly' | 'bee' | 'carrot' | 'helmet' | 'candle' | 'gift' | 'lantern' | 'mooncake' | 'toothbrush' | 'rubber-duck' | 'crab' | 'rice' | 'juice' | 'bone' | 'envelope' | 'cup' | 'toy' | 'sock' | 'shoe' | 'crayon' | 'star' | 'bandage' | 'pan' | 'bauble' | 'candy' | 'sailboat' | 'baby-bottle' | 'snail' | 'caterpillar' | 'ladybug' | 'block' | 'ice-cream' | 'leaf' | 'turtle' | 'rabbit' | 'mouse';

type Base = { id: string; skill: string };
export type DialogueLine = { who: 'momo' | 'pip' | 'mom'; text: Say };

export type StoryActivity = Base & {
  type: 'story';
  /** lines: a dialogue page (Pip asks, Momo answers), each line in its speaker's voice and bubble; text is then the whole exchange. */
  pages: { pose: Pic; highlight?: BodyPart; text: Say; lines?: DialogueLine[] }[];
};
export type TapExploreActivity = Base & {
  type: 'tap_explore';
  instruction: Say;
  spots: { part: BodyPart; say: Say }[];
};
export type ListenPickActivity = Base & {
  type: 'listen_pick';
  instruction: Say;
  /**
   * conclusion: what Momo says after the right answer (default: the prompt again).
   * lines: the prompt as a dialogue (Pip asks, Momo answers), each line in its speaker's voice; prompt is then the whole exchange.
   */
  items: { prompt: Say; options: Pic[]; answerId: Pic; conclusion?: Say; lines?: DialogueLine[] }[];
};
export type SayItActivity = Base & {
  type: 'say_it';
  instruction: Say;
  lines: Say[];
};
export type CountTapActivity = Base & {
  type: 'count_tap';
  /**
   * count is the answer. Level 3 adds simple sums with pictures:
   * plus = the last plus things come after a "+" (count = the two groups together);
   * minus = minus more things are shown that go away when tapped (count = what is left).
   */
  items: { instruction: Say; object: CountObject; count: number; options: number[]; conclusion: Say; plus?: number; minus?: number }[];
};
export type PatternActivity = Base & {
  type: 'pattern';
  instruction: Say;
  /**
   * target: match the same shape ("target = ?").
   * row: what comes next ("red, blue, red, blue, ?"); the slot follows the row,
   * or sits at index gap of the row when the missing part is in the middle.
   * A row or option can be a picture (icon) instead of a shape.
   */
  items: { target?: ShapeItem; row?: PatternThing[]; gap?: number; options: PatternThing[]; answerId: string; conclusion: Say }[];
};
export type OddOneOutActivity = Base & {
  type: 'odd_one_out';
  instruction: Say;
  items: { options: ShapeItem[]; answerId: string; conclusion: Say }[];
};

/** Level 2: Pip asks where a toy is; the child taps it in the big room scene. */
export type FindItActivity = Base & {
  type: 'find_it';
  instruction: Say;
  scene: 'bedroom';
  items: { prompt: Say; target: RoomThing; conclusion: Say }[];
};
/** A word card: the words, and a small picture for nouns. */
/** A small picture on a word card, a thing to sort, or a sort group: a toy, furniture, a food, or a fruit bowl / vegetable basket. */
export type ThingIconKind = RoomThing | RoomFurniture | 'shelf' | FoodKind | 'bowl' | 'basket' | WeatherThing | HabitatThing | MealThing | TrafficThing | PaintThing | HouseThing | ClothesThing | ShareThing | DayThing | ToolThing | XmasThing | HealthThing | TransportThing | OwnThing | BugThing | BirthdayThing | FeelThing | ZooThing;
/** pic: a picture card, for putting pictures in order (seed, sprout, flower); its text is read when it is placed. */
export type WordCard = { id: string; text: string; icon?: ThingIconKind; pic?: Pic };
/** Level 2: tap (or drag) the cards in order to build the sentence. Cards are listed in the right order. */
export type SentenceBuildActivity = Base & {
  type: 'sentence_build';
  instruction: Say;
  items: { cards: WordCard[]; sentence: Say }[];
};
/** Level 2: put each thing in its group (drag, or tap the thing then the group). */
export type SortActivity = Base & {
  type: 'sort';
  instruction: Say;
  groups: { id: string; icon: ThingIconKind; label: Say }[];
  items: { id: string; icon: ThingIconKind; color?: string; group: string }[];
  conclusion: Say;
};

/**
 * Level 2 puzzle: put the pieces of a picture back together (drag, or tap a piece then its place).
 * pieces: 2 = left and right halves, 3 = three strips, 4 = four corners.
 */
export type PuzzleActivity = Base & {
  type: 'puzzle';
  instruction: Say;
  items: { pic: Pic; pieces: 2 | 3 | 4; conclusion: Say }[];
};

/**
 * Level 2 maze: walk Momo to the goal (drag a finger along the path, or tap the next square).
 * grid rows: '#' a bush, '.' the path, 'S' where Momo starts, 'G' the goal.
 */
export type MazeActivity = Base & {
  type: 'maze';
  instruction: Say;
  items: { grid: string[]; goal: Pic; conclusion: Say }[];
};

export type Activity =
  | MazeActivity
  | PuzzleActivity
  | FindItActivity
  | SentenceBuildActivity
  | SortActivity
  | StoryActivity
  | TapExploreActivity
  | ListenPickActivity
  | SayItActivity
  | CountTapActivity
  | PatternActivity
  | OddOneOutActivity;

export type Unit = {
  schemaVersion: 1;
  id: string;
  level: 1 | 2 | 3;
  world: string;
  title: Say;
  sticker: string;
  outro: Say;
  activities: Activity[];
};

/** review: a review lesson made from the lessons just before it (tools/units/review.py). */
export type UnitEntry = { id: string; level: number; world: string; title: Say; path: string; sticker: string; review?: boolean };
export type Manifest = { contentVersion: string; units: UnitEntry[]; comingSoon?: { title: Say }[] };

const SUPPORTED_SCHEMA = 1;

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Cannot load ${path}: HTTP ${res.status}`);
  return (await res.json()) as T;
}

export function loadManifest(): Promise<Manifest> {
  return getJson<Manifest>('content/manifest.json');
}

export async function loadUnit(entry: UnitEntry): Promise<Unit> {
  const unit = await getJson<Unit>(entry.path);
  if (unit.schemaVersion !== SUPPORTED_SCHEMA) {
    throw new Error(`Unit ${entry.id} uses schema ${unit.schemaVersion}, this app reads schema ${SUPPORTED_SCHEMA}`);
  }
  return unit;
}

export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
