import Navigation from '@/components/il/Navigation';
import ComparisonCalculator from '@/components/il/ComparisonCalculator';
import Footer from '@/components/shared/Footer';

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-20">
        <ComparisonCalculator />
      </div>
      <Footer blogHref={`/il/${locale}/blog`} />
    </main>
  );
}
