import type { HealthPicId, XmasPicId, DayPicId, HidePicId, SharePicId, ClothesPicId, HousePicId, ChorePicId, TetPicId, SeePicId, ToyPicId, FeedPicId, ShapePicId, ColorPicId, TrafficPicId, MealPicId, HabitatPicId, CarePicId, MoonPicId, PlayWithPicId, GoPicId, AnimalPicId, BodyPart, FamilyMember, DoingPicId, FoodPicId, GardenPicId, GroupPicId, LikePicId, SizePicId, HomePicId, JobPicId, PartyPicId, Pic, RoomPicId, PlayPicId, Pose, SchoolPicId, VehiclePicId, WeatherPicId } from '../content';
import { AnimalPic, GroupPic } from './Animals';
import { RoomPic } from './Bedroom';
import { DoingPic } from './Doing';
import { FamilyPerson, FamilyScene } from './Family';
import { FoodPic } from './Food';
import { GardenPic } from './Garden';
import { HabitatPic } from './Habitat';
import { HomePic } from './Home';
import { MealPic } from './Meals';
import { ColorPic } from './Colors';
import { ShapePic } from './Shapes';
import { FeedPic } from './Feed';
import { ToyPic } from './Toys';
import { SeePic } from './SeeCount';
import { TetPic } from './Tet';
import { ChorePic } from './Chores';
import { HousePic } from './House';
import { ClothesPic } from './Clothes';
import { SharePic } from './Share';
import { HidePic } from './HideSeek';
import { DayPic } from './DayNight';
import { XmasPic } from './Xmas';
import { HealthPic } from './Health';
import { TrafficPic } from './Traffic';
import { JobPic } from './Jobs';
import { LikePic } from './Likes';
import { CarePic } from './Care';
import { Momo } from './Momo';
import { MoonPic } from './Moon';
import { PartyPic } from './Party';
import { PlayPic, PlayWithPic } from './Playground';
import { SchoolPic } from './School';
import { SizePic } from './Sizes';
import { GoPic, VehiclePic } from './Vehicles';
import { WeatherPic } from './Weather';

const FAMILY: readonly string[] = ['mom', 'dad', 'grandma', 'grandpa', 'baby'] satisfies FamilyMember[];
const POSES: readonly string[] = [
  'stand', 'wave', 'clap', 'jump', 'happy', 'see', 'hear', 'smell', 'eat', 'sad', 'angry', 'sleepy', 'hold',
] satisfies Pose[];
const FOOD: readonly string[] = [
  'apple', 'banana', 'orange', 'watermelon', 'milk', 'carrot', 'broccoli', 'corn', 'plate-apple-1', 'plate-apple-3', 'plate-banana-1', 'plate-banana-3',
] satisfies FoodPicId[];
const WEATHER: readonly string[] = ['sunny', 'rainy', 'snowy', 'windy', 'hat', 'umbrella', 'boots', 'coat', 'scarf', 'sunglasses'] satisfies WeatherPicId[];
const SCHOOL: readonly string[] = ['school', 'bag', 'book', 'pencil', 'crayons'] satisfies SchoolPicId[];
const ANIMALS: readonly string[] = ['dog', 'cat', 'cow', 'duck', 'fish', 'bird'] satisfies AnimalPicId[];
const VEHICLES: readonly string[] = ['bus', 'car', 'bike', 'train', 'plane', 'boat'] satisfies VehiclePicId[];
const PLAY: readonly string[] = ['slide', 'swing', 'seesaw', 'soccer', 'kite'] satisfies PlayPicId[];
const GARDEN: readonly string[] = ['tree', 'flower', 'leaf', 'butterfly', 'bee', 'seed', 'sprout', 'bloom'] satisfies GardenPicId[];
const JOBS: readonly string[] = ['doctor', 'firefighter', 'chef', 'farmer', 'teacher'] satisfies JobPicId[];
const PARTY: readonly string[] = ['cake', 'gift', 'lantern', 'fireworks', 'party'] satisfies PartyPicId[];
// My Home (Level 1) already draws these four; every other "thing-place-furniture" id is a Level 2 bedroom picture.
const HOME_PLACED: readonly string[] = ['ball-on-bed', 'ball-under-bed', 'teddy-on-table', 'teddy-under-table'];
const LIKE = /^(pip-hi|(no)?like-(apple|banana|orange|watermelon|milk|carrot|broccoli|corn))$/;
const DOING = /^(mom|dad|grandma|grandpa|baby)-(reading|cooking|singing|dancing|sleeping)$/;
const PLAY_WITH: readonly string[] = ['on-slide', 'on-swing', 'on-seesaw', 'kick-ball'] satisfies PlayWithPicId[];
const MOON: readonly string[] = ['full-moon', 'carry-lantern', 'eat-mooncake', 'play-drum', 'mooncake'] satisfies MoonPicId[];
const CARE: readonly string[] = ['wash-hands', 'brush-teeth', 'take-bath'] satisfies CarePicId[];
const HABITAT: readonly string[] = ['live-sea', 'live-farm', 'live-nest', 'live-doghouse'] satisfies HabitatPicId[];
const MEALS: readonly string[] = ['hungry', 'thirsty', 'eat-rice', 'drink-water', 'eat-bread'] satisfies MealPicId[];
const TRAFFIC: readonly string[] = ['light-red', 'light-yellow', 'light-green', 'cross-road'] satisfies TrafficPicId[];
const GO = /^go-(bus|car|train|boat|walk)$/;
const SIZE = /^(pencil-[1-3]|tower-[1-5])$/;
const GROUP = /^many-(dog|cat|duck|bird)-[1-5]$/;
const ROOM = /^(bedroom|(teddy|ball|book|car)-(in|on|under)-(bed|table|chair|box|blanket))$/;

