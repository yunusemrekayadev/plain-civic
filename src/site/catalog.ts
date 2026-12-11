import { getCollection } from 'astro:content';
import { pairTerms } from '../domain/taxonomy.ts';

export async function catalog() {
  return pairTerms(await getCollection('terms'));
}
