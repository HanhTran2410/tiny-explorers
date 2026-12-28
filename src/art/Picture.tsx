import type { AnimalPicId, BodyPart, FamilyMember, FoodPicId, GardenPicId, HomePicId, JobPicId, PartyPicId, Pic, PlayPicId, Pose, SchoolPicId, VehiclePicId, WeatherPicId } from '../content';
import { AnimalPic } from './Animals';
import { FamilyPerson, FamilyScene } from './Family';
import { FoodPic } from './Food';
import { GardenPic } from './Garden';
import { HomePic } from './Home';
import { JobPic } from './Jobs';
import { Momo } from './Momo';
import { PartyPic } from './Party';
import { PlayPic } from './Playground';
import { SchoolPic } from './School';
import { VehiclePic } from './Vehicles';
import { WeatherPic } from './Weather';

const FAMILY: readonly string[] = ['mom', 'dad', 'grandma', 'grandpa', 'baby'] satisfies FamilyMember[];
const POSES: readonly string[] = [
  'stand', 'wave', 'clap', 'jump', 'happy', 'see', 'hear', 'smell', 'eat', 'sad', 'angry', 'sleepy', 'hold',
] satisfies Pose[];
const FOOD: readonly string[] = [
  'apple', 'banana', 'orange', 'watermelon', 'milk', 'plate-apple-1', 'plate-apple-3', 'plate-banana-1', 'plate-banana-3',
] satisfies FoodPicId[];
const WEATHER: readonly string[] = ['sunny', 'rainy', 'snowy', 'hat', 'umbrella', 'boots', 'coat'] satisfies WeatherPicId[];
const SCHOOL: readonly string[] = ['school', 'bag', 'book', 'pencil', 'crayons'] satisfies SchoolPicId[];
const ANIMALS: readonly string[] = ['dog', 'cat', 'cow', 'duck', 'fish', 'bird'] satisfies AnimalPicId[];
const VEHICLES: readonly string[] = ['bus', 'car', 'bike', 'train', 'plane', 'boat'] satisfies VehiclePicId[];
const PLAY: readonly string[] = ['slide', 'swing', 'seesaw', 'soccer', 'kite'] satisfies PlayPicId[];
const GARDEN: readonly string[] = ['tree', 'flower', 'leaf', 'butterfly', 'bee', 'seed', 'sprout', 'bloom'] satisfies GardenPicId[];
const JOBS: readonly string[] = ['doctor', 'firefighter', 'chef', 'farmer', 'teacher'] satisfies JobPicId[];
const PARTY: readonly string[] = ['cake', 'gift', 'lantern', 'fireworks', 'party'] satisfies PartyPicId[];

/** Draws any lesson picture: Momo in a pose, the family scene, one family member, a thing at home, or food. */
export function Picture({ pic, highlight = null, className = '' }: { pic: Pic; highlight?: BodyPart | null; className?: string }) {
  if (pic === 'family') return <FamilyScene className={className} />;
  if (FAMILY.includes(pic)) return <FamilyPerson who={pic as FamilyMember} className={className} />;
  if (POSES.includes(pic)) return <Momo pose={pic as Pose} highlight={highlight} className={className} />;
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
