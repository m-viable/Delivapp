import { getAllPosts } from '@/lib/blog';
import BlogListing from '@/components/blog/BlogListing';
import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';

export const metadata = {
  title: 'Blog - DelivApp',
  description: 'Insights, case studies, and product updates from DelivApp.',
};

export default async function GlobalBlogPage() {
  const posts = await getAllPosts('global', 'en');

  return (
    <main className="min-h-screen">
      <GlobalNav />
      <div className="pt-24">
        <BlogListing posts={posts} basePath="/blog" />
      </div>
      <Footer blogHref="/blog" />
    </main>
  );
}
