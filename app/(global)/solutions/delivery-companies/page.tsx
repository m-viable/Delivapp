import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import SolutionPageLayout from '@/components/global/SolutionPageLayout';

export const metadata = {
  title: 'For Delivery Companies - DelivApp',
  description: 'Fleet management, automated dispatch, and courier apps for delivery companies. Connect to platforms and marketplaces via Fleet API.',
};

export default function DeliveryCompaniesPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <SolutionPageLayout
        badge="For Delivery Companies"
        title="Manage your fleet. Get more orders."
        subtitle="Smart dispatch, courier apps, and connections to platforms that need delivery."
        description="Whether you manage your own fleet of couriers or want to connect to restaurants and marketplaces that need delivery services, DelivApp gives you the tools. Automated dispatch, real-time tracking, courier mobile apps, and our Fleet API to plug into other platforms."
        heroImage="/images/global/fleet-connect.png"
        heroImageAlt="Fleet management with internal couriers and external provider connections"
        useCases={[
          {
            title: 'Own Fleet Management',
            description: 'Manage your couriers with automated dispatch, real-time tracking, and performance analytics. Web dashboard for dispatchers, mobile app for couriers.',
          },
          {
            title: 'Connect to Platforms',
            description: 'Get delivery requests from restaurants, marketplaces, and tech platforms that use DelivApp. Expand your order volume through our network.',
          },
          {
            title: 'Hybrid Model',
            description: 'Use your own fleet as priority, automatically overflow to external providers when your couriers are busy. Best of both worlds.',
          },
          {
            title: 'Multi-Client Fleet',
            description: 'Serve multiple restaurants or chains from one fleet. Automated dispatch routes orders to the nearest available courier across all your clients.',
          },
          {
            title: 'Last-Mile Logistics',
            description: 'Not just food — use the same dispatch and courier infrastructure for pharmacy, grocery, parcels, or any last-mile delivery.',
          },
          {
            title: 'Fleet-as-a-Service',
            description: 'Offer your fleet as a delivery service to other businesses. Our API makes it easy for platforms to send you orders programmatically.',
          },
        ]}
        productFit={[
          {
            name: 'Delivery Management',
            description: 'Your core operations platform. Automated dispatch, real-time map, courier management, and analytics.',
            features: [
              'Automated smart dispatch',
              'Real-time courier tracking on map',
              'Courier mobile app (iOS & Android)',
              'Route optimization & order batching',
              'Delivery performance analytics',
              'Multi-zone management',
            ],
            ctaText: 'Start Free Trial',
            ctaHref: '/#contact',
          },
          {
            name: 'Fleet Connect & Bidding API',
            description: 'Connect your fleet to platforms that need delivery. Receive orders, provide quotes, and update delivery status — all via API.',
            features: [
              'Receive delivery requests via API',
              'Provide real-time quotes & ETAs',
              'Status updates via webhooks',
              'Connect to multiple platforms',
              'Configurable availability rules',
              'Full API documentation',
            ],
            ctaText: 'View API Docs',
            ctaHref: '/developers/api',
          },
        ]}
        ctaTitle="Grow your delivery business"
        ctaDescription="Tell us about your fleet and how many deliveries you handle. We'll show you how to optimize operations and get more orders."
      />
      <Footer blogHref="/blog" />
    </main>
  );
}
