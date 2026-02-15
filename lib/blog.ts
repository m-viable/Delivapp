import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../keystatic.config';
import type { Market, ILLocale } from './markets';

const reader = createReader(process.cwd(), keystaticConfig);

type ContentSuffix = 'he' | 'en' | 'ru' | 'global_en';

function getContentSuffix(market: Market, locale: string): ContentSuffix {
  if (market === 'global') return 'global_en';
  return locale as ILLocale;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  date: string;
  heroImage: string;
  readingTimeMinutes: number;
  tags: readonly string[];
  category: string;
  /** Markdoc AST node from Keystatic. null for listing views, populated for single post views. */
  content: unknown;
}

export async function getAllPosts(
  market: Market,
  locale: string
): Promise<BlogPost[]> {
  const slugs = await reader.collections.posts.list();
  const suffix = getContentSuffix(market, locale);

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      try {
        const post = await reader.collections.posts.read(slug);
        if (!post || post.draft) return null;

        // Only show posts that have a title in the requested locale
        const title = post[`title_${suffix}`] as string;
        if (!title) return null;

        return {
          slug,
          title,
          description: (post[`description_${suffix}`] as string) || '',
          excerpt: (post[`excerpt_${suffix}`] as string) || '',
          author: post.author || '',
          authorAvatar: post.authorAvatar || '',
          date: post.date || '',
          heroImage: post.heroImage || '',
          readingTimeMinutes: post.readingTimeMinutes || 5,
          tags: post.tags || [],
          category: post.category as string,
          content: null,
        } as BlogPost;
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error(`[blog] Failed to read post "${slug}":`, error);
        }
        return null;
      }
    })
  );

  return posts
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPost(
  slug: string,
  market: Market,
  locale: string
): Promise<BlogPost | null> {
  try {
    const post = await reader.collections.posts.read(slug);
    if (!post) return null;

    const suffix = getContentSuffix(market, locale);

    // Only return the post if it has a title in the requested locale
    const title = post[`title_${suffix}`] as string;
    if (!title) return null;

    const contentField = post[`content_${suffix}`];
    const content =
      typeof contentField === 'function' ? await contentField() : contentField;

    return {
      slug,
      title,
      description: (post[`description_${suffix}`] as string) || '',
      excerpt: (post[`excerpt_${suffix}`] as string) || '',
      author: post.author || '',
      authorAvatar: post.authorAvatar || '',
      date: post.date || '',
      heroImage: post.heroImage || '',
      readingTimeMinutes: post.readingTimeMinutes || 5,
      tags: post.tags || [],
      category: post.category,
      content,
    };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`[blog] Failed to read post "${slug}":`, error);
    }
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  return reader.collections.posts.list();
}
