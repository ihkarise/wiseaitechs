import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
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
  draft?: boolean;
  fromDraft?: boolean;
}

interface DraftMember extends WrappedMember {
  permission?: boolean;
}

function sortMembers(members: WrappedMember[]) {
  return [...members].sort((a, b) => a.name.localeCompare(b.name));
}

function readDrafts(): WrappedMember[] {
  const file = resolve('private/members.draft.json');
  if (!existsSync(file)) return [];
  const drafts = JSON.parse(readFileSync(file, 'utf8')) as DraftMember[];
  return drafts.map(({ permission: _permission, ...member }) => ({ ...member, draft: true }));
}

export async function loadMembers(): Promise<WrappedMember[]> {
  const published = membersFile as WrappedMember[];
  if (import.meta.env.DEV) {
    const drafts = readDrafts();
    if (drafts.length) {
      const publishedSlugs = new Set(published.map((member) => member.slug));
      const review = [
        ...published.map((member) => ({ ...member, draft: false })),
        ...drafts.filter((member) => !publishedSlugs.has(member.slug)),
      ];
      return sortMembers(review);
    }
    if (!published.length) {
      const sample = await import('../data/wrapped/members.sample.json');
      return sortMembers(sample.default as WrappedMember[]);
    }
  }
  return sortMembers(published);
}

export function confirmedSessions() {
  return community.timeline.filter((item) => item.confirmed);
}

export { community };