/** Draws any lesson picture: Momo in a pose, the family scene, one family member, a thing at home, or food. */
export function Picture({ pic, highlight = null, className = '' }: { pic: Pic; highlight?: BodyPart | null; className?: string }) {
  if (pic === 'family') return <FamilyScene className={className} />;
  if (FAMILY.includes(pic)) return <FamilyPerson who={pic as FamilyMember} className={className} />;
  if (POSES.includes(pic)) return <Momo pose={pic as Pose} highlight={highlight} className={className} />;
  if (DOING.test(pic)) return <DoingPic id={pic as DoingPicId} className={className} />;
  if (PLAY_WITH.includes(pic)) return <PlayWithPic id={pic as PlayWithPicId} className={className} />;
  if (MOON.includes(pic)) return <MoonPic id={pic as MoonPicId} className={className} />;
  if (CARE.includes(pic)) return <CarePic id={pic as CarePicId} className={className} />;
  if (HABITAT.includes(pic)) return <HabitatPic id={pic as HabitatPicId} className={className} />;
  if (MEALS.includes(pic)) return <MealPic id={pic as MealPicId} className={className} />;
  if (TRAFFIC.includes(pic)) return <TrafficPic id={pic as TrafficPicId} className={className} />;
  if (pic === 'eat-veggies' || pic === 'grow-strong') return <HealthPic id={pic as HealthPicId} className={className} />;
  if (pic === 'plain-tree' || pic === 'hang-balls' || pic === 'put-star' || pic === 'merry-xmas') return <XmasPic id={pic as XmasPicId} className={className} />;
  if (pic === 'morning-sun' || pic === 'play-day' || pic === 'evening-sun' || pic === 'night-sky') return <DayPic id={pic as DayPicId} className={className} />;
  if (pic === 'count-ten' || pic === 'behind-tree' || pic === 'next-to-tree' || pic === 'in-front-tree' || pic === 'found-you') return <HidePic id={pic as HidePicId} className={className} />;
  if (pic === 'give-crayon' || pic === 'say-thanks' || pic === 'draw-sun' || pic === 'pictures-wall') return <SharePic id={pic as SharePicId} className={className} />;
  if (pic === 'put-shirt' || pic === 'put-pants' || pic === 'put-socks' || pic === 'put-shoes') return <ClothesPic id={pic as ClothesPicId} className={className} />;
  if (pic === 'in-bedroom' || pic === 'in-kitchen' || pic === 'in-living') return <HousePic id={pic as HousePicId} className={className} />;
  if (/^(help-dishes|help-plants|toys-away|set-table)$/.test(pic)) return <ChorePic id={pic as ChorePicId} className={className} />;
  if (/^(tet-greet|get-envelope|peach-blossom|rice-cake|red-envelope)$/.test(pic)) return <TetPic id={pic as TetPicId} className={className} />;
  if (/^see-(flower|butterfly|bee)-[1-5]$/.test(pic)) return <SeePic id={pic as SeePicId} className={className} />;
  if (pic === 'hug-teddy' || pic === 'read-book' || pic === 'push-car') return <ToyPic id={pic as ToyPicId} className={className} />;
  if (/^(feed-(cow|dog|cat|bird)|food-(grass|bone|seeds|milk-bowl))$/.test(pic)) return <FeedPic id={pic as FeedPicId} className={className} />;
  if (/^shape-(circle|square|triangle|star|heart)$/.test(pic)) return <ShapePic id={pic as ShapePicId} className={className} />;
  if (pic === 'paints') return <ColorPic id={pic as ColorPicId} className={className} />;
  if (GO.test(pic)) return <GoPic id={pic as GoPicId} className={className} />;
  if (SIZE.test(pic)) return <SizePic id={pic as SizePicId} className={className} />;
  if (GROUP.test(pic)) return <GroupPic id={pic as GroupPicId} className={className} />;
  if (LIKE.test(pic)) return <LikePic id={pic as LikePicId} className={className} />;
  if (!HOME_PLACED.includes(pic) && ROOM.test(pic)) return <RoomPic id={pic as RoomPicId} className={className} />;
  if (PARTY.includes(pic)) return <PartyPic id={pic as PartyPicId} className={className} />;
  if (JOBS.includes(pic)) return <JobPic id={pic as JobPicId} className={className} />;
  if (GARDEN.includes(pic)) return <GardenPic id={pic as GardenPicId} className={className} />;
  if (PLAY.includes(pic)) return <PlayPic id={pic as PlayPicId} className={className} />;
  if (VEHICLES.includes(pic)) return <VehiclePic id={pic as VehiclePicId} className={className} />;
  if (ANIMALS.includes(pic)) return <AnimalPic id={pic as AnimalPicId} className={className} />;
  if (SCHOOL.includes(pic)) return <SchoolPic id={pic as SchoolPicId} className={className} />;
  if (WEATHER.includes(pic)) return <WeatherPic id={pic as WeatherPicId} className={className} />;
  if (FOOD.includes(pic)) return <FoodPic id={pic as FoodPicId} className={className} />;
  return <HomePic id={pic as HomePicId} className={className} />;
}
