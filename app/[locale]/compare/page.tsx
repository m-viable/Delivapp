import Navigation from '@/components/Navigation';
import ComparisonCalculator from '@/components/ComparisonCalculator';
import Footer from '@/components/Footer';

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
