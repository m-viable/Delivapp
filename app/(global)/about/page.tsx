import type { Metadata } from 'next';
import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import AboutContent from '@/components/global/AboutContent';

export const metadata: Metadata = {
  title: 'About DelivApp — Born in a Restaurant, Built for Scale',
  description:
    'DelivApp was founded in 2014 by restaurant operators who discovered delivery tech was broken. Today we power online ordering, delivery management, and fleet connections for 2,600+ locations worldwide.',
  openGraph: {
    title: 'About DelivApp — Born in a Restaurant, Built for Scale',
    description:
      'DelivApp was founded in 2014 by restaurant operators who discovered delivery tech was broken. Today we power online ordering, delivery management, and fleet connections for 2,600+ locations worldwide.',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <AboutContent />
      <Footer blogHref="/blog" />
    </main>
  );
}
