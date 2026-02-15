import Navigation from '@/components/il/Navigation';
import Hero from '@/components/il/Hero';
import Features from '@/components/il/Features';
import LogoMarquee from '@/components/shared/LogoMarquee';
import Solutions from '@/components/il/Solutions';
import Testimonials from '@/components/il/Testimonials';
import CustomerApps from '@/components/il/CustomerApps';
import Opportunities from '@/components/il/Opportunities';
import CTA from '@/components/il/CTA';
import ContactForm from '@/components/il/ContactForm';
import Footer from '@/components/shared/Footer';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <LogoMarquee />
      <Solutions />
      <Testimonials />
      <CustomerApps />
      <Opportunities />
      <CTA />
      <ContactForm />
      <Footer blogHref={`/il/${locale}/blog`} />
    </main>
  );
}
