import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';

export default function GlobalHome() {
  return (
    <main className="min-h-screen">
      <GlobalNav />

      {/* Hero — tech-focused positioning */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-dark-950 to-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Delivery infrastructure<br />
            <span className="text-primary-400">for modern restaurants</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-2xl mx-auto mb-10">
            One platform to manage orders, deliveries, and your entire delivery ecosystem.
            Built for scale.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-colors border border-dark-700"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Features overview — minimal */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-dark-900 mb-16">
            Everything you need to manage deliveries
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Order Management',
                description: 'Centralize orders from all channels — your website, apps, and marketplaces — in one dashboard.',
                icon: '📦',
              },
              {
                title: 'Fleet Integration',
                description: 'Connect to multiple delivery fleets and automatically dispatch to the best available option.',
                icon: '🚀',
              },
              {
                title: 'Analytics & Insights',
                description: 'Real-time analytics on delivery performance, costs, and customer satisfaction.',
                icon: '📊',
              },
            ].map((feature) => (
              <div key={feature.title} className="p-8 rounded-2xl bg-cream-50 border border-cream-200">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{feature.title}</h3>
                <p className="text-dark-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to streamline your deliveries?
          </h2>
          <p className="text-dark-300 text-lg mb-10">
            Join hundreds of restaurants already using DelivApp to manage their delivery operations.
          </p>
          <a
            href="mailto:hello@delivapp.com"
            className="inline-block px-8 py-4 bg-coral-500 text-white rounded-xl font-semibold hover:bg-coral-600 transition-colors"
          >
            Contact Sales
          </a>
        </div>
      </section>

      <Footer blogHref="/blog" />
    </main>
  );
}
