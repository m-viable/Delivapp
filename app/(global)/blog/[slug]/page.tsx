import { getPost, getAllSlugs } from '@/lib/blog';
import BlogPostLayout from '@/components/blog/BlogPostLayout';
import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug, 'global', 'en');
  if (!post) return {};
  return {
    title: `${post.title} - DelivApp Blog`,
    description: post.description,
    robots: { index: true, follow: true },
  };
}

export default async function GlobalBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug, 'global', 'en');

  if (!post) notFound();

  return (
    <main className="min-h-screen">
      <GlobalNav />
      <div className="pt-24">
        <BlogPostLayout post={post} backHref="/blog" backLabel="Back to Blog" />
      </div>
      <Footer blogHref="/blog" />
    </main>
  );
}
