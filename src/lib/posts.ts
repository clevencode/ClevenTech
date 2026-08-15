import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../config";
import { postPath } from "./site";

export type Post = CollectionEntry<"blog">;

export async function getPosts(lang: Locale): Promise<Post[]> {
  const posts = await getCollection(
    "blog",
    ({ data }) => data.lang === lang && !data.draft,
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getRelated(post: Post, limit = 2): Promise<Post[]> {
  const posts = await getPosts(post.data.lang);
  const others = posts.filter((entry) => entry.id !== post.id);
  const tagged = others.filter((entry) =>
    entry.data.tags.some((tag) => post.data.tags.includes(tag)),
  );
  const rest = others.filter((entry) => !tagged.includes(entry));
  return [...tagged, ...rest].slice(0, limit);
}

export async function getTranslationHref(post: Post): Promise<string | undefined> {
  const all = await getCollection("blog");
  const other = all.find(
    (entry) =>
      entry.data.translationKey === post.data.translationKey &&
      entry.data.lang !== post.data.lang,
  );
  if (!other) return undefined;
  return postPath(other.data.lang, other.data.slug);
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}
