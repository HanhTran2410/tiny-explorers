import type { BodyPart, FamilyMember, FoodPicId, HomePicId, Pic, Pose, SchoolPicId, WeatherPicId } from '../content';
import { FamilyPerson, FamilyScene } from './Family';
import { FoodPic } from './Food';
import { HomePic } from './Home';
import { Momo } from './Momo';
import { SchoolPic } from './School';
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

/** Draws any lesson picture: Momo in a pose, the family scene, one family member, a thing at home, or food. */
export function Picture({ pic, highlight = null, className = '' }: { pic: Pic; highlight?: BodyPart | null; className?: string }) {
  if (pic === 'family') return <FamilyScene className={className} />;
  if (FAMILY.includes(pic)) return <FamilyPerson who={pic as FamilyMember} className={className} />;
  if (POSES.includes(pic)) return <Momo pose={pic as Pose} highlight={highlight} className={className} />;
  if (SCHOOL.includes(pic)) return <SchoolPic id={pic as SchoolPicId} className={className} />;
  if (WEATHER.includes(pic)) return <WeatherPic id={pic as WeatherPicId} className={className} />;
  if (FOOD.includes(pic)) return <FoodPic id={pic as FoodPicId} className={className} />;
  return <HomePic id={pic as HomePicId} className={className} />;
}
