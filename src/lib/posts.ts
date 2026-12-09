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
  tags: string[];
  minutes: number;
  /** The opening of the post, for when there is no summary (dek). */
  excerpt: string;
  thumbnail?: ImageMetadata;
  /** The large image, for the featured post. */
  image?: ImageMetadata;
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

/** The first plain paragraph of a post, as text, cut to about `words` words. */
export function excerpt(body = '', words = 40): string {
  const paragraph =
    body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^(import |export |#|>|<|!\[|[-*+] |\d+\. |```|\|)/.test(p)) ?? '';
  const text = paragraph
    .replace(/\[\^[^\]]+\]/g, '') // footnote markers
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links and images: keep the text
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const all = text.split(' ');
  return all.length > words ? `${all.slice(0, words).join(' ')}…` : text;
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
      tags: e.data.tags,
      minutes: readingMinutes(e.body),
      excerpt: excerpt(e.body),
      thumbnail: e.data.thumbnail ?? e.data.cover,
      image: e.data.cover ?? e.data.thumbnail,
    })),
    ...notes.map((n) => ({
      kind: 'Note' as const,
      id: n.id,
      href: `/notes/${n.id}/`,
      title: n.data.title,
      dek: n.data.dek,
      date: n.data.date,
      tags: n.data.tags,
      minutes: readingMinutes(n.body),
      excerpt: excerpt(n.body),
      thumbnail: n.data.thumbnail ?? n.data.image,
      image: n.data.image ?? n.data.thumbnail,
    })),
  ];
  return all.sort((a, b) => +b.date - +a.date);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** Titles of posts still marked as drafts, newest first, for "Coming soon" on the home page. */
export async function getDraftTitles(): Promise<string[]> {
  const isDraft = ({ data }: { data: { draft: boolean } }) => data.draft;
  const [essays, notes] = await Promise.all([getCollection('essays', isDraft), getCollection('notes', isDraft)]);
  return [...essays, ...notes].sort((a, b) => +b.data.date - +a.data.date).map((p) => p.data.title);
}
