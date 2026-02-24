import Navigation from '@/components/il/Navigation';
import Hero from '@/components/il/Hero';
import LogoMarquee from '@/components/shared/LogoMarquee';
import Features from '@/components/il/Features';
import HowItWorks from '@/components/il/HowItWorks';
import Solutions from '@/components/il/Solutions';
import Testimonials from '@/components/il/Testimonials';
import CustomerApps from '@/components/il/CustomerApps';
import CTA from '@/components/il/CTA';
import Opportunities from '@/components/il/Opportunities';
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
      <LogoMarquee />
      <Features />
      <HowItWorks />
      <Solutions />
      <Testimonials />
      <CustomerApps />
      <CTA />
      <Opportunities />
      <ContactForm />
      <Footer blogHref={`/il/${locale}/blog`} docsHref={`/il/${locale}/docs`} />
    </main>
  );
}
