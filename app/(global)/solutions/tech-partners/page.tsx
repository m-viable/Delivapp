import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import SolutionPageLayout from '@/components/global/SolutionPageLayout';

export const metadata = {
  title: 'For Tech Partners & POS Providers - DelivApp',
  description: 'Embed white-label ordering and delivery management into your POS, CRM, or tech platform. API integrations, full branding control, and fast time-to-market.',
};

export default function TechPartnersPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <SolutionPageLayout
        badge="For Tech Partners"
        title="Add ordering & delivery to your platform"
        subtitle="White-label infrastructure that your merchants use — under your brand."
        description="You already serve restaurants with your POS, CRM, or tech platform. Now you can offer them online ordering, delivery management, and fleet integration without building it yourself. Everything is white-labeled — your merchants never see DelivApp."
        heroImage="/images/global/ordering-flow.png"
        heroImageAlt="White-label ordering platform embedded in partner system"
        useCases={[
          {
            title: 'POS Providers',
            description: 'Add online ordering and delivery as a native feature of your POS. Deep integration via APIs — orders flow directly into your system.',
          },
          {
            title: 'Agencies & Resellers',
            description: 'Offer a complete ordering and delivery solution to your restaurant clients. Manage multiple merchants from one dashboard.',
          },
          {
            title: 'Tech Platforms',
            description: 'Build on top of our infrastructure. Use our APIs to add delivery capabilities to any vertical — ghost kitchens, catering, grocery.',
          },
          {
            title: 'ERP & CRM Providers',
            description: 'Extend your restaurant management suite with ordering and delivery. Sync orders, customers, and analytics across systems.',
          },
          {
            title: 'Payment Processors',
            description: 'Bundle ordering with your payment solution. Increase transaction volume by enabling direct ordering for your merchants.',
          },
          {
            title: 'Franchise Management Platforms',
            description: 'Give franchise operators a unified ordering and delivery system across all locations with centralized brand control.',
          },
        ]}
        productFit={[
          {
            name: 'Online Ordering & Loyalty',
            description: 'A standalone platform with branded web & mobile apps, back-office dashboard, and loyalty. Embed it or offer it as an add-on to your existing product.',
            features: [
              'Fully branded ordering apps',
              'Built-in loyalty & cashback',
              'Menu management with modifiers',
              'Multi-location support',
              'REST APIs for deep integration',
              'Webhooks for real-time sync',
            ],
            ctaText: 'Book a Call',
            ctaHref: '/#contact',
          },
          {
            name: 'Delivery Management',
            description: 'A standalone dispatch platform with web dashboard and courier mobile app. Your merchants manage their own delivery operations.',
            features: [
              'Automated dispatch engine',
              'Real-time courier tracking',
              'Mobile app for couriers',
              'Multi-location dispatch',
              'Performance analytics',
              'Integration APIs',
            ],
            ctaText: 'Start Free Trial',
            ctaHref: '/#contact',
          },
          {
            name: 'Fleet Connect & Bidding API',
            description: 'Single API to connect your platform to multiple external delivery fleets. Automated bidding finds the best price and ETA.',
            features: [
              'One API, many fleet providers',
              'Automated price & ETA bidding',
              'Webhook status updates',
              'Configurable dispatch rules',
              'Full REST API docs',
              'Hybrid delivery support',
            ],
            ctaText: 'View API Docs',
            ctaHref: '/developers/api',
          },
        ]}
        ctaTitle="Become a partner"
        ctaDescription="Tell us about your platform and how many merchants you serve. We'll show you how to add ordering & delivery in weeks."
      />
      <Footer blogHref="/blog" />
    </main>
  );
}
