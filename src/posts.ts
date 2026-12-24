import { getCollection } from 'astro:content';
export const getPosts = async () =>
  (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
