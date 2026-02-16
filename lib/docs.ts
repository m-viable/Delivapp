import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

type DocsLocale = 'he' | 'en' | 'ru';

/** Category metadata keyed by slug, with locale-specific labels and descriptions */
const CATEGORY_META: Record<
  string,
  Record<DocsLocale, { label: string; description: string }>
> = {
  'getting-started': {
    en: { label: 'Getting Started', description: 'Account setup, general settings, user management, and creating businesses' },
    he: { label: 'תחילת עבודה', description: 'הגדרת חשבון, הגדרות כלליות, ניהול משתמשים ויצירת עסקים' },
    ru: { label: 'Начало работы', description: 'Настройка аккаунта, общие настройки, управление пользователями и создание бизнесов' },
  },
  'orders-delivery': {
    en: { label: 'Orders & Delivery', description: 'Order management, dispatch, control centers, shifts, regions, courier app, and tracking' },
    he: { label: 'הזמנות ומשלוחים', description: 'ניהול הזמנות, שיגור, מרכזי בקרה, משמרות, אזורים, אפליקציית שליחים ומעקב' },
    ru: { label: 'Заказы и доставка', description: 'Управление заказами, диспетчеризация, центры управления, смены, зоны, приложение курьера и отслеживание' },
  },
  'online-ordering': {
    en: { label: 'Online Ordering', description: 'Marketplace builder, menus, app configuration, kiosk, deep links, and pre-orders' },
    he: { label: 'הזמנות אונליין', description: 'בניית מרקטפלייס, תפריטים, הגדרת אפליקציה, קיוסק, דיפ לינקים והזמנות מראש' },
    ru: { label: 'Онлайн-заказы', description: 'Конструктор маркетплейса, меню, настройка приложения, киоск, диплинки и предзаказы' },
  },
  'marketing-loyalty': {
    en: { label: 'Marketing & Loyalty', description: 'Loyalty program, cashback, campaigns, gift cards, referrals, and discounts' },
    he: { label: 'שיווק ונאמנות', description: 'תוכנית נאמנות, קאשבק, קמפיינים, גיפט קארד, הפניות והנחות' },
    ru: { label: 'Маркетинг и лояльность', description: 'Программа лояльности, кешбэк, кампании, подарочные карты, рефералы и скидки' },
  },
  'payments-pricing': {
    en: { label: 'Payments & Pricing', description: 'Payment settings, delivery pricing, service fees, courier compensation, and reconciliation' },
    he: { label: 'תשלומים ותמחור', description: 'הגדרות תשלום, תמחור משלוחים, עמלות שירות, תגמול שליחים והתחשבנות' },
    ru: { label: 'Платежи и ценообразование', description: 'Настройки оплаты, ценообразование доставки, сервисные сборы, компенсация курьерам и сверка' },
  },
  integrations: {
    en: { label: 'Integrations', description: 'External fleets, POS integrations, Telegram, API access, and retail connections' },
    he: { label: 'אינטגרציות', description: 'צי חיצוני, אינטגרציות POS, טלגרם, גישת API וחיבורי ריטייל' },
    ru: { label: 'Интеграции', description: 'Внешние флоты, POS-интеграции, Telegram, доступ к API и розничные подключения' },
  },
  'customers-support': {
    en: { label: 'Customers & Support', description: 'Customer CRM, wallet and vouchers, reviews, sales tracking, and support chat' },
    he: { label: 'לקוחות ותמיכה', description: 'CRM לקוחות, ארנק ושוברים, ביקורות, מעקב מכירות וצ\'אט תמיכה' },
    ru: { label: 'Клиенты и поддержка', description: 'CRM клиентов, кошелёк и ваучеры, отзывы, отслеживание продаж и чат поддержки' },
  },
  merchants: {
    en: { label: 'For Merchants', description: 'Business app guides, menu management, orders, printers, and delivery zones' },
    he: { label: 'לבעלי עסקים', description: 'מדריכי אפליקציית העסק, ניהול תפריטים, הזמנות, מדפסות ואזורי משלוח' },
    ru: { label: 'Для бизнесов', description: 'Руководства по бизнес-приложению, управление меню, заказы, принтеры и зоны доставки' },
  },
  'product-updates': {
    en: { label: 'Product Updates', description: 'Quarterly updates and changelog' },
    he: { label: 'עדכוני מוצר', description: 'עדכונים רבעוניים ויומן שינויים' },
    ru: { label: 'Обновления продукта', description: 'Квартальные обновления и журнал изменений' },
  },
};

/** Helper to get category meta for a specific locale, falling back to English */
function getCategoryMetaForLocale(
  catSlug: string,
  locale: DocsLocale
): { label: string; description: string } {
  const meta = CATEGORY_META[catSlug];
  if (!meta) return { label: catSlug, description: '' };
  return meta[locale] || meta.en;
}

/** Display order for categories */
const CATEGORY_ORDER = Object.keys(CATEGORY_META);

