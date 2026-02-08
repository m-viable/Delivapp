import Navigation from '@/components/Navigation';
import FindDeliveryProvider from '@/components/FindDeliveryProvider';
import Footer from '@/components/Footer';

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
