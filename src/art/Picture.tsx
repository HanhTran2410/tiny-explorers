import type { BodyPart, FamilyMember, Pic } from '../content';
import { FamilyPerson, FamilyScene } from './Family';
import { Momo } from './Momo';

const FAMILY: readonly string[] = ['mom', 'dad', 'grandma', 'grandpa', 'baby'] satisfies FamilyMember[];

/** Draws any lesson picture: the family scene, one family member, or Momo in a pose. */
export function Picture({ pic, highlight = null, className = '' }: { pic: Pic; highlight?: BodyPart | null; className?: string }) {
  if (pic === 'family') return <FamilyScene className={className} />;
  if (FAMILY.includes(pic)) return <FamilyPerson who={pic as FamilyMember} className={className} />;
  return <Momo pose={pic as Exclude<Pic, FamilyMember | 'family'>} highlight={highlight} className={className} />;
}
