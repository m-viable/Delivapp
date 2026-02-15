import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Montserrat, Heebo } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
});

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
});

export const metadata: Metadata = {
  title: 'DelivApp - Delivery Management Platform',
  description: 'The complete delivery management platform for restaurants and delivery companies.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read locale from middleware-set header for correct <html> lang/dir attributes
  const headersList = await headers();
  const locale = headersList.get('x-locale') || 'en';
  const isRTL = locale === 'he';

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'} className={`${montserrat.variable} ${heebo.variable}`}>
      <body className={`${montserrat.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
