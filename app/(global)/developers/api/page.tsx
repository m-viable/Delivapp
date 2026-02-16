import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import ApiDocsLayout from '@/components/api-docs/ApiDocsLayout';

export const metadata = {
  title: 'API Reference - DelivApp Data Integration API',
  description:
    'Complete API reference for the DelivApp Data Integration API. Create delivery orders, manage couriers, and receive real-time webhook updates.',
};

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />
      <ApiDocsLayout />
      <Footer blogHref="/blog" docsHref="/docs" />
    </main>
  );
}
