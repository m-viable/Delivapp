import { NextIntlClientProvider } from 'next-intl';

export const metadata = {
  title: 'DelivApp - Delivery Management Platform',
  description: 'The complete delivery management platform for restaurants and delivery companies.',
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
