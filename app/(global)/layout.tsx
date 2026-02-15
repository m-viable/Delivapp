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
  const messages = (await import('../../messages/global/en.json')).default;

  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
