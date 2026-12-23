import community from '../data/wrapped/community.json';
import membersFile from '../data/wrapped/members.json';

export interface WrappedMember {
  slug: string;
  name: string;
  place: string;
  skill: string;
  title: string;
  why: string;
  made: string[];
  goal: string;
  moment: string;
  lives: string[];
}

export async function loadMembers(): Promise<WrappedMember[]> {
  const real = membersFile as WrappedMember[];
  if (real.length) return [...real].sort((a, b) => a.name.localeCompare(b.name));
  if (import.meta.env.DEV) {
    const sample = await import('../data/wrapped/members.sample.json');
    return [...(sample.default as WrappedMember[])].sort((a, b) => a.name.localeCompare(b.name));
  }
  return [];
}

export function confirmedSessions() {
  return community.timeline.filter((item) => item.confirmed);
}

export { community };
