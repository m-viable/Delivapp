import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import SolutionPageLayout from '@/components/global/SolutionPageLayout';

export const metadata = {
  title: 'For Marketplaces - DelivApp',
  description: 'Power your local or franchise food delivery marketplace with white-label ordering, delivery management, and fleet integration.',
};

export default function MarketplacesPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <SolutionPageLayout
        badge="For Marketplaces"
        title="Power your food delivery marketplace"
        subtitle="Everything you need to run a multi-vendor ordering and delivery platform."
        description="Whether you're launching a local food delivery marketplace or scaling a franchise marketplace across cities, DelivApp gives you the full technology stack — ordering, delivery, fleet management — all under your brand. Work with us directly or through a technology partner."
        heroImage="/images/global/delivery-management.png"
        heroImageAlt="Marketplace delivery management with multi-vendor support"
        useCases={[
          {
            title: 'Local Food Marketplace',
            description: 'Launch a city-level delivery marketplace. List local restaurants, manage delivery zones, and handle the full order-to-delivery flow.',
          },
          {
            title: 'Franchise Marketplace',
            description: 'A single brand expanding via franchising — each franchisee gets their own store on your marketplace with centralized brand and menu control.',
          },
          {
            title: 'Ghost Kitchen Platform',
            description: 'Manage multiple virtual brands from one or more kitchen locations. Each brand gets its own storefront, shared delivery infrastructure.',
          },
          {
            title: 'Corporate Catering Marketplace',
            description: 'Curate restaurants for corporate ordering. Manage group orders, scheduled deliveries, and corporate billing.',
          },
          {
            title: 'Grocery & Convenience',
            description: 'Expand beyond restaurants. The same ordering and delivery infrastructure works for grocery, pharmacy, and convenience stores.',
          },
          {
            title: 'Multi-City Expansion',
            description: 'Launch in one city, expand to many. Multi-region support with localized delivery zones, fleet providers, and pricing per market.',
          },
        ]}
        productFit={[
          {
            name: 'Online Ordering & Loyalty',
            description: 'A marketplace storefront where customers browse restaurants, build orders, and earn loyalty points. Full white-label with your branding.',
            features: [
              'Multi-vendor restaurant discovery',
              'Branded web & mobile ordering',
              'Loyalty programs per merchant or platform-wide',
              'Advanced menu management',
              'Live order tracking',
              'Multiple payment methods',
            ],
            ctaText: 'Book a Call',
            ctaHref: '/#contact',
          },
          {
            name: 'Delivery Management',
            description: 'Manage your marketplace delivery fleet. Automated dispatch, real-time tracking, courier apps — everything to run delivery operations.',
            features: [
              'Automated dispatch across zones',
              'Real-time map with courier tracking',
              'Courier mobile app',
              'Multi-zone delivery management',
              'Route optimization & batching',
              'Delivery analytics & reporting',
            ],
            ctaText: 'Start Free Trial',
            ctaHref: '/#contact',
          },
          {
            name: 'Fleet Connect & Bidding API',
            description: 'Don\'t have your own fleet? Connect to third-party delivery providers. Or use a hybrid model — your couriers first, external fleets as backup.',
            features: [
              'Multiple fleet provider connections',
              'Automated bidding for best price/ETA',
              'Hybrid delivery model',
              'Configurable fallback rules',
              'Real-time status via webhooks',
              'Full API documentation',
            ],
            ctaText: 'View API Docs',
            ctaHref: '/developers/api',
          },
        ]}
        ctaTitle="Launch your marketplace"
        ctaDescription="Tell us about your marketplace vision — local, franchise, or multi-city. We'll show you how to get to market fast."
      />
      <Footer blogHref="/blog" />
    </main>
  );
}
