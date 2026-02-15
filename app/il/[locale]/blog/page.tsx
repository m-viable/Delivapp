import { getAllPosts } from '@/lib/blog';
import BlogListing from '@/components/blog/BlogListing';
import Navigation from '@/components/il/Navigation';
import Footer from '@/components/shared/Footer';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function ILBlogPage({ params }: Props) {
  const { locale } = await params;
  const validLocale = ['he', 'en', 'ru'].includes(locale) ? locale : 'he';
  const posts = await getAllPosts('il', validLocale);
  const basePath = `/il/${validLocale}/blog`;

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24">
        <BlogListing posts={posts} basePath={basePath} />
      </div>
      <Footer blogHref={basePath} />
    </main>
  );
}
