import Navigation from '@/components/il/Navigation';
import ComparisonCalculator from '@/components/il/ComparisonCalculator';
import Footer from '@/components/shared/Footer';

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-20">
        <ComparisonCalculator />
      </div>
      <Footer />
    </main>
  );
}
