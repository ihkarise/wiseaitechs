import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import site from '../data/site.json';
import youtube from '../data/youtube/latest.json';

export type Network = 'youtube' | 'instagram' | 'facebook';
export interface Post { network: Network; kind: string; text: string; link: string; image?: ImageMetadata; length?: string }

const images = (files: Record<string, { default: ImageMetadata }>) =>
  new Map(Object.entries(files).map(([path, file]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), file.default]));
const thumbs = images(import.meta.glob<{ default: ImageMetadata }>('../data/youtube/*.jpg', { eager: true }));
const pictures = images(import.meta.glob<{ default: ImageMetadata }>('../content/social/*.{webp,png,jpg,jpeg,WEBP,PNG,JPG,JPEG}', { eager: true }));

export const PROFILE: Record<Network, { name: string; url: string; handle: string }> = {
  youtube: { name: 'YouTube', url: site.brand.social.youtube, handle: '@WiseAitechForMedicos' },
  instagram: { name: 'Instagram', url: site.brand.social.instagram, handle: '@wiseaitechs' },
  facebook: { name: 'Facebook', url: site.brand.social.facebook, handle: 'Wiseaitechs' },
};

const fromYoutube = (kind: string) => (v: { id: string; title: string; length: string }): Post => ({
  network: 'youtube', kind, text: v.title, length: v.length, link: `https://www.youtube.com/watch?v=${v.id}`, image: thumbs.get(v.id),
});
export const lives = youtube.lives.map(fromYoutube('Latest live'));
export const videos = youtube.videos.map(fromYoutube('Latest video'));

/** Posts added by hand, newest first. */
export async function getPosts(network: 'instagram' | 'facebook'): Promise<Post[]> {
  const list = await getCollection('social', (p) => p.data.show && p.data.network === network);
  return list
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id))
    .map((p) => ({ network, kind: 'Latest post', text: p.data.text, link: p.data.link, image: pictures.get(p.id) }));
}
