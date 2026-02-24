import { NextIntlClientProvider } from 'next-intl';

export const metadata = {
  title: 'DelivApp - White-Label Delivery Infrastructure for Tech Partners',
  description: 'White-label ordering, delivery management, and fleet integration for POS providers, marketplaces, and tech platforms. Power your product with proven delivery infrastructure.',
};

export default async function GlobalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let messages = {};
  try {
    messages = (await import('../../messages/global/en.json')).default;
  } catch (error) {
    console.error('Failed to load global messages:', error);
  }

  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
