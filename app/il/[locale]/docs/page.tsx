import { getDocsByCategory, getDocsSearchIndex, getDocsLocale } from '@/lib/docs';
import { markets } from '@/lib/markets';
import DocsHomepage from '@/components/docs/DocsHomepage';
import Navigation from '@/components/il/Navigation';
import Footer from '@/components/shared/Footer';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ locale: string }>;
}

const DOCS_TITLES: Record<string, string> = {
  he: 'מרכז הידע - DelivApp',
  en: 'Documentation - DelivApp',
  ru: 'Документация - DelivApp',
};

const DOCS_DESCRIPTIONS: Record<string, string> = {
  he: 'מדריכים, הדרכות ומאגר ידע לשימוש ב-DelivApp.',
  en: 'Product guides, tutorials, and knowledge base for DelivApp.',
  ru: 'Руководства, инструкции и база знаний DelivApp.',
};

const DOCS_SUBTITLES: Record<string, string> = {
  he: 'מצאו מדריכים והדרכות שיעזרו לכם להפיק את המרב מ-DelivApp.',
  en: 'Find guides and tutorials to help you get the most out of DelivApp.',
  ru: 'Руководства и инструкции для максимально эффективного использования DelivApp.',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = markets.il.locales.includes(
    locale as (typeof markets.il.locales)[number]
  )
    ? locale
    : markets.il.defaultLocale;
  return {
    title: DOCS_TITLES[validLocale] || DOCS_TITLES.en,
    description: DOCS_DESCRIPTIONS[validLocale] || DOCS_DESCRIPTIONS.en,
  };
}

export default async function ILDocsPage({ params }: Props) {
  const { locale } = await params;
  const validLocale = markets.il.locales.includes(
    locale as (typeof markets.il.locales)[number]
  )
    ? locale
    : markets.il.defaultLocale;

  const docsLocale = getDocsLocale('il', validLocale);
  const categories = await getDocsByCategory(docsLocale);
  const searchIndex = await getDocsSearchIndex(docsLocale);
  const basePath = `/il/${validLocale}/docs`;

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24">
        <DocsHomepage
          categories={categories}
          searchIndex={searchIndex}
          basePath={basePath}
          title={validLocale === 'he' ? 'מרכז הידע' : validLocale === 'ru' ? 'Документация' : 'Documentation'}
          subtitle={DOCS_SUBTITLES[validLocale] || DOCS_SUBTITLES.en}
        />
      </div>
      <Footer blogHref={`/il/${validLocale}/blog`} docsHref={`/il/${validLocale}/docs`} />
    </main>
  );
}
