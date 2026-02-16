import { getDocsByCategory, getDocsSearchIndex } from '@/lib/docs';
import DocsHomepage from '@/components/docs/DocsHomepage';
import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';

export const metadata = {
  title: 'Documentation - DelivApp',
  description:
    'Product guides, tutorials, and knowledge base for DelivApp.',
};

export default async function GlobalDocsPage() {
  const categories = await getDocsByCategory('en');
  const searchIndex = await getDocsSearchIndex('en');

  return (
    <main className="min-h-screen">
      <GlobalNav />
      <div className="pt-24">
        <DocsHomepage
          categories={categories}
          searchIndex={searchIndex}
          basePath="/docs"
        />
      </div>
      <Footer blogHref="/blog" docsHref="/docs" />
    </main>
  );
}
