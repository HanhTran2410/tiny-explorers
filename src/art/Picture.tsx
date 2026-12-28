import type { BodyPart, FamilyMember, HomePicId, Pic, Pose } from '../content';
import { FamilyPerson, FamilyScene } from './Family';
import { HomePic } from './Home';
import { Momo } from './Momo';

const FAMILY: readonly string[] = ['mom', 'dad', 'grandma', 'grandpa', 'baby'] satisfies FamilyMember[];
const POSES: readonly string[] = [
  'stand', 'wave', 'clap', 'jump', 'happy', 'see', 'hear', 'smell', 'eat', 'sad', 'angry', 'sleepy',
] satisfies Pose[];

/** Draws any lesson picture: Momo in a pose, the family scene, one family member, or a thing at home. */
export function Picture({ pic, highlight = null, className = '' }: { pic: Pic; highlight?: BodyPart | null; className?: string }) {
  if (pic === 'family') return <FamilyScene className={className} />;
  if (FAMILY.includes(pic)) return <FamilyPerson who={pic as FamilyMember} className={className} />;
  if (POSES.includes(pic)) return <Momo pose={pic as Pose} highlight={highlight} className={className} />;
  return <HomePic id={pic as HomePicId} className={className} />;
}
