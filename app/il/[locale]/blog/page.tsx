import { getAllPosts } from '@/lib/blog';
import { markets } from '@/lib/markets';
import BlogListing from '@/components/blog/BlogListing';
import Navigation from '@/components/il/Navigation';
import Footer from '@/components/shared/Footer';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ locale: string }>;
}

const BLOG_TITLES: Record<string, string> = {
  he: 'בלוג - DelivApp',
  en: 'Blog - DelivApp',
  ru: 'Блог - DelivApp',
};

const BLOG_DESCRIPTIONS: Record<string, string> = {
  he: 'תובנות, מקרי בוחן ועדכוני מוצר מ-DelivApp.',
  en: 'Insights, case studies, and product updates from DelivApp.',
  ru: 'Аналитика, кейсы и обновления продукта от DelivApp.',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = markets.il.locales.includes(locale as typeof markets.il.locales[number]) ? locale : markets.il.defaultLocale;
  return {
    title: BLOG_TITLES[validLocale] || BLOG_TITLES.en,
    description: BLOG_DESCRIPTIONS[validLocale] || BLOG_DESCRIPTIONS.en,
  };
}

export default async function ILBlogPage({ params }: Props) {
  const { locale } = await params;
  const validLocale = markets.il.locales.includes(locale as typeof markets.il.locales[number]) ? locale : markets.il.defaultLocale;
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
