import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import site from '../data/site.json';

export type Tool = CollectionEntry<'tools'>;

const files = import.meta.glob<{ default: ImageMetadata }>('../content/tools/*.{webp,png,jpg,jpeg,avif,WEBP,PNG,JPG,JPEG}', { eager: true });
const pictures = Object.entries(files).map(([path, file]) => ({ name: path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), image: file.default }));

/** The picture with the same name as the tool file. */
export const toolPicture = (tool: Tool) => pictures.find((p) => p.name === tool.id)?.image;
/** Extra pictures: wise-camera-1.jpg, wise-camera-2.jpg … */
export const toolScreens = (tool: Tool) =>
  pictures
    .filter((p) => p.name.startsWith(`${tool.id}-`) && /^\d+$/.test(p.name.slice(tool.id.length + 1)))
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
    .map((p) => p.image);

export const getTools = async () =>
  (await getCollection('tools', (t) => t.data.show)).sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));

/** A tool gets its own page once something is written about it. */
export const hasPage = (tool: Tool) => Boolean(tool.body?.trim());
export const toolUrl = (tool: Tool) => `/tools/${tool.id}/`;

export const OFFER = { free: 'Free', paid: 'Ask for price', custom: 'Made to order' } as const;
export const STATUS = { ready: '', testing: 'In testing', soon: 'Coming soon' } as const;

export const whatsapp = (text: string) => `https://wa.me/${site.forms.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** What the main button of a tool does. */
export function toolAction(tool: Tool): { href: string; label: string } {
  const { name, link, linkText, status, offer } = tool.data;
  if (link) return { href: link, label: linkText ?? 'Open tool' };
  if (status === 'soon') return { href: whatsapp(`Hi WiseAitechs, please tell me when ${name} is ready.`), label: 'Tell me when it’s ready' };
  if (status === 'testing') return { href: whatsapp(`Hi WiseAitechs, I'd like to know more about ${name}.`), label: 'Ask about it' };
  if (offer === 'paid') return { href: whatsapp(`Hi WiseAitechs, I'd like the price of ${name}.`), label: 'Ask the price' };
  return { href: whatsapp(`Hi WiseAitechs, I'd like ${name} for my clinic.`), label: 'Ask for it on WhatsApp' };
}
export const external = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});
