import { getCollection, type CollectionEntry } from 'astro:content';
import { colours, fits } from '../data/catalog';
import { site } from '../data/site';
import type { Lang } from '../i18n/ui';

export type Product = CollectionEntry<'products'>;

/** Published products, in collection order. */
export async function getProducts(): Promise<Product[]> {
  const all = await getCollection('products', ({ data }) => data.published);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(value);
}

export function formatPrice(toman: number, lang: Lang): string {
  return `${formatNumber(toman, lang)} ${site.currency[lang]}`;
}

export function lowestPrice(product: Product): number {
  return Math.min(...product.data.options.map((o) => o.price));
}

export function hasPriceRange(product: Product): boolean {
  return new Set(product.data.options.map((o) => o.price)).size > 1;
}

export function colourOf(key: string) {
  const colour = colours[key];
  if (!colour) throw new Error(`Unknown colour "${key}". Add it to src/data/catalog.ts.`);
  return colour;
}

export function fitOf(key: string) {
  const fit = fits[key];
  if (!fit) throw new Error(`Unknown fit "${key}". Add it to src/data/catalog.ts.`);
  return fit;
}

/** The cut-out used for a product across the site: its first one. */
export function mainCut(product: Product) {
  return product.data.cuts[0]!;
}

/** Products that have a garment-only cut-out, so they can hang on the rail. */
export function hangable(products: Product[]): Product[] {
  return products.filter((product) => !mainCut(product).worn);
}

/** True when a piece of text is written in Persian letters (some names are, most are Latin). */
export const isPersian = (text: string) => /[\u0600-\u06FF]/.test(text);
