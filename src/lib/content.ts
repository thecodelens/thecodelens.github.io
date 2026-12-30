import { getCollection, type CollectionEntry } from 'astro:content';
import { tracks, trackById, episodes } from '../data/tracks';
import { SITE } from '../site.config';

export type Lesson = CollectionEntry<'lessons'>;

export async function allLessons() {
  const ls = await getCollection('lessons');
  return ls.sort((a, b) => order(a) - order(b));
}
export function order(l: Lesson) {
  const t = trackById[l.data.track];
  const i = t ? t.outline.findIndex((o) => o.slug === l.data.slug) : -1;
  return (tracks.indexOf(t) * 1000) + (i < 0 ? 999 : i);
}
export const lessonUrl = (track: string, slug: string) => `/${track}/${slug}`;
export const abs = (p: string) => new URL(p, SITE.url).href;
export function episodeFor(track: string, slug: string) {
  return episodes.find((e) => e.track === track && e.slug === slug);
}
export async function writtenByTrack() {
  const ls = await allLessons();
  const map: Record<string, Lesson[]> = {};
  for (const l of ls) (map[l.data.track] ||= []).push(l);
  return map;
}