export interface DocArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  tags: readonly string[];
  lastUpdated: string;
  sortOrder: number;
  relatedSlugs: readonly string[];
  /** Markdoc AST node. null for listing views, populated for single article views. */
  content: unknown;
}

export interface DocCategory {
  slug: string;
  label: string;
  description: string;
  articles: DocArticle[];
}

export interface DocsSearchEntry {
  slug: string;
  title: string;
  description: string;
  tags: readonly string[];
  category: string;
  categoryLabel: string;
}

/**
 * Get all non-draft docs that have a title in the requested locale,
 * sorted by sortOrder (ascending).
 * Wrapped with React cache() to deduplicate calls within a single render pass.
 */
export const getAllDocs = cache(async function getAllDocs(locale: DocsLocale): Promise<DocArticle[]> {
  const slugs = await reader.collections.docs.list();

  const docs = await Promise.all(
    slugs.map(async (slug) => {
      try {
        const doc = await reader.collections.docs.read(slug);
        if (!doc || doc.draft) return null;

        const title = doc[`title_${locale}`] as string;
        if (!title) return null;

        return {
          slug,
          title,
          description: (doc[`description_${locale}`] as string) || '',
          category: doc.category as string,
          subcategory: doc.subcategory || '',
          tags: doc.tags || [],
          lastUpdated: doc.lastUpdated || '',
          sortOrder: doc.sortOrder ?? 0,
          relatedSlugs: doc.relatedSlugs || [],
          content: null,
        } as DocArticle;
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error(`[docs] Failed to read doc "${slug}":`, error);
        }
        return null;
      }
    })
  );

  return docs
    .filter((d): d is DocArticle => d !== null)
    .sort((a, b) => a.sortOrder - b.sortOrder);
});

/**
 * Get all docs grouped by category, maintaining category display order.
 * Only returns categories that have at least one article.
 * Wrapped with React cache() to deduplicate calls within a single render pass.
 */
export const getDocsByCategory = cache(async function getDocsByCategory(
  locale: DocsLocale
): Promise<DocCategory[]> {
  const allDocs = await getAllDocs(locale);

  const grouped = new Map<string, DocArticle[]>();
  for (const doc of allDocs) {
    const existing = grouped.get(doc.category) || [];
    existing.push(doc);
    grouped.set(doc.category, existing);
  }

  return CATEGORY_ORDER.filter((catSlug) => grouped.has(catSlug)).map(
    (catSlug) => {
      const meta = getCategoryMetaForLocale(catSlug, locale);
      return {
        slug: catSlug,
        label: meta.label,
        description: meta.description,
        articles: grouped.get(catSlug) || [],
      };
    }
  );
});

/**
 * Get a single doc article with full Markdoc content.
 */
export async function getDoc(
  slug: string,
  locale: DocsLocale
): Promise<DocArticle | null> {
  try {
    const doc = await reader.collections.docs.read(slug);
    if (!doc) return null;

    const title = doc[`title_${locale}`] as string;
    if (!title) return null;

    const contentField = doc[`content_${locale}`];
    const content =
      typeof contentField === 'function' ? await contentField() : contentField;

    return {
      slug,
      title,
      description: (doc[`description_${locale}`] as string) || '',
      category: doc.category as string,
      subcategory: doc.subcategory || '',
      tags: doc.tags || [],
      lastUpdated: doc.lastUpdated || '',
      sortOrder: doc.sortOrder ?? 0,
      relatedSlugs: doc.relatedSlugs || [],
      content,
    };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`[docs] Failed to read doc "${slug}":`, error);
    }
    return null;
  }
}

/**
 * Get all doc slugs (for generateStaticParams).
 */
export async function getAllDocSlugs(): Promise<string[]> {
  return reader.collections.docs.list();
}

/**
 * Get a lightweight search index for client-side filtering.
 * Wrapped with React cache() to deduplicate calls within a single render pass.
 */
export const getDocsSearchIndex = cache(async function getDocsSearchIndex(
  locale: DocsLocale
): Promise<DocsSearchEntry[]> {
  const allDocs = await getAllDocs(locale);

  return allDocs.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    tags: doc.tags,
    category: doc.category,
    categoryLabel: getCategoryMetaForLocale(doc.category, locale).label,
  }));
});

/**
 * Get category metadata by slug and locale.
 */
export function getCategoryMeta(
  categorySlug: string,
  locale: DocsLocale = 'en'
): { label: string; description: string } | null {
  if (!CATEGORY_META[categorySlug]) return null;
  return getCategoryMetaForLocale(categorySlug, locale);
}

/**
 * Get the locale to use for docs based on market.
 * Global site uses 'en', IL uses the locale directly.
 */
export function getDocsLocale(
  market: 'global' | 'il',
  locale: string
): DocsLocale {
  if (market === 'global') return 'en';
  return locale as DocsLocale;
}
