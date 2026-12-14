import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// Ноорог (draft: true) нийтлэлүүд зөвхөн өөрийн компьютер дээр харагдана.
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const MONTHS = ['1-р сар', '2-р сар', '3-р сар', '4-р сар', '5-р сар', '6-р сар',
  '7-р сар', '8-р сар', '9-р сар', '10-р сар', '11-р сар', '12-р сар'];

export function formatDate(d: Date): string {
  return `${d.getFullYear()} оны ${MONTHS[d.getMonth()]}ын ${d.getDate()}`;
}

export function shortDate(d: Date): string {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

// Нийтлэл бүр өнгөтэй: эхний сэдвээр нь (байхгүй бол нэрээр нь) тогтмол өнгө сонгоно.
export function colorIndex(key: string): number {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return h % 6;
}

export function postColor(p: Post): string {
  return `c${colorIndex(p.data.tags[0] ?? p.id)}`;
}
