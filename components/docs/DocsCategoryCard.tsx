import Link from 'next/link';
import type { DocCategory } from '@/lib/docs';

interface DocsCategoryCardProps {
  category: DocCategory;
  basePath: string;
}

const categoryIcons: Record<string, string> = {
  'getting-started': '🚀',
  'orders-delivery': '📦',
  'online-ordering': '🛒',
  'marketing-loyalty': '💎',
  'payments-pricing': '💳',
  integrations: '🔗',
  'customers-support': '👥',
  merchants: '🏪',
  'product-updates': '✨',
};

export default function DocsCategoryCard({
  category,
  basePath,
}: DocsCategoryCardProps) {
  const icon = categoryIcons[category.slug] || '📄';
  const topArticles = category.articles.slice(0, 3);

  return (
    <div className="rounded-2xl border border-cream-200 bg-cream-50 p-6 hover:shadow-md transition-shadow">
      <div className="text-2xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-dark-900 mb-1">{category.label}</h3>
      <p className="text-sm text-dark-500 mb-4">{category.description}</p>

      {topArticles.length > 0 && (
        <ul className="space-y-1.5 mb-4">
          {topArticles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`${basePath}/${article.slug}`}
                className="text-sm text-primary-600 hover:text-primary-700 hover:underline"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {category.articles.length > 3 && (
        <p className="text-xs text-dark-400">
          +{category.articles.length - 3} more article
          {category.articles.length - 3 !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
