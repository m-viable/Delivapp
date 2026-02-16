import {
  getDoc,
  getDocsByCategory,
  getAllDocSlugs,
  getAllDocs,
  getDocsSearchIndex,
} from '@/lib/docs';
import DocsArticleLayout from '@/components/docs/DocsArticleLayout';
import { extractHeadings } from '@/components/docs/DocsContent';
import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllDocSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDoc(slug, 'en');
  if (!doc) {
    return {
      title: 'Article Not Found - DelivApp Docs',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${doc.title} - DelivApp Docs`,
    description: doc.description,
    robots: { index: true, follow: true },
  };
}

export default async function GlobalDocsArticlePage({ params }: Props) {
  const { slug } = await params;
  const doc = await getDoc(slug, 'en');

  if (!doc) notFound();

  const categories = await getDocsByCategory('en');

  // Resolve related articles
  const allDocs = await getAllDocs('en');
  const relatedArticles = doc.relatedSlugs
    .map((relSlug) => allDocs.find((d) => d.slug === relSlug))
    .filter((d): d is NonNullable<typeof d> => d != null);

  const headings = extractHeadings(doc.content);
  const searchIndex = await getDocsSearchIndex('en');

  return (
    <main className="min-h-screen">
      <GlobalNav />
      <div className="pt-24">
        <DocsArticleLayout
          article={doc}
          categories={categories}
          basePath="/docs"
          headings={headings}
          searchIndex={searchIndex}
          relatedArticles={relatedArticles}
        />
      </div>
      <Footer blogHref="/blog" docsHref="/docs" />
    </main>
  );
}
