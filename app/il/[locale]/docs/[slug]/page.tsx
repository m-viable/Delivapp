import {
  getDoc,
  getDocsByCategory,
  getAllDocSlugs,
  getAllDocs,
  getDocsLocale,
  getDocsSearchIndex,
} from '@/lib/docs';
import { markets } from '@/lib/markets';
import DocsArticleLayout from '@/components/docs/DocsArticleLayout';
import { extractHeadings } from '@/components/docs/DocsContent';
import Navigation from '@/components/il/Navigation';
import Footer from '@/components/shared/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllDocSlugs();
  return markets.il.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale = markets.il.locales.includes(
    locale as (typeof markets.il.locales)[number]
  )
    ? locale
    : markets.il.defaultLocale;

  const docsLocale = getDocsLocale('il', validLocale);
  const doc = await getDoc(slug, docsLocale);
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

export default async function ILDocsArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const validLocale = markets.il.locales.includes(
    locale as (typeof markets.il.locales)[number]
  )
    ? locale
    : markets.il.defaultLocale;

  const docsLocale = getDocsLocale('il', validLocale);
  const doc = await getDoc(slug, docsLocale);

  if (!doc) notFound();

  const categories = await getDocsByCategory(docsLocale);
  const basePath = `/il/${validLocale}/docs`;

  // Resolve related articles
  const allDocs = await getAllDocs(docsLocale);
  const relatedArticles = doc.relatedSlugs
    .map((relSlug) => allDocs.find((d) => d.slug === relSlug))
    .filter((d): d is NonNullable<typeof d> => d != null);

  const headings = extractHeadings(doc.content);
  const searchIndex = await getDocsSearchIndex(docsLocale);

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24">
        <DocsArticleLayout
          article={doc}
          categories={categories}
          basePath={basePath}
          headings={headings}
          searchIndex={searchIndex}
          relatedArticles={relatedArticles}
        />
      </div>
      <Footer blogHref={`/il/${validLocale}/blog`} docsHref={`/il/${validLocale}/docs`} />
    </main>
  );
}
