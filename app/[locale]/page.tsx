import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import LogoMarquee from '@/components/LogoMarquee';
import Features from '@/components/Features';
import Solutions from '@/components/Solutions';
import Testimonials from '@/components/Testimonials';
import CustomerApps from '@/components/CustomerApps';
import Opportunities from '@/components/Opportunities';
import CTA from '@/components/CTA';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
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
      <Footer />
    </main>
  );
}
