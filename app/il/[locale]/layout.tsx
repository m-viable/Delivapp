import { NextIntlClientProvider } from 'next-intl';

const IL_LOCALES = ['he', 'ru', 'en'] as const;
type ILLocale = (typeof IL_LOCALES)[number];

async function loadMessages(locale: ILLocale) {
  return (await import(`../../../messages/il/${locale}.json`)).default;
}

export default async function ILLocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = IL_LOCALES.includes(rawLocale as ILLocale)
    ? (rawLocale as ILLocale)
    : 'he';
  const messages = await loadMessages(locale);
  const isHebrew = locale === 'he';

  return (
    <div dir={isHebrew ? 'rtl' : 'ltr'} lang={locale} className={isHebrew ? 'font-heebo' : 'font-montserrat'}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </div>
  );
}
