import { getPost, getAllSlugs } from '@/lib/blog';
import { markets } from '@/lib/markets';
import BlogPostLayout from '@/components/blog/BlogPostLayout';
import Navigation from '@/components/il/Navigation';
import Footer from '@/components/shared/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return markets.il.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale = markets.il.locales.includes(locale as typeof markets.il.locales[number]) ? locale : markets.il.defaultLocale;
  const post = await getPost(slug, 'il', validLocale);
  if (!post) return {};
  return {
    title: `${post.title} - DelivApp Blog`,
    description: post.description,
    robots: { index: true, follow: true },
  };
}

export default async function ILBlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const validLocale = markets.il.locales.includes(locale as typeof markets.il.locales[number]) ? locale : markets.il.defaultLocale;
  const post = await getPost(slug, 'il', validLocale);

  if (!post) notFound();

  const basePath = `/il/${validLocale}/blog`;

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24">
        <BlogPostLayout post={post} backHref={basePath} />
      </div>
      <Footer blogHref={basePath} />
    </main>
  );
}
