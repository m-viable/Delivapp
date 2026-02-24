import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import SolutionPageLayout from '@/components/global/SolutionPageLayout';

export const metadata = {
  title: 'For Restaurant Chains & Franchises - DelivApp',
  description: 'Multi-location ordering and delivery management for restaurant chains, multi-brand operators, and franchise networks.',
};

export default function RestaurantChainsPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <SolutionPageLayout
        badge="For Restaurant Chains"
        title="Ordering & delivery for multi-location brands"
        subtitle="One platform across all your locations — from a handful of stores to a nationwide franchise."
        description="Whether you operate 3 locations or 300, DelivApp gives you centralized control over online ordering, delivery, and fleet management while each location can operate independently. Works for single-brand chains, multi-brand operators, and franchise networks."
        heroImage="/images/global/dispatch-web-app.png"
        heroImageAlt="Multi-location restaurant management with dispatch and courier apps"
        useCases={[
          {
            title: 'Single-Brand Chain',
            description: 'Multiple locations, one brand. Centralized menu, consistent ordering experience, per-location delivery zones and couriers.',
          },
          {
            title: 'Multi-Brand Operator',
            description: 'Run several restaurant brands from the same kitchen or different locations. Each brand gets its own storefront, shared operations backend.',
          },
          {
            title: 'Franchise Network',
            description: 'Franchisees operate independently but under your brand rules. Centralized menu templates, brand guidelines, and reporting. Per-franchise customization where needed.',
          },
          {
            title: 'Multi-Region Expansion',
            description: 'Expand to new cities or countries. Localized delivery zones, fleet providers, currencies, and languages per region — one dashboard to manage them all.',
          },
          {
            title: 'Dark Kitchens',
            description: 'Operate virtual brands from centralized kitchen locations. Multiple storefronts, shared delivery fleet, optimized for delivery-only operations.',
          },
          {
            title: 'Growing Single Location',
            description: 'Starting with one location? The same platform scales with you. Add locations, brands, and delivery zones as you grow — no re-platforming needed.',
          },
        ]}
        productFit={[
          {
            name: 'Online Ordering & Loyalty',
            description: 'Branded ordering apps for your chain. Centralized menu management with per-location overrides, loyalty programs that work across all locations.',
            features: [
              'Branded ordering for all locations',
              'Centralized menu with local overrides',
              'Cross-location loyalty programs',
              'Per-location promotions & pricing',
              'Analytics across all stores',
              'Multi-language support',
            ],
            ctaText: 'Book a Call',
            ctaHref: '/#contact',
          },
          {
            name: 'Delivery Management',
            description: 'Manage delivery operations across all locations. Each store can have its own couriers, delivery zones, and dispatch rules.',
            features: [
              'Per-location courier management',
              'Centralized dispatch overview',
              'Location-specific delivery zones',
              'Courier mobile app',
              'Cross-location analytics',
              'Automated dispatch rules per store',
            ],
            ctaText: 'Start Free Trial',
            ctaHref: '/#contact',
          },
        ]}
        ctaTitle="Scale your restaurant operations"
        ctaDescription="Tell us how many locations you have and where you're headed. We'll show you how DelivApp grows with you."
      />
      <Footer blogHref="/blog" />
    </main>
  );
}
