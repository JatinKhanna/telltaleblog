import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { site } from '../site.config';

export type Essay = CollectionEntry<'essays'>;
export type Note = CollectionEntry<'notes'>;

export interface PostSummary {
  kind: 'Essay' | 'Note';
  id: string;
  href: string;
  title: string;
  dek: string;
  date: Date;
  topic: string;
  minutes: number;
  thumbnail?: ImageMetadata;
}

/** Counts words in Markdown/MDX source, ignoring code, tags, link targets and footnote markers. */
export function countWords(body = ''): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\^[^\]]+\]:?/g, ' ')
    .replace(/[#>*_`~|-]/g, ' ');
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(body = ''): number {
  return Math.max(1, Math.round(countWords(body) / site.wordsPerMinute));
}

const published = ({ data }: { data: { draft: boolean } }) => !(import.meta.env.PROD && data.draft);

export async function getEssays(): Promise<Essay[]> {
  return (await getCollection('essays', published)).sort((a, b) => +b.data.date - +a.data.date);
}

export async function getNotes(): Promise<Note[]> {
  return (await getCollection('notes', published)).sort((a, b) => +b.data.date - +a.data.date);
}

/** Every published post, newest first. */
export async function getAllPosts(): Promise<PostSummary[]> {
  const [essays, notes] = await Promise.all([getEssays(), getNotes()]);
  const all: PostSummary[] = [
    ...essays.map((e) => ({
      kind: 'Essay' as const,
      id: e.id,
      href: `/essays/${e.id}/`,
      title: e.data.title,
      dek: e.data.dek,
      date: e.data.date,
      topic: e.data.topic,
      minutes: readingMinutes(e.body),
      thumbnail: e.data.thumbnail ?? e.data.cover,
    })),
    ...notes.map((n) => ({
      kind: 'Note' as const,
      id: n.id,
      href: `/notes/${n.id}/`,
      title: n.data.title,
      dek: n.data.dek,
      date: n.data.date,
      topic: n.data.topic,
      minutes: readingMinutes(n.body),
      thumbnail: n.data.thumbnail ?? n.data.image,
    })),
  ];
  return all.sort((a, b) => +b.date - +a.date);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
