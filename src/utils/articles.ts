import { getCollection, type CollectionEntry } from 'astro:content';
import {
  AUTHORS,
  DESKS,
  FOUNDERS,
  type AuthorInfo,
  type DeskInfo,
  type FounderInfo,
  type Lang,
} from '../data/site';

export type ArticleEntry = CollectionEntry<'articles'>;

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

const URDU_MONTHS = [
  'جنوری',
  'فروری',
  'مارچ',
  'اپریل',
  'مئی',
  'جون',
  'جولائی',
  'اگست',
  'ستمبر',
  'اکتوبر',
  'نومبر',
  'دسمبر',
] as const;

export function getArticleSlug(entry: ArticleEntry): string {
  return entry.id.replace(/^en\//, '').replace(/\.(md|mdx)$/, '');
}

export async function getArticlesByLang(lang: Lang): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles');
  return entries
    .filter((entry) => entry.data.lang === lang)
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getSortedArticles(): Promise<ArticleEntry[]> {
  return getArticlesByLang('ur');
}

export function getAuthorBySlug(slug: string): AuthorInfo | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}

export function getFounderBySlug(slug: string): FounderInfo | undefined {
  return FOUNDERS.find((founder) => founder.slug === slug);
}

export function getDeskBySlug(slug: string): DeskInfo | undefined {
  return DESKS.find((desk) => desk.slug === slug);
}

export function toUrduDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)] ?? digit);
}

/**
 * Formats a Date into clean Urdu editorial date in PKT (e.g., "27 نومبر 2026").
 */
export function formatUrduDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);

  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  const monthIdx = Number(parts.find((p) => p.type === 'month')?.value ?? '1') - 1;
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  const monthUr = URDU_MONTHS[monthIdx] ?? URDU_MONTHS[0];

  return `${day} ${monthUr} ${year}`;
}

/**
 * Formats a Date into clean English editorial date in PKT (e.g., "27 November 2026").
 */
export function formatEnglishDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Formats a Date into 24-hour PKT clock string (e.g., "18:30 PKT").
 */
export function formatUrduTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';

  return `${hour}:${minute} PKT`;
}

/**
 * Formats a Date into 24-hour PKT clock string for English editions (e.g., "18:30 PKT").
 */
export function formatEnglishTime(date: Date): string {
  return formatUrduTime(date);
}
