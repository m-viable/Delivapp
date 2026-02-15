import Navigation from '@/components/il/Navigation';
import FindDeliveryProvider from '@/components/il/FindDeliveryProvider';
import Footer from '@/components/shared/Footer';

export default function FindProviderPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-20">
        <FindDeliveryProvider />
      </div>
      <Footer />
    </main>
  );
}
