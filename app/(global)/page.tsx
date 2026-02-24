import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import GlobalHero from '@/components/global/GlobalHero';
import TrustBar from '@/components/global/TrustBar';
import ProductSection from '@/components/global/ProductSection';
import WhoItsFor from '@/components/global/WhoItsFor';
import HowItWorks from '@/components/global/HowItWorks';
import BookCallForm from '@/components/global/BookCallForm';

export default function GlobalHome() {
  return (
    <main className="min-h-screen">
      <GlobalNav />

      <GlobalHero />

      <TrustBar />

      {/* Product 1: Online Ordering + Loyalty */}
      <ProductSection
        id="online-ordering"
        badge="Standalone Platform"
        title="Online Ordering & Loyalty"
        subtitle="A complete ordering platform your merchants use daily"
        description="A standalone white-labeled platform with web and mobile apps, back-office dashboard, menu management, and built-in loyalty. Your merchants get a full ordering system under your brand — with APIs available for deeper integration into your existing workflows."
        features={[
          'Branded web & mobile ordering apps with back-office',
          'Built-in loyalty with reward points & cashback',
          'Advanced menu with modifiers & add-ons',
          'Multi-location support',
          'Live order tracking for customers',
          'Integration APIs for POS & third-party systems',
        ]}
        imageSrc="/images/global/ordering-flow.png"
        imageAlt="White-label online ordering app showing menu, checkout, and loyalty features"
        ctaText="Book a Call"
        ctaHref="#contact"
        ctaStyle="primary"
        imagePosition="right"
        secondaryImage={{
          src: '/images/global/loyalty.png',
          alt: 'Loyalty program with reward points and multiple payment methods',
        }}
      />

      {/* Product 2: Delivery Management */}
      <ProductSection
        id="delivery-management"
        badge="Standalone Platform"
        title="Delivery Management"
        subtitle="A full delivery ops platform with dashboard, mobile apps, and automation"
        description="A standalone white-labeled platform for managing couriers, automating dispatch, and tracking deliveries in real time. Includes a web dashboard for dispatchers and a mobile app for couriers — all under your brand. APIs available for integration with your existing systems."
        features={[
          'Web dashboard + mobile courier app',
          'Automated dispatch with smart rules',
          'Real-time map view with courier tracking',
          'Multi-location dispatch management',
          'Route optimization & batching',
          'Integration APIs for POS & external systems',
        ]}
        imageSrc="/images/global/delivery-management.png"
        imageAlt="Delivery management dashboard showing dispatch map with courier tracking"
        ctaText="Start Free Trial"
        ctaHref="#contact"
        ctaStyle="coral"
        imagePosition="left"
        secondaryImage={{
          src: '/images/global/automated-dispatch.png',
          alt: 'Automated dispatch flow with order bundling and courier assignment',
        }}
      />

      {/* Product 3: Fleet Connect & Bidding */}
      <ProductSection
        id="fleet-connect"
        badge="API Product"
        title="External Fleet Connect & Bidding"
        subtitle="Aggregate third-party fleets via a single API"
        description="Connect your platform to multiple external delivery providers through one integration. Our bidding engine automatically finds the best available fleet based on price, ETA, and availability. Full API access for deep integration."
        features={[
          'Single API for multiple fleet providers',
          'Automated bidding & price comparison',
          'Hybrid delivery (own couriers + external)',
          'Webhook-based status updates',
          'Configurable dispatch rules',
          'Full REST API documentation',
        ]}
        imageSrc="/images/global/fleet-connect.png"
        imageAlt="Fleet connection showing internal couriers and external provider integration"
        ctaText="Talk to Us"
        ctaHref="#contact"
        ctaStyle="primary"
        imagePosition="right"
        secondaryCtaText="API Documentation"
        secondaryCtaHref="/developers/api"
      />

      <WhoItsFor />

      <HowItWorks />

      <BookCallForm />

      <Footer blogHref="/blog" />
    </main>
  );
}
